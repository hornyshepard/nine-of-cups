# Block Blast! — notification, pop-up, and “pay” system

**Game:** Block Blast! (`com.block.juggle`) · HungryStudio / ARETIS LIMITED  
**Platform analyzed:** Android (APKM 11.0.0 / 11001, APKMirror, 13 Nov 2026)  
**iOS store (public listings only):** App Store id `1617391485`  
**Report date:** 16 Nov 2026  
**Method:** public sources + APK declarations (permissions / SDKs / resource strings). **No code decompilation.** No play session from Dumitru yet, no 7-day notification log, no `adb`.

**Evidence legend:** *seen in APK* · *public source* · *missing (gap)*

Romanian version: [`REPORT.md`](./REPORT.md)

---

## 1. The whole system in 10 lines

1. The game keeps you on the board with endless rounds: no lives, no energy, no resource shop.
2. Money comes almost only from ads: permanent banner, interstitial between rounds, one rewarded ad on failure (revive).
3. The “honest” exit from ads is **offline** (no Wi‑Fi), not a clear in-game “Remove ads” button (per teardowns).
4. App Store listings show `1 Week / 1 Month / 1 Year` subscriptions ($4.99 / $9.99 / $49.99); reported IAP revenue is negligible (~$5K/month vs tens of millions from ads).
5. The real “ad-free via subscription” path on Apple is **Block Blast!+ on Apple Arcade** (~$6.99/month Arcade), not the free game’s funnel.
6. It asks for notification permission (`POST_NOTIFICATIONS` + FCM in the APK); the privacy policy mentions promotional push based on consent.
7. A play-based teardown (Balancy, 2025) says: it asks for permission, but **does not appear to send re-engagement reminders**.
8. In-scope pop-ups: notification ask, CMP/ads consent, revive-via-ad, filtered rate/review, interstitial after a round.
9. Win streak is shown, but with no rewards / freeze / retention penalties.
10. For Nine of Cups: this is “retention via play + money via ads,” not “retention via push + money via paywall” — a sharp contrast with a calm, one-reading-per-day app.

---

## 2. Timeline from install

| Moment | What happens (reconstructed) | Seen by me? | Source |
|---|---|---|---|
| **Minute 0** | Install APK/Play; first launch: consent/privacy/CMP (Google UMP), then play. Notification permission on Android 13+ (`Allow app to send you notifications?` exists as a resource string). | Partial (string + APK permissions) | APK strings; privacy; Famekite (CMP “reject one by one” in DE reviews) |
| **First session** | Classic play; bottom banner; on fail → revive offer via rewarded ad (1×/session in some versions, up to 3× in A/B); after round → interstitial; after a few levels → custom rating pop-up. | No (no recording) | Balancy; Famekite; App Store reviews; Reddit A/B revive |
| **Day 1** | Unlimited play online (with ads) or offline (no ads). Adventure mode ~7 days (light LiveOps). | No | Balancy |
| **Day 3** | Unknown without a push log. Sources say reminders are missing or rare. | No | Balancy |
| **Day 7** | Unknown. Adventure window closes (if it started). | No | Balancy |
| **Day 30** | Unknown. No public evidence of a win-back offer / downsell. | No | — |

**Marking:** everything labeled “source” below is **inference from articles/reviews**, not from your screen. Max confidence **medium** until you have a recording + 7 days of lock-screen screenshots.

---

## 3. Touchpoint catalogue

### T01 — System notification permission
- **Type:** permission ask (system)
- **Trigger:** first moment the app requests `POST_NOTIFICATIONS` (exact timing: gap)
- **When:** unknown (gap); on Android 13+ after install
- **Where:** OS system dialog
- **Text (exact, from APK / SDK resources):**  
  - Typical title/body: `Allow app to send you notifications?`  
  - Typical buttons: `Allow` / `Don't allow`
- **Visual:** no frame (gap) — `frames/T01-a.png` missing
- **Actions:** Allow → permission granted; Don't allow → denied
- **Closing:** system dialog; no custom X
- **Frequency:** typically once per install; re-ask after deny = gap (not verified)
- **Money:** —
- **Evidence:** string in `resources.arsc` + `uses-permission POST_NOTIFICATIONS` · confidence **medium**
- **Pattern:** **neutral** (standard OS dialog). Custom priming screen before it = **gap**

