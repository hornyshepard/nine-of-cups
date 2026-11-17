// Where the app finds its server. The web page served by the server needs nothing here.
// Inside the phone app (Capacitor) the page has no server of its own. The Mac's
// network name (System Settings → General → Sharing, "Local hostname") works
// from the Simulator and from an iPhone on the same Wi-Fi.
// nativeDemo: the demo server's stand-in store, so Plus can be tried without App Store accounts.
window.NINE_CONFIG = {
  nativeApi: 'http://Dumitrus-MacBook-Pro.local:8880',
  nativeDemo: true,
};
