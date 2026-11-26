# App Store review (18 Nov 2026)

The whole app (client, server, `ios/`) checked against Apple's App Review Guidelines with the `app-store-review` skill (safaiyeh/app-store-review-skill, v1.5.0, guidelines as of 16 Oct 2026).

**Verdict:** not ready to submit yet. The code problems that could be fixed here are fixed. What is left needs store accounts, a production server or public pages, so it waits for Dumitru.

## Fixed in this pass

| Guideline | Problem | Fix |
|---|---|---|
| 5.1.1(v) | An account is created (name, birth date, questions) but could not be deleted in the app. | `DELETE /api/me` deletes everything; "Delete my account" in You, with a confirm sheet that says Plus must be cancelled in Settings. |
| 5.1.2(i) | Questions, first name and sign go to Claude (Anthropic) with no notice or yes. | Last onboarding step: "Your readings are written by an AI", with "I agree" or "No, use the card meanings". No means Claude is never called. "Readings by AI" switch in You to change it. |
| 5.1.1(x) | The name was required to go on. | Name is optional ("Skip"); the app greets without it. |
| 1.2, 1.4 | AI-written readings had no way to report a bad one, and no rule for self-harm or danger. | "Report this reading" (logged as `reading_reported`). The reading and neutral prompts now point to real help (emergency services, a crisis line) instead of reading the cards on it. |
| 4.5.4 | The price offer went out by push to everyone who turned on reminders. | Offers by push only after a yes: "Offers" switch in You, off by default. |
| 2.1, 3.1.2(c) | Terms and Privacy on the Plus sheet were `href="#"` (dead links). | They come from `client/config.js` (`termsUrl`, `privacyUrl`); "Contact us" from `supportEmail`. Empty hides the link, so **these must be filled before submitting**. |
| 2.4.1 | `UIRequiredDeviceCapabilities` was `armv7`. | `arm64`. |

Tests: `npm test` passes (64), with `server/test/appstore.test.js` for the new parts. Tried in the browser: onboarding without a name, saying no to AI, a reading from the card meanings, reporting it, the You switches, deleting the account (the database is empty afterwards), and the layout at iPad Air 11" size.

## Blockers before submitting (need Dumitru)

1. **Real purchases (2.1(b), 3.1.1).** `window.NineStore` (RevenueCat) is not wired. Without it the Plus button shows an error, or, with `nativeDemo: true` and a demo server, gives Plus for free through `/api/plus/dev`, which is an In-App Purchase bypass. Wire RevenueCat, create the products in App Store Connect (ids from `server/src/plus.js`), and set the €2.99 first month as an introductory or promotional offer in StoreKit.
2. **Prices from the store (3.1.2(c), 5.6).** The Plus sheet shows prices hard-coded in euros. In the app it must show the store's localized price (`priceString` from RevenueCat), or a US buyer sees €5.99 and pays $5.99.
3. **Production server (2.1, 1.6).** `client/config.js` points the app at `http://Dumitrus-MacBook-Pro.local:8880` with `nativeDemo: true`. App Review cannot reach it, so the app would fail on first launch. Needs an HTTPS host, `nativeDemo: false`, and removing `NSAllowsLocalNetworking` and `NSLocalNetworkUsageDescription` from `Info.plist` for the release build.
4. **Privacy policy, terms, support (5.1.1(i), 3.1.2(c), 1.5).** Public pages and an email address, in `config.js` and in App Store Connect. The policy must name Anthropic as the AI that receives the question, first name, sign, the birth and year cards and the drawn cards, and say how to delete the account.
5. **Push (2.1, 4.5.4, 5.1.1(iv)).** `requestPush` is not wired and the server only logs notifications. Today "Remind me" promises a reminder that never comes. Wire APNs before submitting, or hide the reminder ask and the Reminders section. When wired: the sheet before the system prompt should have one neutral button ("Continue"), not "Remind me" plus "Not now".
6. **App icon (2.1, 2.3).** Still the placeholder (listed as not done in `docs/STATUS-PLUS-IOS.md`).

## Fixed on 24 Nov 2026

- **Release setup (blocker 3, code part).** `ios/config.release.js` and `npm run ios:release` (refuses until the HTTPS server, the pages and the email are filled, and `nativeDemo` is false). The Release build drops `NSAllowsLocalNetworking` and `NSLocalNetworkUsageDescription` from `Info.plist` (a build step in Xcode). Still needed from Dumitru: the server itself and the pages.
- **Token in the Keychain.** `TokenStore` plugin in `ios/App/App/NineViewController.swift`; tried on the Simulator: after wiping the web view's storage, the app opened on Home with the same account.
- **Fonts in the app.** `client/fonts/` (Latin and Latin Extended, OFL); no call to Google at start.
- **App size.** The card paintings moved to `art/`; the app went from 63 MB to 6.5 MB.

## Risks to plan for

- **4.3(b) saturated category.** Apple names fortune telling as a saturated category. Review notes should say what is different: every card read on its own for the person's own words, the neutral frame, the planner by area and period, the personal cards. Expect questions here.
- ~~**The token lives in `localStorage` (1.6).**~~ Fixed 24 Nov. iOS can clear a WebView's storage under pressure, and then the person loses their account. Move the token to the Keychain (Capacitor Preferences or a secure-storage plugin).
- ~~**Google Fonts load at runtime.**~~ Fixed 24 Nov. Each launch calls Google (the person's IP address) and the fonts fail offline. Bundle the two fonts in `client/`.
- **Reports need a person.** `reading_reported` events must be read, ideally within a day; there is no admin screen yet.
- **iPad.** The layout is a phone-width column in the middle of the screen. It works; it is not built for iPad.

## For App Store Connect

- App Privacy: name, date of birth (optional), user content (questions), user ID, usage data; linked to the person; not used for tracking. Shared with Anthropic to provide the feature. No ATT needed (no ads, no tracking SDKs).
- Age rating: no user content shared with others and no social feed, so "no" to the social media questions. Tarot themes: answer the mature-themes questions honestly (likely 12+).
- Review notes: no login (an account is made on first launch), how to reach Plus with a sandbox account, that readings are written by Claude and how the self-harm rule works, where reports go.
- No pricing words such as "free" in the app name, subtitle or screenshots (2.3.7). The in-app line "Your daily reading stays free" is fine inside the app but should not appear in a screenshot.
