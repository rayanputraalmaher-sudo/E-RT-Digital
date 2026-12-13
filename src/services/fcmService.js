// Layanan Push Notification Firebase Cloud Messaging (FCM)
const { FIREBASE_CONFIG, FCM_VAPID_KEY } = window.ERT;
    async function registerFcmToken(swRegistration) {
      if (!FIREBASE_CONFIG.apiKey || FIREBASE_CONFIG.apiKey.startsWith('ISI_')) return null;
      try {
        const [{ initializeApp }, { getMessaging, getToken, onMessage }] = await Promise.all([
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging.js')
        ]);
        const app = initializeApp(FIREBASE_CONFIG);
        const messaging = getMessaging(app);
        const token = await getToken(messaging, {
          vapidKey: FCM_VAPID_KEY,
          serviceWorkerRegistration: swRegistration
        });

        onMessage(messaging, (payload) => {
          const title = payload?.notification?.title || 'E-RT DIGITAL';
          const body = payload?.notification?.body || 'Ada pembaruan baru.';
          if (swRegistration && swRegistration.showNotification) {
            swRegistration.showNotification(title, {
              body,
              icon: './icon-192.png',
              data: { url: payload?.data?.url || './' }
            });
          }
        });

        return token;
      } catch {
        return null;
      }
    }


window.ERT = window.ERT || {};
window.ERT.registerFcmToken = registerFcmToken;
