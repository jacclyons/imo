(function () {
  function noop() {}

  /* Launch animation ("Bloom", markup in index.html, styles in splash.css):
   * play it once, fade it out, then remove it. index.html only sets
   * html.splashing in the native app or with ?splash. */
  const SPLASH_MS = 1600;
  function playSplash() {
    const el = document.getElementById("splash");
    const root = document.documentElement;
    if (!el) return;
    if (!root.classList.contains("splashing")) {
      el.remove();
      return;
    }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      el.remove();
      root.classList.remove("splashing");
    };
    el.classList.add("go");
    setTimeout(() => window.nativeHaptics?.(), SPLASH_MS * 0.72);
    setTimeout(() => {
      el.classList.add("out");
      el.addEventListener("animationend", (e) => e.target === el && finish());
      setTimeout(finish, 600);
    }, SPLASH_MS + 120);
  }

  if (
    typeof window.Capacitor === "undefined" ||
    typeof window.Capacitor.isNativePlatform !== "function" ||
    !window.Capacitor.isNativePlatform()
  ) {
    window.nativeHaptics = noop;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", playSplash, { once: true });
    else playSplash();
    return;
  }

  const plugins = window.Capacitor.Plugins || {};
  const StatusBar = plugins.StatusBar;
  const SplashScreen = plugins.SplashScreen;
  const Haptics = plugins.Haptics;

  function syncStatusBarStyleToTheme() {
    const theme = document.documentElement.getAttribute("data-theme");
    /* Capacitor names the style after the background: "DARK" = white text for
       dark backgrounds, "LIGHT" = dark text for light backgrounds. */
    const style = theme === "dark" ? "DARK" : "LIGHT";
    if (StatusBar && typeof StatusBar.setStyle === "function") {
      StatusBar.setStyle({ style }).catch(noop);
    }
  }

  /* The native launch screen is the plain app background, so the web animation
   * starts the moment it's gone. fadeOutDuration 0: no cross-fade to wait on. */
  function hideNativeSplash() {
    if (SplashScreen && typeof SplashScreen.hide === "function") {
      SplashScreen.hide({ fadeOutDuration: 0 }).then(playSplash, playSplash);
    } else {
      playSplash();
    }
  }

  window.nativeHaptics = function nativeHaptics() {
    if (Haptics && typeof Haptics.impact === "function") {
      Haptics.impact({ style: "LIGHT" }).catch(noop);
    }
  };

  /* Android's back button and gesture. A listener replaces Capacitor's default
   * (step back through the web view's history, quit at the start), so back can
   * work like Esc: an open sheet closes, the tour steps back, an inline edit is
   * cancelled, and otherwise the page goes back. With nothing to go back to, the
   * app moves to the background, as Android apps do. */
  function setupBackButton() {
    const App = plugins.App;
    if (window.Capacitor.getPlatform?.() !== "android" || !App || typeof App.addListener !== "function") return;
    const toBackground = () => App.minimizeApp?.().catch(noop);
    App.addListener("backButton", ({ canGoBack }) => {
      const open = document.querySelectorAll("dialog[open]");
      const dlg = open[open.length - 1];
      if (dlg && dlg.id === "tour" && typeof tour !== "undefined") {
        if (tour.busy) return;
        if (tour.i > 0) tourGo(tour.i - 1);
        else toBackground();
        return;
      }
      if (dlg) {
        /* The same "cancel" Esc sends, so a sheet that handles Esc its own way
         * (the sync prompt) does the same here. */
        const cancel = new Event("cancel", { cancelable: true });
        dlg.dispatchEvent(cancel);
        if (!cancel.defaultPrevented && dlg.open) dlg.close();
        return;
      }
      if (typeof state !== "undefined" && state.profileEditing && typeof ACTIONS !== "undefined") {
        ACTIONS["profile-cancel"]();
        return;
      }
      if (canGoBack) window.history.back();
      else toBackground();
    }).catch?.(noop);
  }

  function startNativeBridge() {
    setupBackButton();
    syncStatusBarStyleToTheme();
    new MutationObserver(syncStatusBarStyleToTheme).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    hideNativeSplash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startNativeBridge, { once: true });
  } else {
    startNativeBridge();
  }
})();
