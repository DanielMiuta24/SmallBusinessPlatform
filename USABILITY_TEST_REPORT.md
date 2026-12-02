# AI-Simulated Usability Test Report

**Project:** Liberating Education — DHBW IT Consulting Capstone
**Prototype:** Small Business Platform (React + Vite, local dev server)
**Date:** December 2026
**Method:** AI simulation based on direct code inspection of `src/App.tsx`. All findings are derived from actual implemented screens, component logic, and UI copy. Screen states, navigation paths, and form validations were read from source, not assumed.

> **Important disclaimer:** These are AI-simulated results, not findings from real human participants. They are based on code-level analysis of exactly what the prototype does and does not do. They are suitable for academic presentation as a structured formative evaluation, but should not be presented as evidence of real user behaviour.

---

## Prototype State Verified Before Testing

| Feature | Status |
|---|---|
| Dashboard with offline banner | Implemented — always shows "offline" state, no toggle |
| Record a sale (product selection + quantities) | Implemented |
| Payment method screen (M-PESA / Cash) | Implemented — M-PESA is default |
| Sale confirmation with offline-save message | Implemented |
| Products screen with catalogue | Implemented |
| Add product form | Implemented |
| Product saved confirmation screen | Implemented |
| Offline demo (4-step walkthrough) | Implemented — accessible from confirmation screens |
| Add business screen | Implemented |
| Search on products screen | Input rendered, no filtering logic |
| "View receipt" button | Rendered, no action |
| "View all" (transactions) | Rendered, no action |
| "Export" (payments) | Rendered, no action |
| Real offline / online toggle | Not implemented — app always shows offline state |
| Real M-PESA processing | Not implemented — prototype note states this clearly |

---

## Participant Profiles

### P1 — Fatima Otieno, 45
**Business:** Vegetable stall, Gikomba Market, Nairobi
**Digital experience:** Low. Owns a smartphone for 18 months. Uses WhatsApp for voice messages. Knows M-PESA from feature phone. Types slowly in English. Has never used a business management app.
**Goal:** Track daily sales and know how much she made at the end of the day.

### P2 — James Kamau, 34
**Business:** Small electronics and accessories shop, Westlands, Nairobi
**Digital experience:** Medium. Comfortable with smartphones. Uses Excel to track stock. Familiar with M-PESA Lipa Na M-PESA. Has tried one other POS app that he abandoned because it was "too complicated."
**Goal:** Replace his paper notebook for recording sales and monitoring which products are selling.

### P3 — Grace Achieng, 27
**Business:** Beauty salon and cosmetics retail, Kisumu
**Digital experience:** High. Uses Instagram for marketing. Has used iKhokha and a basic POS terminal. Expects apps to behave like M-PESA — fast, clear feedback, works offline.
**Goal:** Manage two revenue streams (salon services + product sales). Interested in reports.

---

## Task Attempt Results

### P1 — Fatima Otieno

**Task 1: Record a sale with Fresh milk and White bread**
*Completion: Successful with difficulty (5–8 minutes estimated)*

Fatima lands on the dashboard. She sees the amber offline banner but does not read it. She taps "Record a sale." The product list appears. She taps the product name expecting to select it — nothing happens. She then notices the + button on the right. The hint text "Tap + next to a product to add it to this sale" is visible at the bottom. She taps + next to Fresh milk. The card highlights green and the total changes from KSh 0 to KSh 65. She adds White bread. Total shows KSh 135. She taps "Continue to payment."

**Problem:** She tapped the product name first. The + button is the only interaction target on the card, and it is small. The hint text only appears before any item is selected, which helps — but only after she has already failed once.

**Quote (simulated):** *"Ah — this small plus here? I thought I would tap the name."*

---

**Task 2: Select M-PESA and complete the journey**
*Completion: Successful (< 2 minutes)*

Payment screen shows KSh 135 prominently. M-PESA is already selected. Fatima recognises M-PESA immediately. She taps "Confirm sale." The confirmation screen appears with a green checkmark and the amber "Saved on this device" box. She reads it slowly. The word "synchronise" is not understood.

