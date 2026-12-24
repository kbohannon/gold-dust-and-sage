// Gold Dust & Sage — Bulletproof Apple Music Embed + Instant JSONP iTunes Audio Preview Player

const FALLBACK_TRACKS = {
  "gold dust woman|fleetwood mac": {
    trackName: "Gold Dust Woman",
    artistName: "Fleetwood Mac",
    trackViewUrl: "https://music.apple.com/us/album/gold-dust-woman/594061854?i=594062451",
    embedUrl: "https://embed.music.apple.com/us/album/gold-dust-woman/594061854?i=594062451"
  },
  "silver springs|fleetwood mac": {
    trackName: "Silver Springs",
    artistName: "Fleetwood Mac",
    trackViewUrl: "https://music.apple.com/us/song/silver-springs/594158407",
    embedUrl: "https://embed.music.apple.com/us/song/silver-springs/594158407"
  },
  "edge of seventeen|stevie nicks": {
    trackName: "Edge of Seventeen",
    artistName: "Stevie Nicks",
    trackViewUrl: "https://music.apple.com/us/song/edge-of-seventeen/1138596660",
    embedUrl: "https://embed.music.apple.com/us/song/edge-of-seventeen/1138596660"
  },
  "dreams|fleetwood mac": {
    trackName: "Dreams",
    artistName: "Fleetwood Mac",
    trackViewUrl: "https://music.apple.com/us/song/dreams/594061854",
    embedUrl: "https://embed.music.apple.com/us/song/dreams/594061854"
  },
  "gypsy|fleetwood mac": {
    trackName: "Gypsy",
    artistName: "Fleetwood Mac",
    trackViewUrl: "https://music.apple.com/us/song/gypsy/594061730",
    embedUrl: "https://embed.music.apple.com/us/song/gypsy/594061730"
  },
  "rhiannon|fleetwood mac": {
    trackName: "Rhiannon",
    artistName: "Fleetwood Mac",
    trackViewUrl: "https://music.apple.com/us/song/rhiannon/594061803",
    embedUrl: "https://embed.music.apple.com/us/song/rhiannon/594061803"
  }
};

const lookupCache = new Map();
const inflightCache = new Map();
let jsonpSeq = 0;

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

// JSONP loader avoids browser CORS blocks on itunes.apple.com/search
function jsonpItunesSearch(searchTerm) {
  return new Promise((resolve, reject) => {
    const cbName = `__gd_itunes_cb_${Date.now()}_${++jsonpSeq}`;
    const script = document.createElement("script");
    let settled = false;

    const cleanup = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { delete window[cbName]; } catch { window[cbName] = undefined; }
      script.remove();
    };

    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("iTunes lookup timed out"));
    }, 8000);

    window[cbName] = (data) => {
      cleanup();
      resolve(data);
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("iTunes JSONP script failed"));
    };

    script.src = `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=song&media=music&limit=5&country=us&callback=${cbName}`;
    document.head.appendChild(script);
  });
}

