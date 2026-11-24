// The App Store build's settings. `npm run ios:release` puts this file in the app in place of
// client/config.js (which stays the test setup: the Mac's server and the demo store).
// It refuses to run until every field below is filled.
window.NINE_CONFIG = {
  nativeApi: '', // the production server, https://…
  nativeDemo: false, // never true here: the demo store gives Plus for free
  privacyUrl: '', // a public page that names Anthropic and says how to delete the account
  termsUrl: '',
  supportEmail: '',
};