### T02 — Push infrastructure (FCM) / marketing push (declared)
- **Type:** push (server)
- **Trigger:** declared in privacy: “new features, testing invitations, and other promotional content” on **consent**
- **When:** unknown; 7-day log = gap
- **Where:** lock screen / tray
- **Exact text:** unknown (no screenshot)
- **Visual:** gap
- **Actions:** tap → app (assumed)
- **Closing:** OS swipe dismiss
- **Frequency:** Balancy: “does not appear to send any reminders” (2025 experience) vs privacy that reserves the right to promo push
- **Money:** —
- **Evidence:** privacy + `firebase-messaging` in APK · confidence **low–medium** (capability yes; active use unconfirmed)
- **Pattern:** **neutral** on paper (consent). If it sends push with no clear utility → reassess after the log

### T03 — Consent / CMP (ads privacy)
- **Type:** modal
- **Trigger:** first launch in CMP regions (EEA etc.)
- **When:** minute 0
- **Where:** modal over the app
- **Exact text:** gap (localized by region). Famekite cites DE reviews: vendor preferences rejected one by one, no reject-all
- **Visual:** gap
- **Actions:** Accept / Customize / Deny (varies)
- **Closing:** must finish to continue (typical CMP)
- **Frequency:** at install + when consent is requested again
- **Money:** decides personalized vs generic ads
- **Evidence:** privacy (UMP SDK) + Famekite · **medium**
- **Pattern:** **pressure / dark** if “Reject all” is missing (soft confirmshaming + friction on refuse) — **flag**, not a legal verdict

### T04 — Banner ads (permanent)
- **Type:** banner (ads; in scope only as an alternative to paying)
- **Trigger:** during play, when online
- **When:** permanent for an online session
- **Where:** under the board
- **Text:** ad-network creative (variable)
- **Visual:** gap
- **Actions:** tap → ad landing
- **Closing:** no; disappears offline
- **Frequency:** continuous; aggressive refresh mentioned on Reddit (3s — not officially confirmed)
- **Money:** banner CPM
- **Evidence:** Balancy, Famekite, reviews · **high** (existence); **low** (refresh rate)
- **Pattern:** **neutral–pressure** (constant presence). Offline = exit path

### T05 — Interstitial after round / after fail
- **Type:** full-screen ad modal
- **Trigger:** after every round / after loss (sources + reviews)
- **When:** delay after end-of-round
- **Where:** over the game
- **Text:** ad creative; close button after countdown (exact copy = gap)
- **Visual:** gap
- **Actions:** Watch / Close → back to menu / new round
- **Closing:** X after a few seconds (typical); some reviews say accidental taps are easy
- **Frequency:** after almost every round (online)
- **Money:** interstitial eCPM
- **Evidence:** Balancy; App Store reviews; TechCrunch · **high**
- **Pattern:** **pressure** (repeated interruption). Not confirmshaming in the game’s own copy; frequency is the pressure

### T06 — Revive via rewarded ad (“you lost, keep going?”)
- **Type:** offer / modal (ads as an alternative to paying)
- **Trigger:** board full / cannot place pieces
- **When:** immediately on fail
- **Where:** modal over the game
- **Text (SDK resource fragments, not confirmed final UI):**  
  - `Watch the entire video to claim your reward`  
  - `Continue playing`  
  - `You will lose your reward` / `You will lose your reward.` (dialog if you close the rewarded ad)  
  - Exact primary button copy in the game UI = **gap** (no screenshot)
- **Visual:** gap — waiting on `frames/T06-a.png`
- **Actions:** Watch ad → revive; Decline → round lost + usually interstitial (T05)
- **Closing:** X/decline visible? gap. Reviews: “decline revive → you still see an ad”
- **Frequency:** 1×/session (Balancy/Famekite) **or** up to 3× (Reddit A/B) — **different versions**
- **Money:** rewarded CPM; not IAP
- **Evidence:** sources + SDK strings · **high** (mechanic); **medium** (cap 1 vs 3); **low** (exact UI copy)
- **Pattern:** **pressure**. Dual ad (revive + interstitial if you refuse) = escalation. “You will lose your reward” on skip rewarded = **light confirmshaming** (ad SDK, not necessarily Hungry Studio copy)

### T07 — Rate / review prompt (custom → store)
- **Type:** modal
- **Trigger:** after a few levels / sessions (Balancy: “after a few levels”)
- **When:** early session
- **Where:** modal
- **Exact text:** gap
- **Visual:** gap
- **Actions:** good stars → Store review; bad stars → internal feedback (filter)
- **Closing:** gap
- **Frequency:** once / rarely (assumed)
- **Money:** —
- **Evidence:** Balancy · **medium**
- **Pattern:** classic rating-gate **dark pattern** (filters negative reviews out of the store)