async function lookupAppleTrack(song, artist) {
  const key = normalizeKey(song, artist);
  if (lookupCache.has(key)) return lookupCache.get(key);
  if (inflightCache.has(key)) return inflightCache.get(key);

  const searchTerm = artist && !artist.toLowerCase().includes("tap +")
    ? `${song} ${artist}`
    : song;

  const task = (async () => {
    try {
      const json = await jsonpItunesSearch(searchTerm);
      const results = Array.isArray(json?.results) ? json.results : [];
      const artistLower = String(artist || "").toLowerCase();
      const match =
        results.find((r) => r.previewUrl && artistLower && String(r.artistName || "").toLowerCase().includes(artistLower)) ||
        results.find((r) => r.previewUrl) ||
        results[0];

      if (match) {
        const fb = FALLBACK_TRACKS[key];
        const info = {
          trackName: match.trackName || song,
          artistName: match.artistName || artist,
          previewUrl: match.previewUrl || "",
          trackViewUrl: match.trackViewUrl || fb?.trackViewUrl || "",
          embedUrl: toEmbedUrl(match.trackViewUrl) || fb?.embedUrl || "",
          artwork: (match.artworkUrl100 || "").replace("100x100", "200x200")
        };
        lookupCache.set(key, info);
        return info;
      }
    } catch (err) {
      console.warn("Apple JSONP track lookup fallback:", err);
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
  })();

  inflightCache.set(key, task);
  try {
    return await task;
  } finally {
    inflightCache.delete(key);
  }
}

export function createSanctuaryPlayer({ onStateChange, onToast }) {
  const audio = new Audio();
  audio.preload = "auto";
  audio.playsInline = true;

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
    onToast?.("Audio preview hiccup — opening Apple Music player 🎵");
  });

  // Preload built-in tracks on page load so audio.play() runs synchronously inside the user's tap!
  function preloadTracks(tracks) {
    (tracks || []).forEach((t) => {
      const song = t.song || t.title;
      const artist = t.artist || "";
      if (song && !artist.toLowerCase().includes("tap +")) {
        lookupAppleTrack(song, artist).catch(() => {});
      }
    });
  }

  async function togglePreview(song, artist) {
    const key = normalizeKey(song, artist);
    if (currentKey === key && isPlaying) {
      audio.pause();
      return;
    }

    currentKey = key;
    const cached = lookupCache.get(key);

    // Fast synchronous path (100% Safari/iOS/Chrome user-gesture safe!)
    if (cached?.previewUrl) {
      currentTrack = cached;
      isLoading = true;
      emit();
      try {
        audio.pause();
        audio.src = cached.previewUrl;
        audio.currentTime = 0;
        const p = audio.play();
        if (p) await p;
        onToast?.(`Now spinning: ${cached.trackName} — ${cached.artistName} 🎵`);
        return;
      } catch {
        isLoading = false;
        isPlaying = false;
        emit();
        openAppleMusicDrawer(song, artist);
        return;
      }
    }

    // Async lookup path if user tapped before preload finished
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
      audio.currentTime = 0;
      const p = audio.play();
      if (p) await p;
      onToast?.(`Now spinning: ${info.trackName} — ${info.artistName} 🎵`);
    } catch {
      // Browser blocked delayed autoplay after async fetch — open drawer with direct <audio controls> + Apple Music!
      isLoading = false;
      isPlaying = false;
      emit();
      openAppleMusicDrawer(song, artist);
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
      <p style="font-size:13px;color:var(--ink-muted);">Tuning your track on Apple Music…</p>
    `;
    drawerBg.classList.add("open");
    drawerPanel.querySelector("#closeMusicX").onclick = () => drawerBg.classList.remove("open");

    const info = await lookupAppleTrack(song, artist);
    const embedSrc = info.embedUrl
      ? `${info.embedUrl}${info.embedUrl.includes("?") ? "&" : "?"}theme=${theme}`
      : "";

    drawerPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="display:flex;gap:12px;align-items:center;">
          ${info.artwork ? `<img src="${escapeHtml(info.artwork)}" alt="" style="width:54px;height:54px;border-radius:12px;object-fit:cover;box-shadow:var(--shadow-soft);" />` : ""}
          <div>
            <div class="kicker">🍎 Apple Music Sanctuary Player</div>
            <h2 class="serif" style="font-size:1.75rem;line-height:1.1;margin-top:2px;">${escapeHtml(info.trackName)}</h2>
            <div style="font-size:13px;color:var(--ink-muted);margin-top:2px;">${escapeHtml(info.artistName)}</div>
          </div>
        </div>
        <button class="soft-icon-btn" id="closeMusicX">✕</button>
      </div>

      ${
        info.previewUrl
          ? `<div style="padding:12px 14px;border-radius:16px;background:var(--ochre-soft);border:1px solid var(--border);">
              <div class="kicker" style="font-size:10px;margin-bottom:8px;">🎵 Instant Audio Preview</div>
              <audio controls preload="auto" style="width:100%;height:38px;" src="${escapeHtml(info.previewUrl)}"></audio>
            </div>`
          : ""
      }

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
          : ""
      }

      <p style="font-size:12px;color:var(--ink-soft);">
        Tap Play on the Apple Music card above for the <strong>full song</strong> (when signed into Apple Music), or press Play on the instant preview bar!
      </p>

      <a class="boho-btn boho-btn-sage" href="${escapeHtml(info.trackViewUrl)}" target="_blank" rel="noopener" style="justify-content:center;padding:10px;">
        🍎 Open Full Song in Apple Music App ↗
      </a>
    `;

    drawerPanel.querySelector("#closeMusicX").onclick = () => drawerBg.classList.remove("open");
  }

  return {
    preloadTracks,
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
