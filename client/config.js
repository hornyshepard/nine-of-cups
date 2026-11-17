// Where the app finds its server. The web page served by the server needs nothing here.
// Inside the phone app (Capacitor) the page has no server of its own: the iOS
// Simulator reaches the Mac at localhost; a real phone needs the Mac's address
// on the same Wi-Fi (for example http://192.168.1.20:8881).
// nativeDemo: the demo server's stand-in store, so Plus can be tried without App Store accounts.
window.NINE_CONFIG = {
  nativeApi: 'http://localhost:8881',
  nativeDemo: true,
};
