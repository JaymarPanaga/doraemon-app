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

// Handle background push messages when phone is locked or app is closed
messaging.onBackgroundMessage((payload) => {
    const title = payload.notification?.title || "🔔 PocketPing • Doraemon's 4D Pocket";
    const options = {
        body: payload.notification?.body || "You have a new surprise message! ✨",
        vibrate: [120, 60, 120],
        tag: "pocketping-push"
    };
    self.registration.showNotification(title, options);
});