### T08 — Social proof after hard level
- **Type:** modal / in-game banner
- **Trigger:** win on “hard”
- **When:** post-win
- **Where:** over the game
- **Text:** percentage “you beat X% of players” (exact copy = gap)
- **Visual:** gap
- **Actions:** Continue
- **Closing:** gap
- **Frequency:** on hard levels
- **Money:** —
- **Evidence:** Balancy · **medium**
- **Pattern:** **neutral–pressure** (if the % is real = social proof; if not = fake urgency/social — **unverified**)

### T09 — Win-streak counter
- **Type:** badge / HUD (not a pop-up)
- **Trigger:** consecutive wins
- **When:** during play
- **Where:** on the score screen
- **Text:** visual counter (exact = gap)
- **Visual:** gap
- **Actions:** —
- **Closing:** —
- **Frequency:** permanent while the streak holds
- **Money:** no rewards / freeze (Balancy)
- **Evidence:** Balancy · **medium**
- **Pattern:** **neutral** (display only)

### T10 — Adventure mode (~7-day window)
- **Type:** LiveOps / time-tied return mechanic
- **Trigger:** Adventure event active
- **When:** 7-day window; 96 levels → mosaic
- **Where:** separate mode
- **Text:** gap
- **Visual:** gap
- **Actions:** play levels
- **Closing:** expires after 7 days
- **Frequency:** periodic (updates)
- **Money:** indirect (more sessions → more ads)
- **Evidence:** Balancy; Famekite · **medium**
- **Pattern:** **neutral** (time-limited content, no price countdown)

### T11 — Store-listed subscriptions (1W / 1M / 1Y)
- **Type:** paywall / IAP (store listing; in-game surface = gap)
- **Trigger:** unknown whether an in-game screen exists; Billing Client **9.1.0** is in the APK; `com.android.vending.BILLING` is declared
- **When:** gap
- **Where:** App Store IAP list (confirmed); Play “In-app purchases” (confirmed); in-game UI **unconfirmed**
- **Text (App Store US, exact from listing):**  
  - `1 Week Subscribe $4.99`  
  - `1 Month Subscribe $9.99`  
  - `1 Year Subscribe $49.99`
- **Visual:** gap for UI; store listing is the source
- **Actions:** Subscribe via Store; Restore? gap
- **Closing:** gap
- **Frequency:** gap
- **Money:** see table in §4. Free trial: **does not appear** on the fetched App Store listing. Best value / strikethrough: **not seen**. What it unlocks (remove ads?): teardowns say there is **no** clear remove-ads; Arcade is the alternative
- **Evidence:** App Store + billing in APK + Famekite (~$5K/month IAP) · **high** (listing); **low** (in-game funnel)
- **Pattern:** if IAP is listed but hard to find / unclear what you buy → flag **auto-renewal clarity** (UI gap)

### T12 — Block Blast!+ / Apple Arcade (external channel)
- **Type:** subscription (outside the free game)
- **Trigger:** user enters Arcade / news
- **When:** from 3 Sep 2026 (announcement)
- **Where:** Apple Arcade catalog
- **Text:** “no ads or in-app purchases” (Hungry Studio site)
- **Visual:** —
- **Actions:** Arcade subscription
- **Closing:** cancel via Apple Subscriptions
- **Frequency:** —
- **Money:** Arcade ~$6.99/month (or Apple One bundle); not the T11 IAP
- **Evidence:** TechCrunch; blockblast.com/news/12 · **high**
- **Pattern:** **neutral** (clear channel, ad-free)

### T13 — Offline escape
- **Type:** exit path (not a pop-up)
- **Trigger:** user turns off the network
- **When:** anytime
- **Where:** whole game without ads
- **Text:** —
- **Actions:** play without ads
- **Frequency:** at will
- **Money:** zero ad revenue that session
- **Evidence:** App Store reviews; Famekite · **high**
- **Pattern:** **neutral** (honest exit). Consequence: reason for no remove-ads IAP

### T14 — Icon badge (declared)
- **Type:** badge
- **Trigger:** unknown
- **Where:** app icon (Samsung/Vivo permissions in manifest)
- **Text:** —
- **Evidence:** `com.vivo.notification.permission.BADGE_ICON`, Samsung badge READ/WRITE · **medium** (capability); use = gap
- **Pattern:** unknown

### T15 — Email / SMS
- **Type:** —
- **Evidence:** privacy mentions email for support / customer service; **does not** request SMS in seen permissions. · **medium**
- **Pattern:** —

