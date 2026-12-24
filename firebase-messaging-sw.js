// firebase-messaging-sw.js
// This file runs in the background so your phone can receive notifications
// even when the browser tab is closed or your screen is locked!

importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
    apiKey: "AIzaSyC1WvO6SrwtCOW010SsxK6amF_7LdSzHwI",
    authDomain: "doraemon-s-pocket-aeeb2.firebaseapp.com",
    projectId: "doraemon-s-pocket-aeeb2",
    storageBucket: "doraemon-s-pocket-aeeb2.firebasestorage.app",
    messagingSenderId: "996036071384",
    appId: "1:996036071384:web:8ecda204117ff66d81acad",
    measurementId: "G-30LNRZH0E6"
});

const messaging = firebase.messaging();

// Random Doraemon messages so the service worker picks a surprise message itself!
const BACKGROUND_MESSAGES = [
    "You don't need to see the whole staircase—just take the next brave step! 🚀",
    "Kaya mo 'yan! Hindi kailangang mabilis, ang mahalaga tuloy-tuloy ka. 💪",
    "Reminder lang: you're doing better than you think! ✨",
    "Hydration check! Pause for 5 seconds and take a nice sip of water. 💧",
    "Ang bait ng puso mo at ramdam 'yon ng mga taong nakakasama mo. ❤️",
    "Wait—kumain ka na ba nang maayos today, or kape na naman? ☕🍱",
    "Sending you emergency dorayaki energy straight from Doraemon's 4D Pocket! 🥞🔔",
    "Hinga nang malalim. Hindi lahat ng bagay ay kailangang solusyunan ngayon. 🍃",
    "You have survived 100% of your hardest days so far. Proud of you! 🌟",
    "Slow down if you need to, pero never give up. Future you will thank you! 🌻"
];

// Handle background push messages when phone is locked or app is closed
messaging.onBackgroundMessage((payload) => {
    const randomMsg = BACKGROUND_MESSAGES[Math.floor(Math.random() * BACKGROUND_MESSAGES.length)];
    const title = payload.notification?.title || "🔔 PocketPing • Doraemon's 4D Pocket";
    const options = {
        body: payload.notification?.body || randomMsg,
        vibrate: [120, 60, 120],
        tag: "pocketping-push"
    };
    return self.registration.showNotification(title, options);
});

// Open the app when the user taps the background notification
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(clients.openWindow('/'));
});
