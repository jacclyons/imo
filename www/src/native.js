(function () {
  function noop() {}

  if (
    typeof window.Capacitor === "undefined" ||
    typeof window.Capacitor.isNativePlatform !== "function" ||
    !window.Capacitor.isNativePlatform()
  ) {
    window.nativeHaptics = noop;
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

  function hideNativeSplash() {
    if (SplashScreen && typeof SplashScreen.hide === "function") {
      SplashScreen.hide().catch(noop);
    }
  }

  window.nativeHaptics = function nativeHaptics() {
    if (Haptics && typeof Haptics.impact === "function") {
      Haptics.impact({ style: "LIGHT" }).catch(noop);
    }
  };

  function startNativeBridge() {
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
