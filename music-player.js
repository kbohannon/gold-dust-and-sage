// Gold Dust & Sage — Apple Music Embed + Instant iTunes Audio Preview Player

const FALLBACK_TRACKS = {
  "gold dust woman|fleetwood mac": {
    trackName: "Gold Dust Woman",
    artistName: "Fleetwood Mac",
    trackViewUrl: "https://music.apple.com/us/album/gold-dust-woman/594061854?i=594062451",
    embedUrl: "https://embed.music.apple.com/us/album/gold-dust-woman/594061854?i=594062451"
  },
  "dreams|fleetwood mac": {
    trackName: "Dreams",
    artistName: "Fleetwood Mac",
    trackViewUrl: "https://music.apple.com/us/album/dreams/594061854?i=594061854",
    embedUrl: "https://embed.music.apple.com/us/album/dreams/594061854"
  }
};

const lookupCache = new Map();

function normalizeKey(song, artist) {
  return `${String(song || "").trim().toLowerCase()}|${String(artist || "").trim().toLowerCase()}`;
}

function toEmbedUrl(appleMusicUrl) {
  if (!appleMusicUrl) return "";
  try {
    const u = new URL(appleMusicUrl);
    u.hostname = "embed.music.apple.com";
    u.searchParams.delete("uo");
    return u.toString();
  } catch {
    return "";
  }
}

// Lookup official Apple iTunes track (returns real previewUrl + exact Apple Music embedUrl + album art)
async function lookupAppleTrack(song, artist) {
  const key = normalizeKey(song, artist);
  if (lookupCache.has(key)) return lookupCache.get(key);

  const searchTerm = artist && !artist.toLowerCase().includes("tap +")
    ? `${song} ${artist}`
    : song;

  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=song&media=music&limit=3&country=us`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("iTunes search error");
    const json = await res.json();
    const results = Array.isArray(json.results) ? json.results : [];

    // Prefer exact artist match if available
    const artistLower = String(artist || "").toLowerCase();
    const match =
      results.find((r) => artistLower && String(r.artistName || "").toLowerCase().includes(artistLower)) ||
      results[0];

    if (match) {
      const info = {
        trackName: match.trackName || song,
        artistName: match.artistName || artist,
        previewUrl: match.previewUrl || "",
        trackViewUrl: match.trackViewUrl || "",
        embedUrl: toEmbedUrl(match.trackViewUrl),
        artwork: (match.artworkUrl100 || "").replace("100x100", "200x200")
      };
      lookupCache.set(key, info);
      return info;
    }
  } catch (err) {
    console.warn("Apple track lookup fallback:", err);
  }

  const fb = FALLBACK_TRACKS[key] || {
    trackName: song,
    artistName: artist || "Apple Music",
    previewUrl: "",
    trackViewUrl: `https://music.apple.com/us/search?term=${encodeURIComponent(searchTerm)}`,
    embedUrl: ""
  };
  lookupCache.set(key, fb);
  return fb;
}

