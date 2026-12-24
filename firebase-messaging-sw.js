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

// Dynamic Doraemon message crafter (English, Tagalog & Taglish)
// Combines openers + cores + closers so background pushes never run out!
const BG_COMBO_PARTS = {
    english: {
        openers: ["Quick reminder:", "From the 4D Pocket:", "Little ping for you:", "Pause and read this:"],
        cores: [
            "you don't need to see the whole staircase—just take the next brave step",
            "you're doing so much better than you think",
            "hydration check! Take a nice sip of water right now",
            "you have survived 100% of your hardest days so far",
            "progress isn't always loud—showing up is pure courage"
        ],
        closers: ["You've got this! 🚀", "Keep shining softly. ✨", "Proud of you! 🌟", "Sending dorayaki energy! 🥞"]
    },
    tagalog: {
        openers: ["Paalala lang:", "Padala ni Doraemon:", "Huminga muna sandali:", "Munting mensahe:"],
        cores: [
            "hindi kailangang mabilis, ang mahalaga ay tuloy-tuloy ka",
            "ang bait ng puso mo at ramdam 'yon ng iba",
            "hindi lahat ng bagay ay kailangang solusyunan ngayon",
            "uminom ka muna ng tubig at magpahinga saglit",
            "malapit nang mamunga ang lahat ng pinaghihirapan mo"
        ],
        closers: ["Kaya mo 'yan! 💪", "Sapat ka na. 💛", "Laban lang nang may ngiti! 😊", "Hinga nang malalim. 🍃"]
    },
    taglish: {
        openers: ["Friendly ping:", "Real talk muna:", "Good vibes alert:", "Quick check-in:"],
        cores: [
            "slow down if you need to, pero never give up",
            "wait—kumain ka na ba nang maayos today, or kape na naman?",
            "kahit 10% lang ang energy mo today, that's still 100% effort",
            "drop your shoulders and take one slow deep breath",
            "trust the timing—may happy plot twist na paparating"
        ],
        closers: ["Deserve mo 'yan! ✨", "Proud of you always! 🔔", "Take care of yourself ha! 🤍", "You got this! 🚀"]
    }
};

function craftRandomBackgroundMessage() {
    const langs = ['english', 'tagalog', 'taglish'];
    const lang = langs[Math.floor(Math.random() * langs.length)];
    const pack = BG_COMBO_PARTS[lang];
    const opener = pack.openers[Math.floor(Math.random() * pack.openers.length)];
    const core = pack.cores[Math.floor(Math.random() * pack.cores.length)];
    const closer = pack.closers[Math.floor(Math.random() * pack.closers.length)];
    const punct = core.endsWith('?') ? '' : '.';
    return `${opener} ${core}${punct} ${closer}`;
}

// Handle background push messages when phone is locked or app is closed
// Using the raw 'push' event guarantees Doraemon ALWAYS intercepts and
// replaces Firebase Console's required placeholder text with a random message!
self.addEventListener('push', (event) => {
    const randomMsg = craftRandomBackgroundMessage();
    const title = "🔔 PocketPing • Doraemon's 4D Pocket";
    const options = {
        body: randomMsg,
        vibrate: [120, 60, 120],
        tag: "pocketping-push-" + Date.now()
    };
    event.waitUntil(self.registration.showNotification(title, options));
});

// Open the app when the user taps the background notification
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(clients.openWindow('/'));
});
