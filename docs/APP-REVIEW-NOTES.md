# Notes for App Review (draft, 25 Nov 2026)

Paste this into App Store Connect → App Review Information → Notes. Edit it before you submit, and keep it true.

It answers the two risks in the audit of 25 Nov 2026: 4.3(b), a saturated category (tarot and astrology), and 4.2, an app that only wraps a website.

---

Nine of Cups is a daily tarot reading for reflection, not fortune telling.

**What makes it different:**
- **The whole deck is painted for this app.** That is all 78 cards, plus the icon and the splash. The art is not a public-domain deck.
- **The reading answers a calm version of the question.** Before a reading, the app rewrites the person's question in neutral words. The reading then answers that version, so it does not mirror the person's fear or hope back to them.
- **Each card is read on its own first,** then the spread as a whole. The reading ends with one concrete step for the day.
- **The person can plan ahead by area of life** (work, love and others) for a day or a week.
- **There is one free reading a day.** The app does not push people to read again and again.

**Why it is an app and not a website:**
- **Sign-in:** the account lives on the device. It has no email or password, and the token is kept in the iOS Keychain.
- **Everything ships in the app:** the client, the fonts and the art. Nothing loads remotely except the readings themselves.

**How readings are written:**
- The reading texts were written once, ahead of time (with Anthropic's Claude), for every card, position, area of life and tone. The app puts each reading together from them.
- The app calls no AI. Nothing the person writes is sent to any AI or other company.
- Any reading can be sent to us as wrong from its screen ("Something off in this reading?").

**Account deletion:** You → Delete account. It deletes everything on the server at once.

**Plus and reminders** are not in this version.

**Demo:** no login is needed. Open the app, go through the short onboarding, and draw.

**Health and safety:** the readings do not give medical, legal or financial advice. If a question mentions self-harm, abuse or danger (English and Romanian words), the app does not read the cards: it points to emergency services, a crisis line and a person they trust.
