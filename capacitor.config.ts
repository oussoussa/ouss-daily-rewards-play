import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.oussoussa.oussdailyrewards',
  appName: 'مهام يومية ومكافآت',
  webDir: 'www',
  plugins: {
    AdMob: {
      // TODO: replace with your real AdMob App ID (ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY)
      appId: 'ca-app-pub-3940256099942544~3347511713',
    },
  },
};

export default config;
