import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
// Если используешь AdMob
import { InterstitialAd, AdEventType } from 'react-native-admob'; 

const AD_UNIT_ID = 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXX'; // Твой ID из AdMob

export default function AdManager() {
  const [adLoaded, setAdLoaded] = useState(false);

  useEffect(() => {
    const ad = new InterstitialAd({ adUnitID: AD_UNIT_ID });

    ad.load();
    ad.show();

    const unsubscribeLoad = ad.subscribe(AdEventType.Loaded, () => {
      setAdLoaded(true);
    });

    return () => {
      unsubscribeLoad();
    };
  }, []);

  // Таймер на 5 минут (300000 мс)
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Показываем рекламу...");
      // Здесь логика повторного показа
    }, 300000); 

    return () => clearInterval(interval);
  }, []);

  return null;
}
