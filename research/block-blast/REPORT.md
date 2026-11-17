# Block Blast! — sistemul de notificări, pop-up-uri și „plată”

English version: [`REPORT.en.md`](./REPORT.en.md)

**Joc:** Block Blast! (`com.block.juggle`) · HungryStudio / ARETIS LIMITED  
**Platformă analizată:** Android (APKM 11.0.0 / 11001, APKMirror, 13 Nov 2026)  
**Magazin iOS (doar listări publice):** App Store id `1617391485`  
**Data raportului:** 16 Nov 2026  
**Metodă:** surse publice + declarații din APK (permisiuni / SDK / string-uri de resurse). **Fără decompilare de cod.** Fără sesiune jucată de Dumitru încă, fără log de 7 zile, fără `adb`.

**Legendă evidență:** *văzut în APK* · *sursă publică* · *lipsă (gap)*

---

## 1. Întregul sistem în 10 linii

1. Jocul te ține pe tablă cu rundă infinită: fără vieți, fără energie, fără magazin de resurse.
2. Banii vin aproape numai din ads: banner permanent, interstitial între runde, un rewarded la eșec (revive).
3. Ieșirea „onestă” din ads este **offline** (fără Wi‑Fi), nu un buton „Remove ads” clar în magazinul din joc (conform teardown-urilor).
4. În listările App Store apar abonamente `1 Week / 1 Month / 1 Year` ($4.99 / $9.99 / $49.99); veniturile IAP raportate sunt neglijabile (~$5K/lună vs zeci de milioane din ads).
5. Calea reală „fără ads prin abonament” pe Apple este **Block Blast!+ pe Apple Arcade** (~$6.99/lună Arcade), nu funnel-ul din jocul free.
6. Cere permisiune de notificări (`POST_NOTIFICATIONS` + FCM în APK); politica de privacy menționează push promoțional pe bază de consimțământ.
7. Un teardown bazat pe joc (Balancy, 2025) spune: cere permisiunea, dar **nu pare să trimită reminder-e** de re-engagement.
8. Pop-up-urile relevante pentru scope: ask de notificări, CMP/consent ads, revive pe ad, rate/review filtrat, eventual interstitial după rundă.
9. Streak-ul de câștiguri e afișat, dar fără recompense / freeze / pedepse legate de retenție.
10. Pentru Nine of Cups: aici e un model „retenție prin joc + bani prin ads”, nu „retenție prin push + bani prin paywall” — contrastează puternic cu o app calmă, 1 lectură/zi.

---

## 2. Timeline de la instalare

| Moment | Ce se întâmplă (reconstruit) | Văzut de mine? | Sursă |
|---|---|---|---|
| **Minut 0** | Install APK/Play; primul launch: consent/privacy/CMP (UMP Google), apoi joc. Permisiune notificări pe Android 13+ (`Allow app to send you notifications?` există ca string de resurse). | Parțial (string + permisiuni APK) | APK strings; privacy; Famekite (CMP „reject one by one” în review-uri DE) |
| **Prima sesiune** | Joc Classic; banner jos; la eșec → ofertă revive pe rewarded ad (1×/sesiune în unele versiuni, până la 3× în A/B); după rundă → interstitial; după câteva nivele → pop-up custom de rating. | Nu (fără recording) | Balancy; Famekite; recenzii App Store; Reddit A/B revive |
| **Ziua 1** | Poți juca nelimitat online (cu ads) sau offline (fără ads). Adventure mode ~7 zile (LiveOps ușor). | Nu | Balancy |
| **Ziua 3** | Necunoscut fără log push. Sursele spun că reminder-ele lipsesc sau sunt rare. | Nu | Balancy |
| **Ziua 7** | Necunoscut. Adventure window se închide (dacă a început). | Nu | Balancy |
| **Ziua 30** | Necunoscut. Nicio dovadă publică de win-back ofertă / downsell. | Nu | — |

**Marcare:** tot ce e „sursă” mai jos e **inferență din articole/recenzii**, nu din ecranul tău. Confidență maximă **medium**, până ai recording + 7 zile de screenshot-uri lock screen.

---

## 3. Catalogul de touchpoint-uri