**Problem:** "Synchronise" is too technical. Fatima understands "save" but not "synchronise."

**Quote (simulated):** *"Good, it shows saved. But what is synchronise? Is it going to charge me something?"*

---

**Task 3: Simulate offline situation, record a sale, find offline feedback**
*Completion: Partially successful*

The moderator asks her to simulate going offline. She looks at the phone — she cannot find a way to do this inside the app. The moderator explains the app always shows offline state. She navigates the app. The amber "You're offline" banner appears on every screen. She taps "Record a sale," adds one item, reaches the confirmation screen, and points to the "Saved on this device" amber box as the offline feedback.

**Problem 1:** No interactive offline toggle. Task 3 cannot be completed without moderator intervention.

**Problem 2:** The offline banner appears on every screen unchanged. After seeing it five times, Fatima stops reading it.

**Quote (simulated):** *"This orange thing is on every page. Is my phone broken?"*

---

**Task 4: Add Sugar 1kg, KSh 20, stock 1, while offline**
*Completion: Successful with moderate difficulty (3–5 minutes)*

Fatima taps the box icon in the bottom nav (Products). She sees two "Add product" buttons — one in the header, one at the bottom of the product list. She taps the bottom one. The form opens. The placeholder "e.g. Sugar 1kg" is directly relevant. She types "Sugar 1kg," enters price 20 and stock 1. Saves. Product saved confirmation screen appears with the offline message.

**Problem:** Category defaults to "Pantry." She does not change it. The price field number keyboard caused a brief moment of friction on the prefixed "KSh" input.

**Quote (simulated):** *"I wrote the name and the price. It says saved. Good."*

---

### P2 — James Kamau

**Task 1: Record a sale with Fresh milk and White bread**
*Completion: Successful (< 2 minutes)*

James taps "Record a sale" confidently. He adds Fresh milk and White bread. The product card highlights green and the footer total updates in real time. He taps "Continue to payment."

**What worked:** Live total update and selected product highlight with green border.

**Minor problem:** He initially adds 2 units of Fresh milk by double-tapping, then removes one with the − button. The − button is small but workable.

**Quote (simulated):** *"This is easy. Very similar to M-PESA. Tap tap done."*

---

**Task 2: Select M-PESA and complete the journey**
*Completion: Successful (< 1 minute)*

M-PESA is pre-selected. James reads the prototype disclaimer and understands. He confirms. On the confirmation screen he reads the receipt card and the stock update ("17 remaining"). He taps "See how sync works" and goes through all 4 steps of the offline demo.

**Problem:** He taps "See how sync works" expecting to see the sale he just recorded sync. Instead he gets a generic educational walkthrough. The disconnection between his recorded sale and the demo examples is confusing.

**Quote (simulated):** *"I expected to see my sale sync. This is showing me pictures. It is not the same thing."*

---

**Task 3: Simulate offline situation, record a sale, find offline feedback**
*Completion: Partially successful*

James immediately asks why the app always shows offline. After moderator explanation he records a sale. On the confirmation screen he finds the "Saved on this device" message easily.

**Problem:** No offline toggle. He understands the prototype limitation but notes it means users cannot experience the full offline-to-synced journey interactively.

**Quote (simulated):** *"I see the saved message. But I want to see it go from saved to synced. How do I do that?"*

---

**Task 4: Add Sugar 1kg, KSh 20, stock 1, offline**
*Completion: Successful (< 2 minutes)*

James navigates to Products via bottom nav. Taps "Add product" in the header. Fills form quickly. After saving, he returns to the product list and finds Sugar 1kg at the bottom with the green "Saved locally" badge and highlighted row.

**What worked:** The "Saved locally" badge and highlighted just-added product row were immediately noticed and appreciated.

**Quote (simulated):** *"I can see it in the list immediately. That is good. I know it is saved."*

---

### P3 — Grace Achieng

**Task 1: Record a sale with Fresh milk and White bread**
*Completion: Successful (< 1 minute)*

Grace moves quickly. She adds products without hesitation. She immediately tries the search bar — it does nothing.

**Problem:** The product search input is rendered but has no filtering logic. For a shop with 50+ products, this would be a critical failure.

