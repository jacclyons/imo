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
      launchAutoHide: false,
      backgroundColor: '#FFF7EEFF',
      showSpinner: false,
    },
    StatusBar: {
      overlaysWebView: true,
    },
  },
};

export default config;