### T01 — System notification permission
- **Tip:** permission ask (sistem)
- **Trigger:** primul moment în care app-ul cere `POST_NOTIFICATIONS` (timing exact: gap)
- **When:** necunoscut (gap); pe Android 13+ după install
- **Where:** dialog sistem OS
- **Text (exact, din resurse APK / SDK):**  
  - Title/body tipic: `Allow app to send you notifications?`  
  - Butoane tipice: `Allow` / `Don't allow`
- **Visual:** fără frame (gap) — `frames/T01-a.png` lipsă
- **Actions:** Allow → permisiune acordată; Don't allow → refuz
- **Closing:** dialog sistem; fără X propriu
- **Frequency:** o dată per instalare tipic; re-ask după refuz = gap (nu verificat)
- **Money:** —
- **Evidence:** string în `resources.arsc` + `uses-permission POST_NOTIFICATIONS` · confidență **medium**
- **Pattern:** **neutral** (dialog OS standard). Priming ecran custom înainte = **gap**

### T02 — Push infrastructură (FCM) / marketing push (declarat)
- **Tip:** push (server)
- **Trigger:** declarat în privacy: „new features, testing invitations, and other promotional content” pe **consent**
- **When:** necunoscut; log 7 zile = gap
- **Where:** lock screen / tray
- **Text exact:** necunoscut (niciun screenshot)
- **Visual:** gap
- **Actions:** tap → app (presupus)
- **Closing:** swipe dismiss OS
- **Frequency:** Balancy: „does not appear to send any reminders” (experiență 2025) vs privacy care rezervă dreptul la push promo
- **Money:** —
- **Evidence:** privacy + `firebase-messaging` în APK · confidență **low–medium** (capabilitate da; utilizare activă neconfirmată)
- **Pattern:** **neutral** pe hârtie (consent). Dacă trimite push fără utilitate clară → de reevaluat după log

### T03 — Consent / CMP (ads privacy)
- **Tip:** modal
- **Trigger:** primul launch în regiuni cu CMP (EEA etc.)
- **When:** minut 0
- **Where:** modal peste app
- **Text exact:** gap (localizat pe regiune). Famekite citează review-uri DE: preferințe vendor respinse una câte una, fără reject-all
- **Visual:** gap
- **Actions:** Accept / Customize / Deny (variează)
- **Closing:** trebuie finalizat ca să continui (tipic CMP)
- **Frequency:** la instalare + când se cere din nou consimțământul
- **Money:** decide ads personalizate vs ads generice
- **Evidence:** privacy (UMP SDK) + Famekite · **medium**
- **Pattern:** **pressure / dark** dacă lipsește „Reject all” (confirmshaming soft + fricțiune la refuz) — **flag**, nu verdict juridic

### T04 — Banner ads (permanent)
- **Tip:** banner (ads; în scope doar ca alternativă la plată)
- **Trigger:** în timpul jocului, când e online
- **When:** permanent pe sesiune online
- **Where:** sub tablă
- **Text:** creativ ad network (variabil)
- **Visual:** gap
- **Actions:** tap → landing ad
- **Closing:** nu; dispare offline
- **Frequency:** continuu; refresh agresiv menționat pe Reddit (3s — neconfirmat oficial)
- **Money:** CPM banner
- **Evidence:** Balancy, Famekite, recenzii · **high** (existență); **low** (refresh rate)
- **Pattern:** **neutral–pressure** (prezență constantă). Offline = exit path

### T05 — Interstitial după rundă / după eșec
- **Tip:** modal full-screen ad
- **Trigger:** după fiecare rundă / după loss (surse + recenzii)
- **When:** delay după end-of-round
- **Where:** peste joc
- **Text:** ad creativ; buton close după countdown (gap pe copy exact)
- **Visual:** gap
- **Actions:** Watch / Close → înapoi la meniu / rundă nouă
- **Closing:** X după câteva secunde (tipic); unele recenzii spun că e ușor de apăsat greșit
- **Frequency:** după aproape fiecare rundă (online)
- **Money:** interstitial eCPM
- **Evidence:** Balancy; App Store reviews; TechCrunch · **high**
- **Pattern:** **pressure** (întrerupere repetată). Nu e confirmshaming pe copy-ul jocului; frecvența e presiunea

