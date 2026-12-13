// Konfigurasi Firebase & Konstanta Global E-RT Digital
    const FIREBASE_CONFIG = {
      apiKey: 'ISI_API_KEY_FIREBASE',
      authDomain: 'ISI_PROJECT_ID.firebaseapp.com',
      projectId: 'ISI_PROJECT_ID',
      storageBucket: 'ISI_PROJECT_ID.appspot.com',
      messagingSenderId: 'ISI_SENDER_ID',
      appId: 'ISI_APP_ID'
    };
    const FCM_VAPID_KEY = 'ISI_WEB_PUSH_VAPID_PUBLIC_KEY';

    // --- ERROR BOUNDARY ---

    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const MONTH_KEYS = ['jan', 'feb', 'mar', 'apr', 'mei', 'jun', 'jul', 'agu', 'sep', 'okt', 'nov', 'des'];


window.ERT = window.ERT || {};
Object.assign(window.ERT, { FIREBASE_CONFIG, FCM_VAPID_KEY, MONTHS, MONTH_KEYS });
