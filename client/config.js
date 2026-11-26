// Where the app finds its server. The web page served by the server needs nothing here.
// Inside the phone app (Capacitor) the page has no server of its own. The Mac's
// network name (System Settings → General → Sharing, "Local hostname") works
// from the Simulator and from an iPhone on the same Wi-Fi.
// nativeDemo: the demo server's stand-in store, so Plus can be tried without App Store accounts.
window.NINE_CONFIG = {
  // The phone app runs the server's code itself (client/localapi.js), like the App Store build.
  // Set false to use the Mac's server below instead.
  local: true,
  nativeApi: 'http://Dumitrus-MacBook-Pro.local:8880',
  nativeDemo: true,
  // Required before the App Store (guidelines 1.5, 3.1.2, 5.1.1): public pages for the
  // privacy policy and the terms, and an address people can write to. Empty hides the link.
  privacyUrl: '',
  termsUrl: '',
  supportEmail: '',
};
