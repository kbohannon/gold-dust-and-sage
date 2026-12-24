// Gold Dust & Sage — Cross-Device Supabase Cloud Sync (same login as Paisley & Page!)
const SUPABASE_URL = "https://yhxeeakfwmndvpnjmwrz.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_W5Vsw5sDqTy5vuwrjSicsA_7u5sUXPm";
const SUPABASE_ESM_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";

let supabaseClient = null;
let loadError = null;

async function getClient() {
  if (supabaseClient) return supabaseClient;
  if (loadError) throw loadError;
  try {
    const { createClient } = await import(SUPABASE_ESM_URL);
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
    return supabaseClient;
  } catch (err) {
    loadError = new Error("Cloud sync unavailable while offline — your data is safely saved on this device.");
    throw loadError;
  }
}

export function initSanctuaryCloud({ getState, applyCloudState, onBooksPulled, onToast }) {
  let currentUser = null;
  let syncStatus = "offline"; // offline | syncing | synced | error
  let lastSyncedAt = null;
  let lastServerUpdatedAt = null;
  let saveTimer = null;
  let authMode = "signin"; // signin | signup | forgot

  const syncBtn = document.getElementById("cloudSyncBtn");

  function updateButton() {
    if (!syncBtn) return;
    if (!currentUser) {
      syncBtn.innerHTML = "☁️ Sync";
      syncBtn.title = "Sign in with your Paisley & Page account to sync across Mac, iPhone & iPad";
      syncBtn.style.borderColor = "";
      return;
    }
    const dotColor = syncStatus === "error" ? "#b84a39" : syncStatus === "syncing" ? "#cf9640" : "#5a8a5e";
    const label = syncStatus === "syncing" ? "Syncing…" : syncStatus === "error" ? "Sync Paused" : "Synced";
    syncBtn.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:${dotColor};display:inline-block;"></span><span>${label}</span>`;
    syncBtn.title = `Signed in as ${currentUser.email} — tap to manage cloud sync`;
    syncBtn.style.borderColor = "var(--sage)";
  }

  async function pullSanctuary({ silent = false, uploadIfMissing = false } = {}) {
    if (!currentUser) return;
    try {
      const client = await getClient();
      syncStatus = "syncing";
      updateButton();
      const { data, error } = await client
        .from("user_sanctuary")
        .select("state, updated_at")
        .eq("user_id", currentUser.id)
        .maybeSingle();

      if (error) throw error;

      if (data && data.state && typeof data.state === "object") {
        const isNewer = !lastServerUpdatedAt || data.updated_at > lastServerUpdatedAt;
        lastServerUpdatedAt = data.updated_at;
        lastSyncedAt = new Date();
        syncStatus = "synced";
        updateButton();
        if (isNewer && Object.keys(data.state).length > 0) {
          applyCloudState(data.state);
          if (!silent) onToast("Synced your Gold Dust & Sage sanctuary ☁️");
        }
      } else if (uploadIfMissing) {
        await pushSanctuaryNow({ silent });
      } else {
        syncStatus = "synced";
        lastSyncedAt = new Date();
        updateButton();
      }
    } catch (err) {
      console.warn("Sanctuary cloud pull error:", err);
      syncStatus = "error";
      updateButton();
      if (!silent) onToast("Could not reach cloud sync — keeping local changes safe.");
    }
  }

  async function pushSanctuaryNow({ silent = true } = {}) {
    if (!currentUser) return;
    try {
      const client = await getClient();
      syncStatus = "syncing";
      updateButton();
      const { data, error } = await client
        .from("user_sanctuary")
        .upsert({ user_id: currentUser.id, state: getState() }, { onConflict: "user_id" })
        .select("updated_at")
        .single();

      if (error) throw error;
      lastServerUpdatedAt = data?.updated_at || new Date().toISOString();
      lastSyncedAt = new Date();
      syncStatus = "synced";
      updateButton();
      if (!silent) onToast("Saved sanctuary to cloud ☁️");
    } catch (err) {
      console.warn("Sanctuary cloud push error:", err);
      syncStatus = "error";
      updateButton();
      if (!silent) onToast("Sync paused — saved locally on this device.");
    }
  }

  async function pullFromPaisleyAndPage() {
    if (!currentUser) {
      openCloudDrawer();
      return;
    }
    try {
      const client = await getClient();
      const { data, error } = await client
        .from("user_libraries")
        .select("books")
        .eq("user_id", currentUser.id)
        .maybeSingle();

      if (error) throw error;
      const books = Array.isArray(data?.books) ? data.books : [];
      if (!books.length) {
        onToast("No books found in Paisley & Page cloud yet.");
        return;
      }
      onBooksPulled(books);
    } catch (err) {
      console.warn("Paisley & Page pull error:", err);
      onToast("Could not read Paisley & Page right now.");
    }
  }

  function scheduleSync() {
    if (!currentUser) return;
    clearTimeout(saveTimer);
    syncStatus = "syncing";
    updateButton();
    saveTimer = setTimeout(() => {
      saveTimer = null;
      pushSanctuaryNow({ silent: true });
    }, 800);
  }

  function openCloudDrawer(notice = "", noticeType = "info") {
    const drawerBg = document.getElementById("drawerBg");
    const drawerPanel = document.getElementById("drawerPanel");
    if (!drawerBg || !drawerPanel) return;

    const noticeHtml = notice
      ? `<div style="padding:10px 14px;border-radius:14px;font-size:13px;background:${
          noticeType === "error" ? "var(--terra-soft)" : "var(--sage-soft)"
        };color:var(--ink);">${notice}</div>`
      : "";

    if (currentUser) {
      const timeStr = lastSyncedAt
        ? lastSyncedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
        : "Just now";
      drawerPanel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 class="serif" style="font-size:1.9rem;">Cloud Sanctuary Sync</h2>
          <button class="soft-icon-btn" id="closeCloudX">✕</button>
        </div>
        ${noticeHtml}
        <div style="padding:16px;border-radius:18px;background:var(--surface-tint);border:1px solid var(--border);display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:12px;color:var(--ink-soft);text-transform:uppercase;letter-spacing:0.12em;font-weight:700;">Signed In As</div>
          <div style="font-weight:700;font-size:15px;">${currentUser.email}</div>
          <div style="font-size:13px;color:var(--sage);font-weight:600;">● Synced across Mac, iPhone &amp; iPad (${timeStr})</div>
        </div>
        <p style="font-size:13.5px;color:var(--ink-muted);">
          Your intentions, weekly meal plan, Kroger/Costco grocery checklist, 30·50·30 milestones, Zumba logs, and pause jar sync privately using your existing <em>Paisley &amp; Page</em> login.
        </p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="boho-btn boho-btn-terra" style="justify-content:center;" id="cloudPushBtn">☁️ Sync Now</button>
          <button class="boho-btn boho-btn-sage" style="justify-content:center;" id="cloudPullBooksBtn">📚 Refresh Books from Paisley &amp; Page</button>
          <button class="boho-btn" style="justify-content:center;" id="cloudSignOutBtn">Sign Out</button>
        </div>
      `;
      drawerBg.classList.add("open");
      drawerPanel.querySelector("#closeCloudX").onclick = () => drawerBg.classList.remove("open");
      drawerPanel.querySelector("#cloudPushBtn").onclick = async () => {
        await pushSanctuaryNow({ silent: false });
        openCloudDrawer("All caught up across your devices ✦");
      };
      drawerPanel.querySelector("#cloudPullBooksBtn").onclick = async () => {
        await pullFromPaisleyAndPage();
        drawerBg.classList.remove("open");
      };
      drawerPanel.querySelector("#cloudSignOutBtn").onclick = async () => {
        try {
          const client = await getClient();
          await client.auth.signOut();
          currentUser = null;
          lastServerUpdatedAt = null;
          syncStatus = "offline";
          updateButton();
          drawerBg.classList.remove("open");
          onToast("Signed out — local sanctuary kept safe on this device.");
        } catch {
          onToast("Could not sign out right now.");
        }
      };
      return;
    }

    drawerPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h2 class="serif" style="font-size:1.9rem;">Sync Across Devices</h2>
        <button class="soft-icon-btn" id="closeCloudX">✕</button>
      </div>
      <p style="font-size:13.5px;color:var(--ink-muted);">
        Use your existing <strong>Paisley &amp; Page</strong> email &amp; password so your sanctuary, meal planner, and grocery list stay seamlessly synced between Mac and iPhone.
      </p>
      <div style="display:flex;gap:6px;">
        <button class="boho-btn ${authMode === "signin" ? "boho-btn-terra" : ""}" style="flex:1;justify-content:center;padding:8px;" id="tabSignIn">Sign In</button>
        <button class="boho-btn ${authMode === "signup" ? "boho-btn-terra" : ""}" style="flex:1;justify-content:center;padding:8px;" id="tabSignUp">Create Account</button>
      </div>
      ${noticeHtml}
      <div class="d-field">
        <label>Email Address</label>
        <input class="d-input" id="cloudEmail" type="email" autocomplete="email" placeholder="kristaboho@gmail.com" />
      </div>
      ${
        authMode !== "forgot"
          ? `<div class="d-field">
              <label>Password</label>
              <input class="d-input" id="cloudPass" type="password" minlength="6" autocomplete="${
                authMode === "signup" ? "new-password" : "current-password"
              }" placeholder="••••••••" />
            </div>`
          : ""
      }
      <button class="boho-btn boho-btn-terra" style="justify-content:center;padding:12px;" id="cloudSubmitBtn">
        ${authMode === "signup" ? "Create Account & Sync ✦" : authMode === "forgot" ? "Send Reset Link" : "Sign In & Sync ✦"}
      </button>
      ${
        authMode === "signin"
          ? `<button class="soft-icon-btn" style="justify-content:center;border:none;box-shadow:none;" id="forgotBtn">Forgot password?</button>`
          : ""
      }
    `;
    drawerBg.classList.add("open");
    drawerPanel.querySelector("#closeCloudX").onclick = () => drawerBg.classList.remove("open");
    drawerPanel.querySelector("#tabSignIn").onclick = () => { authMode = "signin"; openCloudDrawer(); };
    drawerPanel.querySelector("#tabSignUp").onclick = () => { authMode = "signup"; openCloudDrawer(); };
    const forgotBtn = drawerPanel.querySelector("#forgotBtn");
    if (forgotBtn) forgotBtn.onclick = () => { authMode = "forgot"; openCloudDrawer(); };

    drawerPanel.querySelector("#cloudSubmitBtn").onclick = async () => {
      const email = drawerPanel.querySelector("#cloudEmail").value.trim();
      const pass = drawerPanel.querySelector("#cloudPass")?.value || "";
      if (!email || (authMode !== "forgot" && pass.length < 6)) {
        openCloudDrawer("Please enter your email and a password (6+ characters).", "error");
        return;
      }
      const btn = drawerPanel.querySelector("#cloudSubmitBtn");
      btn.disabled = true;
      btn.textContent = "Connecting…";
      try {
        const client = await getClient();
        if (authMode === "forgot") {
          const { error } = await client.auth.resetPasswordForEmail(email);
          if (error) throw error;
          authMode = "signin";
          openCloudDrawer("Password reset link sent — check your inbox!");
          return;
        }
        if (authMode === "signup") {
          const { data, error } = await client.auth.signUp({ email, password: pass });
          if (error) throw error;
          if (data.session && data.user) {
            currentUser = data.user;
            updateButton();
            await pullSanctuary({ silent: true, uploadIfMissing: true });
            drawerBg.classList.remove("open");
            onToast("Account created & synced ☁️");
          } else {
            authMode = "signin";
            openCloudDrawer("Check your email to confirm your account, then sign in here.");
          }
          return;
        }
        const { data, error } = await client.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;
        currentUser = data.user;
        updateButton();
        await pullSanctuary({ silent: false, uploadIfMissing: true });
        drawerBg.classList.remove("open");
      } catch (err) {
        openCloudDrawer(err?.message || "Could not sign in right now.", "error");
      }
    };
  }

  async function init() {
    updateButton();
    if (syncBtn) syncBtn.addEventListener("click", () => openCloudDrawer());
    try {
      const client = await getClient();
      const { data } = await client.auth.getSession();
      if (data?.session?.user) {
        currentUser = data.session.user;
        updateButton();
        await pullSanctuary({ silent: true, uploadIfMissing: true });
      }
      client.auth.onAuthStateChange(async (event, session) => {
        if (event === "SIGNED_IN" && session?.user) {
          const changed = !currentUser || currentUser.id !== session.user.id;
          currentUser = session.user;
          updateButton();
          if (changed) await pullSanctuary({ silent: true, uploadIfMissing: true });
        } else if (event === "SIGNED_OUT") {
          currentUser = null;
          lastServerUpdatedAt = null;
          syncStatus = "offline";
          updateButton();
        }
      });
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && currentUser && !saveTimer) {
          pullSanctuary({ silent: true, uploadIfMissing: false });
        }
      });
    } catch {
      // Offline / guest mode
    }
  }

  init();

  return {
    scheduleSync,
    openCloudDrawer,
    pullFromPaisleyAndPage,
    isSignedIn: () => Boolean(currentUser)
  };
}