### T06 — Revive pe rewarded ad („you lost, keep going?”)
- **Tip:** offer / modal (ads ca alternativă la a plăti)
- **Trigger:** board full / nu mai poți plasa piese
- **When:** imediat la eșec
- **Where:** modal peste joc
- **Text (fragmente din resurse SDK, nu UI final confirmat):**  
  - `Watch the entire video to claim your reward`  
  - `Continue playing`  
  - `You will lose your reward` / `You will lose your reward.` (dialog dacă închizi rewarded-ul)  
  - Exactul butonului principal din UI joc = **gap** (fără screenshot)
- **Visual:** gap — așteaptă `frames/T06-a.png`
- **Actions:** Watch ad → revive; Decline → rundă pierdută + de obicei interstitial (T05)
- **Closing:** X/decline vizibil? gap. Recenzii: „decline revive → tot vezi ad”
- **Frequency:** 1×/sesiune (Balancy/Famekite) **sau** până la 3× (Reddit A/B) — **versiuni diferite**
- **Money:** rewarded CPM; nu IAP
- **Evidence:** surse + string-uri SDK · **high** (mecanică); **medium** (cap 1 vs 3); **low** (copy UI exact)
- **Pattern:** **pressure**. Dual ad (revive + interstitial dacă refuzi) = eșalonare. „You will lose your reward” pe skip rewarded = **confirmshaming ușor** (SDK ad, nu neapărat Hungry Studio copy)

### T07 — Rate / review prompt (custom → store)
- **Tip:** modal
- **Trigger:** după câteva nivele / sesiuni (Balancy: „after a few levels”)
- **When:** early session
- **Where:** modal
- **Text exact:** gap
- **Visual:** gap
- **Actions:** stele bune → Store review; stele slabe → feedback intern (filtru)
- **Closing:** gap
- **Frequency:** o dată / rareori (presupus)
- **Money:** —
- **Evidence:** Balancy · **medium**
- **Pattern:** **dark pattern** clasic de rating gate (filtrează review-urile negative din store)

### T08 — Social proof după nivel greu
- **Tip:** modal / banner in-game
- **Trigger:** win pe „hard”
- **When:** post-win
- **Where:** peste joc
- **Text:** procent „ai depășit X% jucători” (copy exact gap)
- **Visual:** gap
- **Actions:** Continue
- **Closing:** gap
- **Frequency:** pe nivele hard
- **Money:** —
- **Evidence:** Balancy · **medium**
- **Pattern:** **neutral–pressure** (dacă procentul e real = social proof; dacă nu = fake urgency/social — **neverificat**)

### T09 — Win-streak counter
- **Tip:** badge / HUD (nu pop-up)
- **Trigger:** victorii consecutive
- **When:** în timpul jocului
- **Where:** pe ecranul de scor
- **Text:** counter vizual (exact gap)
- **Visual:** gap
- **Actions:** —
- **Closing:** —
- **Frequency:** permanent cât e streak-ul
- **Money:** fără recompense / freeze (Balancy)
- **Evidence:** Balancy · **medium**
- **Pattern:** **neutral** (doar display)

### T10 — Adventure mode (fereastră ~7 zile)
- **Tip:** LiveOps / return mechanic legat de timp
- **Trigger:** eveniment Adventure activ
- **When:** fereastră de 7 zile; 96 nivele → mosaic
- **Where:** mod separat
- **Text:** gap
- **Visual:** gap
- **Actions:** joacă nivele
- **Closing:** expiră după 7 zile
- **Frequency:** periodic (actualizări)
- **Money:** indirect (mai multe sesiuni → mai multe ads)
- **Evidence:** Balancy; Famekite · **medium**
- **Pattern:** **neutral** (timp limitat pe conținut, fără countdown de preț)

### T11 — Store-listed subscriptions (1W / 1M / 1Y)
- **Tip:** paywall / IAP (listare magazin; suprafața in-game = gap)
- **Trigger:** necunoscut dacă există ecran in-game; Billing Client **9.1.0** e în APK; `com.android.vending.BILLING` e declarat
- **When:** gap
- **Where:** App Store IAP list (confirmat); Play „In-app purchases” (confirmat); UI in-game **neconfirmat**
- **Text (App Store US, exact din listare):**  
  - `1 Week Subscribe $4.99`  
  - `1 Month Subscribe $9.99`  
  - `1 Year Subscribe $49.99`
