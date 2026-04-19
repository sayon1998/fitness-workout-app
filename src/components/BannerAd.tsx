// src/components/BannerAd.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { AD_UNIT_IDS, AdMobBannerModule } from '../services/admob';

const BannerAd: React.FC = () => {
  const { isPremium } = useApp();

  // No ads for premium users
  if (isPremium) return null;

  // If AdMob module not available (Expo Go), return empty
  if (!AdMobBannerModule) return <View style={styles.placeholder} />;

  const AdMobBanner = AdMobBannerModule;

  return (
    <View style={styles.container}>
      <AdMobBanner
        bannerSize="smartBannerPortrait"
        adUnitID={AD_UNIT_IDS.BANNER}
        servePersonalizedAds={false}
        onDidFailToReceiveAdWithError={(err: string) =>
          console.log('Banner ad error:', err)
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    height: 0,
  },
});

export default BannerAd;
