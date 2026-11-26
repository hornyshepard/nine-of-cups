// The App Store build's settings. `npm run ios:release` puts this file in the app in place of
// client/config.js (which stays the test setup: the Mac's server and the demo store).
// It refuses to run until every field below is filled.
window.NINE_CONFIG = {
  // The server's code runs inside the app (client/localapi.js): no server, nothing leaves the phone.
  local: true,
  nativeApi: '', // only used with local: false
  nativeDemo: false, // never true here: the demo store gives Plus for free
  privacyUrl: '', // client/privacy.html, put on a public https:// address
  termsUrl: '',
  supportEmail: '',
  // The first version has no purchases and no push (audit 25 Nov 2026): Plus is not offered,
  // and nothing asks for or promises a reminder. Turn on once RevenueCat / APNs are wired.
  plus: false,
  reminders: false,
};