- **Visual:** gap pentru UI; listarea store e sursa
- **Actions:** Subscribe via Store; Restore? gap
- **Closing:** gap
- **Frequency:** gap
- **Money:** vezi tabelul din §4. Free trial: **nu apare** pe listarea App Store fetch-uită. Best value / strikethrough: **nevăzut**. Ce deblochează (remove ads?): teardown-uri spun că **nu există** remove-ads clar; Arcade e alternativa
- **Evidence:** App Store + billing în APK + Famekite (~$5K/lună IAP) · **high** (listare); **low** (funnel in-game)
- **Pattern:** dacă IAP e pe listă dar greu de găsit / neclar ce cumpără → flag **auto-renewal clarity** (gap pe UI)

### T12 — Block Blast!+ / Apple Arcade (canal extern)
- **Tip:** subscription (în afara jocului free)
- **Trigger:** user intră pe Arcade / news
- **When:** din 3 Sep 2026 (anunț)
- **Where:** Apple Arcade catalog
- **Text:** „no ads or in-app purchases” (site Hungry Studio)
- **Visual:** —
- **Actions:** abonament Arcade
- **Closing:** cancel via Apple Subscriptions
- **Frequency:** —
- **Money:** Arcade ~$6.99/lună (sau bundle Apple One); nu e IAP-ul din T11
- **Evidence:** TechCrunch; blockblast.com/news/12 · **high**
- **Pattern:** **neutral** (canal clar, ad-free)

### T13 — Offline escape
- **Tip:** exit path (nu pop-up)
- **Trigger:** user oprește rețeaua
- **When:** oricând
- **Where:** tot jocul fără ads
- **Text:** —
- **Actions:** joacă fără ads
- **Frequency:** la alegere
- **Money:** zero ads revenue pe sesiune
- **Evidence:** recenzii App Store; Famekite · **high**
- **Pattern:** **neutral** (exit onest). Consecință: motiv pentru lipsa remove-ads IAP

### T14 — Badge pe icon (declarat)
- **Tip:** badge
- **Trigger:** necunoscut
- **Where:** app icon (Samsung/Vivo permissions în manifest)
- **Text:** —
- **Evidence:** `com.vivo.notification.permission.BADGE_ICON`, Samsung badge READ/WRITE · **medium** (capacitate); utilizare = gap
- **Pattern:** necunoscut

### T15 — Email / SMS
- **Tip:** —
- **Evidence:** privacy menționează email la support / customer service; **nu** cere SMS în permisiuni văzute. · **medium**
- **Pattern:** —

### T16 — Inbox / mailbox in-app
- **Evidence:** nicio sursă nu descrie inbox. · **gap** / confidență n/a

---

## 4. Funnel-ul de abonament

### Drumuri spre „plată”
| Drum | Ce e | Confidență |
|---|---|---|
| A. Ads loop (T04–T06) | Nu e abonament; e monetizarea principală | high |
| B. IAP listate (T11) | 1W/1M/1Y pe store; UI in-game **nevăzut** | listare high / UI low |
| C. Apple Arcade (T12) | Block Blast!+ fără ads/IAP | high |
| D. Offline (T13) | Evită plata și ads | high |

### Planuri side-by-side (USD, App Store US)

| Plan | Preț listat | Perioadă | Free trial văzut? | „Best value”? | Strikethrough? |
|---|---|---|---|---|---|
| 1 Week Subscribe | $4.99 | 7 zile | Nu pe listare | Nu văzut | Nu văzut |
| 1 Month Subscribe | $9.99 | 1 lună | Nu | Nu văzut | Nu văzut |
| 1 Year Subscribe | $49.99 | 1 an | Nu | Nu văzut | Nu văzut |
| Apple Arcade (extern) | ~$6.99/lună | lunar / bundle | Arcade trial Apple (dacă e eligibil) | — | — |

### Ce păstrează free-ul
- Gameplay complet, inclusiv offline.
- Fără limită de sesiuni.
- Ads online; revive pe ad.

### Dacă refuzi
- Revive: pierzi runda; urmează de obicei interstitial.
- CMP: ads nepersonalizate (privacy).
- Notificări: gap pe re-ask.
- Nu există downsell documentat („ofertă mai ieftină după refuz”).