### T16 — Inbox / mailbox in-app
- **Evidence:** no source describes an inbox. · **gap** / confidence n/a

---

## 4. The subscription funnel

### Paths toward “paying”
| Path | What it is | Confidence |
|---|---|---|
| A. Ads loop (T04–T06) | Not a subscription; the main monetization | high |
| B. Listed IAP (T11) | 1W/1M/1Y on the store; in-game UI **not seen** | listing high / UI low |
| C. Apple Arcade (T12) | Block Blast!+ with no ads/IAP | high |
| D. Offline (T13) | Avoids both payment and ads | high |

### Plans side by side (USD, App Store US)

| Plan | Listed price | Period | Free trial seen? | “Best value”? | Strikethrough? |
|---|---|---|---|---|---|
| 1 Week Subscribe | $4.99 | 7 days | Not on listing | Not seen | Not seen |
| 1 Month Subscribe | $9.99 | 1 month | No | Not seen | Not seen |
| 1 Year Subscribe | $49.99 | 1 year | No | Not seen | Not seen |
| Apple Arcade (external) | ~$6.99/month | monthly / bundle | Apple Arcade trial (if eligible) | — | — |

### What free players keep
- Full gameplay, including offline.
- No session limit.
- Ads online; revive via ad.

### If you refuse
- Revive: you lose the round; usually followed by an interstitial.
- CMP: non-personalized ads (privacy).
- Notifications: gap on re-ask.
- No documented downsell (“cheaper offer after refuse”).

### How you cancel
- Store IAP: Google Play / App Store → Subscriptions (standard). In-app “Manage subscription” detail = **gap**.
- Arcade: Apple Subscriptions.
- **No purchase made and no trial started.**

---

## 5. The notification system

| Question | Answer | Evidence |
|---|---|---|
| Types | Privacy: promo push (features, testing invites). Local retention reminders: **unconfirmed** | privacy; Balancy |
| Schedule | **Unknown** — missing 7-day log | gap |
| Personalization (name, progress) | **Unknown** | gap |
| Quiet hours | **Unknown** | gap |
| If you ignore | Balancy suggests they rarely send anyway; without a log we cannot see copy escalation | low |
| Player settings | In-game CMP consent; OS notification settings; “Do Not Sell…” (US) in privacy | privacy |
| Android channels | `adb dumpsys notification` **not used** (adb absent on machine) | gap |
| Local alarms/jobs | `dumpsys alarm/jobscheduler` **not used** | gap |

**From APK (declarations):** `POST_NOTIFICATIONS`, FCM (`firebase-messaging`), `VIBRATE`, `WAKE_LOCK`, `BOOT_COMPLETED` (intent string), OEM badge. Billing client present → IAP possible; does not prove a visible paywall.

---

## 6. Mechanics behind it (in scope)

| Mechanic | How it works | Linked touchpoint |
|---|---|---|
| Streak | Visual counter; **no** reward / freeze / punish | T09 |
| Daily rewards | Play listing mentions “Daily puzzle challenges”; UI detail = gap | — |
| Lives / energy | **None** — unlimited sessions | — |
| Come back in X hours | **No** (not needed; you can play anytime) | — |
| Return offer after absence | **Not seen** | — |
| Adventure 7 days | Content timer | T10 |
| Revive | Soft currency = ad view | T06 |
| Difficulty assist (“God Mode” after losses) | Mentioned by Balancy — **gameplay**, one line: helps session retention, not push | (out of scope, 1 line) |

---

## 7. What it could be in Nine of Cups

Context read: `docs/CONTRACTS.md`, `docs/DESIGN-NOTES.md`, `client/app.js`.
Already exists: one reading/day (resets 04:00 local), streak, 78-card collection + ranks, planner, 3 follow-ups, calm tone. **No** push, payments, or paywall yet.

