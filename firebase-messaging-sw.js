// 루체수학 학부모 앱·원장 앱 — 푸시 알림 받는 서비스 워커 (앱이 꺼져 있어도 알림 표시)
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyDLwMMEeLnu2efeJTj989qIKidMkrEHaIs",
  authDomain: "luce-math-1.firebaseapp.com",
  databaseURL: "https://luce-math-1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "luce-math-1",
  messagingSenderId: "434046906271",
  appId: "1:434046906271:web:00c923586ff609068f17aa"
});
firebase.messaging();   // notification 이 담긴 메시지는 Firebase가 알아서 표시

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  // 원장 알림은 원장 앱(index.html?app), 나머지는 학부모 앱으로
  const d = e.notification.data || {}, m = d.FCM_MSG || {};
  const link = (m.data && m.data.url) || (m.fcmOptions && m.fcmOptions.link) || d.url || "parent.html";
  const url = new URL(link, self.registration.scope).href, page = link.includes("index.html") ? "index.html" : "parent.html";
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((ws) => {
    const w = ws.find((c) => c.url.includes(page));
    return w ? w.focus() : clients.openWindow(url);
  }));
});