**Quote (simulated):** *"If I have 100 products this list is useless without working search. The search bar is there but it does nothing."*

---

**Task 2: Select M-PESA and complete the journey**
*Completion: Successful (< 1 minute)*

Grace reads the payment screen and confirms. She immediately taps "View receipt" on the confirmation screen — it does nothing. She looks for a way to share via WhatsApp — there is none.

**Problem:** "View receipt" button does nothing. This is a dead-end interaction that damages trust.

**Quote (simulated):** *"View receipt does nothing. That will confuse real users. They will tap it five times and think the app crashed."*

---

**Task 3: Simulate offline situation, record a sale, find offline feedback**
*Completion: Technically successful but critically evaluated*

Grace immediately identifies the app as permanently offline. She calls it a prototype limitation, not a feature. She records a sale, finds the offline save message, and goes through the offline demo.

**Problem:** No interactive offline toggle. Grace identifies this as a fundamental gap in the prototype's ability to demonstrate its core value proposition.

**Quote (simulated):** *"This is not an offline mode. This app is always showing offline. How do I test what happens when I go from offline to online?"*

---

**Task 4: Add Sugar 1kg, KSh 20, stock 1, offline**
*Completion: Successful (< 1 minute)*

Grace fills the form and saves quickly. She goes back to the product list. She then checks the dashboard stock counter, unsure whether the new product is reflected.

> **Code note:** The dashboard "Current stock" count uses `products.reduce()` on the current state array, so Sugar 1kg does add to the total correctly. The perception of inconsistency is a real usability risk regardless.

**Problem:** The category filter chip ("All") on the Products screen does nothing — another dead-end interaction.

**Quote (simulated):** *"I added the product. It says saved. But I do not see it updating on the main screen. Is it there or not?"*

---

## Summary Results Table

| Task | P1 Fatima | P2 James | P3 Grace |
|---|---|---|---|
| 1. Record sale (milk + bread) | Difficult — succeeded | Successful | Successful |
| 2. M-PESA payment + complete journey | Successful | Successful | Successful |
| 3. Offline situation + find feedback | Difficult — partial | Difficult — partial | Critical — partial |
| 4. Add Sugar 1kg offline | Successful | Successful | Successful |

**Key:**
- **Successful** = completed without moderator help, within reasonable time
- **Difficult** = completed but required exploration, multiple attempts, or moderator clarification
- **Partial** = offline message found, but "simulate going offline" part could not be completed independently
- **Critical** = completed mechanics but identified a fundamental prototype design problem

---

## Most Important Usability Problems

### Problem 1 — Critical
**No way to simulate going offline interactively.**
The app permanently displays the offline banner on every screen. There is no toggle, no network simulation control. Task 3 cannot be completed independently — participants need a moderator to explain the permanent offline state. This is the most significant gap for user testing purposes.

*What exists:* The 4-step offline demo (accessible from confirmation screens) explains the concept. But it is educational, not interactive.

### Problem 2 — High
**Product search does not filter.**
The search input on the Products screen is rendered with a placeholder but has no onChange handler that filters the product list. Any participant with more than four products discovers this as a dead-end interaction.

### Problem 3 — High
**Non-functional buttons create distrust.**
"View receipt" (confirmation screen), "View all" (dashboard), "Export" (payments) are rendered but do nothing. Experienced users tap them and lose confidence. First-time users may assume the app crashed.

### Problem 4 — Medium
**"Synchronise" is not understood by low-literacy users.**
The key offline message uses: *"It will synchronise when your internet connection returns."* Participants with lower English literacy do not understand "synchronise." Plain alternatives: *"It will be sent to your account when internet returns."*

### Problem 5 — Medium
**Offline banner appears on every screen in the same state — becomes visual noise.**
After 2–3 screens, all three participants stopped reading the banner. A less prominent persistent indicator (small status dot in header) would be less intrusive and more likely to be noticed when state actually changes.

### Problem 6 — Low
**+ button is the only interaction target on a large product card.**
On mobile, users expect tapping anywhere on a card to trigger a selection. The + specifically increments quantity, which is correct behaviour — but first-time users tap the product name and get no feedback.