| BB touchpoint | 1–2 possible equivalents (daily tarot) | What it would need | Risk for a calm brand |
|---|---|---|---|
| T01 permission | OS ask after the user chooses “remind me tomorrow at 8”; or not at all | client screen + OS permission | Ask too early = noise |
| T02 push | “Today’s reading is ready after 04:00”; “your streak is at N” | push infra (APNs/FCM) + server schedule + quiet hours | Soft → hard if FOMO copy |
| T03 CMP | Only if ads/analytics that require CMP appear | UMP / privacy screens | Onboarding friction |
| T04–T05 ads | “Watch a short clip for one extra follow-up” (only if ads ever exist) | ad SDK | Very hard to align with a reflective tone |
| T06 revive-ad | “One extra follow-up today, if you want” / “keep the streak with a reminder” — **not** “you lost” | client modal + optional ad or premium | Failure language = high risk |
| T07 rate gate | Review ask after N streak days, **without** a star filter | `StoreKit` / Play In-App Review | Star filter = trust risk |
| T08 social proof | “Other readers held streak N” — or nothing | server aggregate | Unverified percentages = risk |
| T09 streak HUD | Streak already exists in the API | already in client | Escalating with freeze/shame = risk |
| T10 time window | Planner period is already time-bound; “this week” | already in contracts | Aggressive countdown = risk |
| T11 sub | Paywall: extra readings / follow-ups / no ads (if ads appear) | Store billing + server entitlements + paywall screen | Unclear price / hidden trial = legal + brand risk |
| T12 Arcade-like | “Nine of Cups in a calm subscription” (Apple One-style) — channel model only | partnership / bundle (long path) | — |
| T13 offline exit | Cached reading offline | client cache | Fits the brand |
| T14 badge | Dot on “Today” tab if `readings_left > 0` | client | Soft; on OS icon = more aggressive |

**No recommendation.** Dumitru fills §9.

---

## 8. Rules to watch (flags only; not legal advice)

| Touchpoint | Possible flag |
|---|---|
| T03 CMP without Reject-all | EU consent / dark-pattern scrutiny |
| T07 rating gate | Store review manipulation (Apple/Google anti-gating expectations) |
| T11 subscriptions | Apple 3.1.2: clear price, length, auto-renewal, cancel path in binary / metadata; Google Play subscription policy: same clarity; EU consumer: clear price, easy cancellation |
| T11 if what you buy is hard to find | Clarity / misleading IAP |
| T06 dual-ad after decline | Not a paywall, but UX “refusal still costs an ad” — fairness / press reviews |
| T02 promo push | Consent (privacy already states it); quiet hours / frequency caps in the EU |
| Cancel path | If IAP exists: needs a clear path (Store) — gap on in-app link |

---

## 9. Decision sheet (you fill this in)

1. T01 Notification permission ask — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
2. T02 Push (FCM / promo) — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
3. T03 CMP / consent friction — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
4. T04 Banner ads — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
5. T05 Interstitial after round — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
6. T06 Revive via rewarded ad — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
7. T07 Rate gate (custom → store) — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
8. T08 Social proof % — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
9. T09 Streak display only — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
10. T10 Adventure time window — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
11. T11 Store subscriptions 1W/1M/1Y — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
12. T12 Apple Arcade ad-free channel — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
13. T13 Offline as ad escape — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
14. T14 Icon badge — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
15. Dual-ad after decline revive — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  

---

## 10. Gaps (what is missing for a complete analysis)

1. **No screen recording** from a fresh install → no `Txx-a.png` frames, no exact UI text on revive/rate/paywall.  
2. **No 7-day log** of lock-screen notifications (schedule, copy, escalation).  
3. **`adb` absent** on the machine → no `dumpsys notification|alarm|jobscheduler`, no real channels.  
4. **Emulator / device playthrough** not started — no confirmed in-game path to T11.  
5. **apktool / JADX** not configured in REA → no classic `aapt dump badging`; used binary-manifest string extraction (partial equivalent).  
6. **Free trial / best value / strikethrough** on a paywall: not seen.  
7. **Cancel subscription UI** in-app: not seen.  
8. **Inbox, SMS, email capture** in-flow: not seen.  
9. **Re-ask after notification deny**: not seen.  
10. **A/B** (1 vs 3 revive): confirmed only from Reddit, not on the played 11.0.0 build.

### What would complete the analysis
- Recording from first open (iOS or Android), with timestamps.  
- 7 days: game installed, notifications ON, screenshot every push + time.  
- If Android: Play emulator + `adb` dumpsys filtered to `com.block.juggle`.  
- An explicit yes if you want to **open** (no purchase) the in-game IAP screen, if it exists — on emulator, with recording.

---

## Out of scope (1 line)
Difficulty tuning / “rigging to ad value” claims circulate publicly (Famekite, reel Oct 2026) — unverified here; they are gameplay, not the push/paywall catalogue.

---

## Files in this folder

```
research/block-blast/
  REPORT.md          ← Romanian
  REPORT.en.md       ← this file
  SOURCES.md
  frames/            ← empty until you send video/screenshots
  apk-extract/
    info.json
    icon.png
    permissions-from-manifest.txt
```

**Stop.** No implementation in Nine of Cups. Fill the decision sheet and take it to the implementing session.