export function createSanctuaryPlayer({ onStateChange, onToast }) {
  const audio = new Audio();
  audio.preload = "none";

  let currentKey = "";
  let currentTrack = null;
  let isPlaying = false;
  let isLoading = false;

  function emit() {
    onStateChange?.({ isPlaying, isLoading, currentKey, currentTrack });
  }

  audio.addEventListener("playing", () => {
    isLoading = false;
    isPlaying = true;
    emit();
  });
  audio.addEventListener("pause", () => {
    isLoading = false;
    isPlaying = false;
    emit();
  });
  audio.addEventListener("ended", () => {
    isLoading = false;
    isPlaying = false;
    emit();
  });
  audio.addEventListener("error", () => {
    isLoading = false;
    isPlaying = false;
    emit();
    onToast?.("Preview unavailable offline — open in Apple Music anytime 🎵");
  });

  async function togglePreview(song, artist) {
    const key = normalizeKey(song, artist);
    if (currentKey === key && isPlaying) {
      audio.pause();
      return;
    }

    currentKey = key;
    isLoading = true;
    emit();

    const info = await lookupAppleTrack(song, artist);
    currentTrack = info;

    if (!info.previewUrl) {
      isLoading = false;
      isPlaying = false;
      emit();
      openAppleMusicDrawer(song, artist);
      return;
    }

    try {
      audio.pause();
      audio.src = info.previewUrl;
      await audio.play();
      onToast?.(`Now spinning preview: ${info.trackName} — ${info.artistName} 🎵`);
    } catch {
      isLoading = false;
      isPlaying = false;
      emit();
      onToast?.("Tap Play again to start audio (browser requires a direct tap).");
    }
  }

  function stopPreview() {
    audio.pause();
    isPlaying = false;
    isLoading = false;
    emit();
  }

  async function openAppleMusicDrawer(song, artist) {
    const drawerBg = document.getElementById("drawerBg");
    const drawerPanel = document.getElementById("drawerPanel");
    if (!drawerBg || !drawerPanel) return;

    // Pause quick preview so both don't overlap
    audio.pause();

    const theme = document.documentElement.getAttribute("data-theme") === "dusk" ? "dark" : "light";

    drawerPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <div>
          <div class="kicker">🍎 Apple Music Sanctuary Player</div>
          <h2 class="serif" style="font-size:1.8rem;line-height:1.1;margin-top:2px;">${escapeHtml(song)}</h2>
        </div>
        <button class="soft-icon-btn" id="closeMusicX">✕</button>
      </div>
      <p style="font-size:13px;color:var(--ink-muted);">Finding your track on Apple Music…</p>
    `;
    drawerBg.classList.add("open");
    drawerPanel.querySelector("#closeMusicX").onclick = () => drawerBg.classList.remove("open");

    const info = await lookupAppleTrack(song, artist);
    const embedSrc = info.embedUrl
      ? `${info.embedUrl}${info.embedUrl.includes("?") ? "&" : "?"}theme=${theme}`
      : "";

    drawerPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div>
          <div class="kicker">🍎 Apple Music Sanctuary Player</div>
          <h2 class="serif" style="font-size:1.85rem;line-height:1.1;margin-top:2px;">${escapeHtml(info.trackName)}</h2>
          <div style="font-size:13px;color:var(--ink-muted);margin-top:2px;">${escapeHtml(info.artistName)}</div>
        </div>
        <button class="soft-icon-btn" id="closeMusicX">✕</button>
      </div>

      ${
        embedSrc
          ? `<div style="border-radius:16px;overflow:hidden;border:1px solid var(--border);background:var(--surface-tint);">
              <iframe
                allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                frameborder="0"
                height="175"
                style="width:100%;max-width:660px;overflow:hidden;border-radius:14px;display:block;"
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                src="${escapeHtml(embedSrc)}"
                title="${escapeHtml(info.trackName)} on Apple Music">
              </iframe>
            </div>`
          : `<div style="padding:18px;border-radius:16px;background:var(--surface-tint);border:1px solid var(--border);font-size:13.5px;color:var(--ink-muted);">
              Tap below to open <strong>${escapeHtml(info.trackName)}</strong> directly in Apple Music.
            </div>`
      }

      <p style="font-size:12.5px;color:var(--ink-soft);">
        Signed into Apple Music in Safari? Press Play above for the <strong>full track</strong> right here. Or tap Instant Preview for a quick 30-second spin!
      </p>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${
          info.previewUrl
            ? `<button class="boho-btn boho-btn-terra" style="justify-content:center;padding:10px;" id="drawerQuickPreviewBtn">▶ Play Instant 30-Sec Preview</button>`
            : ""
        }
        <a class="boho-btn boho-btn-sage" href="${escapeHtml(info.trackViewUrl)}" target="_blank" rel="noopener" style="justify-content:center;padding:10px;">
          🍎 Open Full Song in Apple Music App ↗
        </a>
      </div>
    `;

    drawerPanel.querySelector("#closeMusicX").onclick = () => drawerBg.classList.remove("open");
    const prevBtn = drawerPanel.querySelector("#drawerQuickPreviewBtn");
    if (prevBtn) {
      prevBtn.onclick = () => {
        drawerBg.classList.remove("open");
        togglePreview(info.trackName, info.artistName);
      };
    }
  }

  return {
    togglePreview,
    stopPreview,
    openAppleMusicDrawer,
    isPlayingTrack: (song, artist) => isPlaying && currentKey === normalizeKey(song, artist),
    isLoadingTrack: (song, artist) => isLoading && currentKey === normalizeKey(song, artist)
  };
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
