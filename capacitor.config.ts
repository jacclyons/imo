import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.jacklyons.imo',
  appName: 'imo',
  webDir: 'www',
  ios: {
    // The page draws full screen, behind the status bar and home indicator,
    // and pads itself with env(safe-area-inset-*) (viewport-fit=cover).
    // 'always' would inset the page instead and leave a white strip above
    // short pages.
    contentInset: 'never',
    preferredContentMode: 'mobile',
  },
  plugins: {
    SplashScreen: {
      // No backgroundColor here: the plugin reuses LaunchScreen.storyboard, whose
      // SplashBackground color follows light/dark mode. Setting one would force
      // the light cream behind the logo in dark mode too.
      launchAutoHide: false,
      showSpinner: false,
    },
    StatusBar: {
      overlaysWebView: true,
    },
  },
};

export default config;
