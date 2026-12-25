import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

export const firebaseConfig = {
  apiKey: 'AIzaSyCJ4_JZIlkiFXYX1nzh8Rat-XatHDlyBv0',
  authDomain: 'tejas-9d144.firebaseapp.com',
  projectId: 'tejas-9d144',
  storageBucket: 'tejas-9d144.firebasestorage.app',
  messagingSenderId: '1009794206061',
  appId: '1:1009794206061:web:b21f52125717d0fcaeb264',
  measurementId: 'G-2D39E5SRXE'
};

export const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export let analytics: Analytics | null = null;

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(firebaseApp);
      }
    })
    .catch(() => {
      // Ignore Analytics initialization errors when blocked or offline.
    });
}