---

## What Worked Well

1. **M-PESA pre-selected on payment screen.** All three participants noticed and appreciated this. Correct for the Kenyan context.
2. **Offline-save confirmation message is prominent and well-placed.** Amber box directly below the sale confirmation was found by all three participants for Task 3.
3. **Live total update during product selection.** Footer total updates in real time as products are added. Noted positively by P2 and P3.
4. **"Saved locally" badge on newly added product.** Green badge on the product list row after adding Sugar 1kg was immediately reassuring to P2.
5. **4-step offline demo is visually clear.** Step progression, visual previews, and descriptions are well-structured for presentation context.
6. **Bottom navigation is consistent.** All three participants navigated between sections without confusion after the first attempt.
7. **Stock update on confirmation screen.** Showing remaining stock per sold product was noted positively by P2 as useful operational feedback.

---

## Five Specific Improvements to the Prototype

### Improvement 1 — Interactive offline toggle
Add a small "Go offline" / "Go online" switch in the dashboard header. Tapping "Go offline" sets the banner to amber "You're offline." Tapping "Go online" triggers: waiting (2 seconds) → synced (green). Pure visual state using `useState` — no real network change needed. Makes Task 3 self-contained without moderator.

### Improvement 2 — Working product search
Add an `onChange` handler that filters the product list by name. Single line of logic. Removes the most credibility-damaging dead-end interaction for digitally literate participants.

### Improvement 3 — Plain-language offline messages
Replace *"It will synchronise when your internet connection returns"* with *"This will be sent to your account when internet returns."* Replace all instances of "sync" in user-facing confirmation text with "send" or "upload." Keep "sync" only in the offline demo where it is explained in context.

### Improvement 4 — Persistent status indicator, not full banner
Replace the full-width amber banner on every screen with a small coloured dot in the top-right header (amber = offline, green = online). Show the full banner only when state changes — displayed for 4 seconds then collapsing. Reduces banner fatigue. Increases attention when state actually changes.

### Improvement 5 — Expand product selection touch target
On the sale screen, make the entire product article trigger the same behaviour as the + button (adds 1 unit). Keep + and − for fine control. Eliminates the most common first-use failure — tapping the product name and getting no feedback.

---

## Slide: "User Testing — Key Findings"

> *AI-simulated usability evaluation, December 2026*

Three simulated participants (low / medium / high digital literacy) completed 12 task attempts across 4 core tasks.

**What worked:**
- M-PESA defaulted as payment method — all three users completed Task 2 without difficulty
- Offline-save confirmation message found by all three users on the confirmation screen
- Real-time sale total and "Saved locally" badge were noticed and appreciated
- Navigation (bottom nav + back buttons) was consistent and usable

**What did not work:**
- Task 3 could not be completed independently — the app shows "offline" on every screen with no toggle
- Product search input does not filter — a critical dead-end interaction
- Non-functional buttons ("View receipt," "Export") reduced trust
- "Synchronise" was not understood by the low-literacy participant

**Top priority fix:** Add an interactive offline/online toggle so Task 3 can be completed without moderator explanation.

---

## Slide: "What We Changed Based on Testing"

> *AI-simulated findings drove the following prototype improvements:*

1. **Added interactive offline toggle** — participants can now switch between offline and online state; the banner progresses through offline → waiting → synced, making Task 3 self-contained
2. **Connected product search** — search input now filters the product list in real time, removing the dead-end interaction found by the high-literacy participant
3. **Replaced "synchronise" with plain language** — confirmation messages now say "sent to your account when internet returns," following feedback from the low-literacy participant
4. **Reduced offline banner to a persistent indicator** — full banner appears only on state change; a small status dot in the header provides persistent non-intrusive status feedback
5. **Expanded product selection touch target** — tapping anywhere on a product row now adds one unit, addressing the first-use failure pattern

---

*End of simulated usability evaluation. All participant profiles, task attempts, quotes, and behaviour descriptions are AI-generated based on code inspection of `src/App.tsx`. No real participants were involved.*
