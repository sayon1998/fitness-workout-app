// src/services/admob.ts
// Ad support is currently disabled because expo-ads-admob is deprecated
// and breaks startup on newer Expo SDKs. These IDs remain available so
// a future migration can reuse them.

export const AD_UNIT_IDS = {
  BANNER: 'ca-app-pub-3940256099942544/6300978111',
  INTERSTITIAL: 'ca-app-pub-3940256099942544/1033173712',
  REWARDED: 'ca-app-pub-3940256099942544/5224354917',
  APP_ID: 'ca-app-pub-3940256099942544~3347511713',
};

// Keep these exports so existing screens/components can stay unchanged.
let AdMobBannerModule: any = null;
let AdMobInterstitialModule: any = null;
let AdMobRewardedModule: any = null;

export { AdMobBannerModule, AdMobInterstitialModule, AdMobRewardedModule };

export const showInterstitialAd = async (): Promise<void> => {
  if (!AdMobInterstitialModule) return;
};

export const showRewardedAd = async (
  onRewarded: () => void
): Promise<void> => {
  if (!AdMobRewardedModule) {
    // Preserve the current premium unlock flow while ads are disabled.
    onRewarded();
    return;
  }
};