### Cum anulezi
- IAP Store: prin Google Play / App Store → Subscriptions (standard). Detaliu in-app „Manage subscription” = **gap**.
- Arcade: Apple Subscriptions.
- **Nu am cumpărat și nu am pornit trial.**

---

## 5. Sistemul de notificări

| Întrebare | Răspuns | Evidență |
|---|---|---|
| Tipuri | Privacy: push promo (features, testing invites). Local reminders de retenție: **neconfirmate** | privacy; Balancy |
| Schedule | **Necunoscut** — lipsește log 7 zile | gap |
| Personalizare (nume, progress) | **Necunoscut** | gap |
| Quiet hours | **Necunoscut** | gap |
| Dacă ignori | Balancy sugerează că oricum rareori trimit; fără log nu putem vedea escaladarea copy-ului | low |
| Setări jucător | Consent CMP in-game; OS notification settings; „Do Not Sell…” (US) în privacy | privacy |
| Canale Android | `adb dumpsys notification` **nefolosit** (adb absent pe mașină) | gap |
| Alarme/joburi locale | `dumpsys alarm/jobscheduler` **nefolosit** | gap |

**Din APK (declarații):** `POST_NOTIFICATIONS`, FCM (`firebase-messaging`), `VIBRATE`, `WAKE_LOCK`, `BOOT_COMPLETED` (intent string), badge OEM. Billing client prezent → IAP posibil, nu dovedește paywall vizibil.

---

## 6. Mecanici din spate (legate de scope)

| Mecanică | Cum e | Touchpoint legat |
|---|---|---|
| Streak | Counter vizual; **fără** reward / freeze / punish | T09 |
| Daily rewards | Play menționează „Daily puzzle challenges” în descriere; detalii UI = gap | — |
| Lives / energy | **Nu există** — sesiuni nelimitate | — |
| Come back in X hours | **Nu** (nu e nevoie; poți juca oricând) | — |
| Return offer după absență | **Nevăzut** | — |
| Adventure 7 zile | Timer de conținut | T10 |
| Revive | Soft currency = ad view | T06 |
| Difficulty assist („God Mode” după pierderi) | Menționat Balancy — **gameplay**, menționat o linie: ajută retenția sesiunii, nu e push | (out of scope, 1 linie) |

---

## 7. Ce ar putea fi în Nine of Cups

Context citit: `docs/CONTRACTS.md`, `docs/DESIGN-NOTES.md`, `client/app.js`.
Există deja: 1 lectură/zi (reset 04:00 local), streak, colecție 78 + ranks, planner, 3 follow-up-uri, ton calm. **Nu** există push, payments, paywall.

| Touchpoint BB | 1–2 echivalente posibile (tarot zilnic) | Ce ar trebui | Risc de brand calm |
|---|---|---|---|
| T01 permission | Ask OS după ce user-ul alege „reamintește-mi mâine la 8”; sau deloc | ecran client + OS permission | Ask prea devreme = zgomot |
| T02 push | „Citirea de azi e gata după 04:00”; „streak-ul tău e la N” | push infra (APNs/FCM) + server schedule + quiet hours | Soft → hard dacă e copy de FOMO |
| T03 CMP | Doar dacă apar ads/analytics care cer CMP | UMP / privacy screens | Fricțiune la onboarding |
| T04–T05 ads | „Vezi un scurt clip pentru un follow-up în plus” (doar dacă vreodată ads) | ad SDK | Foarte greu de aliniat cu tonul reflectiv |
| T06 revive-ad | „Un follow-up în plus azi, dacă vrei” / „păstrează streak-ul cu un reminder” — **nu** „ai pierdut” | client modal + eventual ad sau premium | Limbaj de eșec = risc mare |
| T07 rate gate | Ask de review după N zile cu streak, **fără** filtru de stele | `StoreKit` / Play In-App Review | Filtrul de stele = risc de încredere |
| T08 social proof | „Alți cititori au ținut streak N” — sau deloc | server aggregate | Procente neverificate = risc |
| T09 streak HUD | Deja există streak în API | deja în client | Escaladare cu freeze/shame = risc |
| T10 time window | Planner period deja e time-bound; „săptămâna asta” | deja contracts | Countdown agresiv = risc |
| T11 sub | Paywall: lecturi extra / follow-up-uri / fără ads (dacă apar) | Store billing + server entitlements + ecran paywall | Preț neclar / trial ascuns = risc legal + brand |
| T12 Arcade-like | „Nine of Cups în abonament calm” (Apple One-style) — doar ca model de canal | parteneriat / bundle (lung) | — |
| T13 offline exit | Lectura cached offline | client cache | OK cu brandul |
| T14 badge | Dot pe tab „Today” dacă `readings_left > 0` | client | Soft; pe icon OS = mai agresiv |

**Fără recomandare.** Dumitru bifează §9.

---

## 8. Reguli de urmărit (doar flag-uri; nu e sfat juridic)

| Touchpoint | Flag posibil |
|---|---|
| T03 CMP fără Reject-all | EU consent / dark pattern scrutiny |
| T07 rating gate | Store review manipulation (Apple/Google anti-gating expectations) |
| T11 subscriptions | Apple 3.1.2: clear price, length, auto-renewal, cancel path in binary / metadata; Google Play subscription policy: same clarity; EU consumer: preț clar, anulare ușoară |
| T11 dacă e greu de găsit ce cumpără | Clarity / misleading IAP |
| T06 dual-ad after decline | Nu e paywall, dar UX „refuzul tot costă un ad” — fairness / press reviews |
| T02 push promo | Consent (privacy deja o spune); quiet hours / frequency caps în UE |
| Cancel path | Dacă IAP există: trebuie cale clară (Store) — gap pe in-app link |

---

## 9. Decision sheet (completează tu)

1. T01 Notification permission ask — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
2. T02 Push (FCM / promo) — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
3. T03 CMP / consent friction — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
4. T04 Banner ads — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
5. T05 Interstitial după rundă — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
6. T06 Revive pe rewarded ad — `[ ] Take as is  [ ] Take changed  [ ] Skip` · Note: ____  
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

## 10. Gaps (ce lipsește ca să fie complet)

1. **Niciun screen recording** de la install fresh → fără frame-uri `Txx-a.png`, fără texte UI exacte pe revive/rate/paywall.  
2. **Niciun log 7 zile** de notificări pe lock screen (orar, copy, escaladare).  
3. **`adb` absent** pe mașină → fără `dumpsys notification|alarm|jobscheduler`, fără canale reale.  
4. **Emulator / device playthrough** nepornit — nicio cale in-game spre T11 confirmată.  
5. **apktool / JADX** neconfigurate în REA → fără `aapt dump badging` clasic; am folosit extragere de string-uri din binary manifest (echivalent parțial).  
6. **Free trial / best value / strikethrough** pe paywall: nevăzute.  
7. **Cancel subscription UI** in-app: nevăzut.  
8. **Inbox, SMS, email capture** in-flow: nevăzute.  
9. **Re-ask după refuz notificări**: nevăzut.  
10. **A/B** (1 vs 3 revive): confirmat doar din Reddit, nu pe build-ul 11.0.0 jucat.

### Ce ar completa analiza
- Recording de la primul open (iOS sau Android), cu timestamp-uri.  
- 7 zile: joc instalat, notificări ON, screenshot la fiecare push + oră.  
- Dacă e Android: emulator Play + `adb` dumpsys filtrate pe `com.block.juggle`.  
- Un da explicit dacă vrei să **deschidem** (fără cumpărare) ecranul de IAP in-game, dacă există — pe emulator, cu recording.

---

## Out of scope (1 linie)
Ajustarea de dificultate / acuzațiile de „rigging pe valoare ads” circulă public (Famekite, reel Oct 2026) — neverificate aici; țin de gameplay, nu de catalogul push/paywall.

---

## Fișiere în folder

```
research/block-blast/
  REPORT.md          ← acest fișier (RO)
  REPORT.en.md       ← English
  SOURCES.md
  frames/            ← gol până trimiți video/screenshot-uri
  apk-extract/
    info.json
    icon.png
    permissions-from-manifest.txt
```

**Stop.** Nicio implementare în Nine of Cups. Completează decision sheet-ul și du-l în sesiunea de implementare.
