# App Store Project Plan — Evans App Studio

**Owner:** Tim  
**PM:** Jon  
**Engineer:** Vijay  
**Primary ship target:** my-golf-bag (~28 Aug 2026)  
**Parallel track:** Next Train (device testing — App Store later)  
**Last updated:** 10 Aug 2026, 11:30am

---

## STATUS BOARD

*Jon displays this section verbatim when you ask for the plan.*

**Ship target:** my-golf-bag live ~28 Aug 2026  
**Pre-payment gates:** 6 / 9 complete  
**Do not pay Apple ($149) yet.**

### MY GOLF BAG

| # | Action | Owner | Target | Status |
|---|--------|-------|--------|--------|
| 1 | Simulator running | Vijay | — | Done |
| 2 | Simulator QA | Tim | 11 Aug | Done |
| 3 | Bug-fix round | Vijay | 12 Aug | Done |
| 4 | Install on Tim's iPad | Vijay | 11 Aug | Done |
| 5 | Test on iPad | Tim | 12 Aug | Done |
| 6 | Install on Holly's iPhone | Vijay | 10 Aug | **In progress** |
| 7 | Quick check on Holly's iPhone | Tim | 10 Aug | Not started |
| 8 | Draft App Store listing | Jon | 13 Aug | Done |
| 9 | Approve listing copy | Tim | 14 Aug | Done |
| 10 | Screenshots (iPad + iPhone) | Tim | 15–16 Aug | Not started |
| 11 | Confirm privacy policy URL live | Tim | 9 Aug | Done |
| 11b | Update privacy policy email to evansappstudio@gmail.com | Vijay | Before submit | Not started |
| 12 | Go/no-go decision | Tim | 20 Aug | Not started |
| 13 | Pay Apple Developer ($149) | Tim | 24 Aug | Deferred |
| 14 | Create app in App Store Connect | Tim + Jon | 24 Aug | Not started |
| 15 | EAS iOS production build | Vijay | 25 Aug | Not started |
| 16 | TestFlight on iPad + iPhone | Tim | 26 Aug | Not started |
| 17 | Paste listing + metadata | Tim | 26 Aug | Not started |
| 18 | Submit for App Review | Vijay + Tim | 27 Aug | Not started |
| 19 | LIVE on App Store | — | 28–30 Aug | Not started |

### NEXT TRAIN (parallel — device test only, App Store later)

| # | Action | Owner | Target | Status |
|---|--------|-------|--------|--------|
| NT-1 | iOS platform setup | Vijay | 10 Aug | Done |
| NT-2 | Simulator build | Vijay | 10 Aug | Done |
| NT-3 | Simulator QA | Tim | 10 Aug | Blocked |
| NT-4 | Install on Holly's iPhone | Vijay | 10 Aug | Not started |
| NT-5 | Quick check on Holly's iPhone | Tim | 10 Aug | Not started |

### PRE-PAYMENT GATES

| Gate | Owner | Target | Status |
|------|-------|--------|--------|
| Simulator workflow verified | Tim | 11 Aug | Done |
| No known bugs (simulator) | Tim | 11 Aug | Done |
| Runs on Tim's iPad | Tim | 12 Aug | Done |
| Runs on a real iPhone | Tim | 10 Aug | Not started |
| Listing copy approved | Tim | 14 Aug | Done |
| Support email created (evansappstudio@gmail.com) | Tim | 9 Aug | Done |
| Screenshots captured | Tim | 15–16 Aug | Not started |
| Privacy policy URL confirmed | Tim | 9 Aug | Done |
| Go/no-go: ready to pay and ship | Tim | 20 Aug | Not started |

### NEXT UP

| Priority | Action | Owner |
|----------|--------|-------|
| 1 | Install Golf Bag on Holly's iPhone (#6) | Vijay |
| 2 | Quick test Golf Bag on Holly's iPhone (#7) | Tim |
| 3 | Fix Next Train simulator issues (#NT-3) | Vijay |
| 4 | Screenshots (#10) | Tim |

---

## Critical path

```mermaid
flowchart TD
    A["Simulator works"] --> B["Simulator QA"]
    B --> C["Real device: iPad"]
    C --> D["Real device: daughter's iPhone"]
    D --> E["Listing copy + screenshots"]
    E --> F["Go/no-go decision"]
    F --> G["PAY APPLE DEVELOPER $149"]
    G --> H["App Store Connect + EAS build"]
    H --> I["TestFlight on iPad + iPhone"]
    I --> J["Submit for review"]
    J --> K["LIVE"]
```

**Expo Go is not on the critical path.** Xcode simulator + EAS Build + TestFlight is the ship path.

---

## Roles

### Tim (you)
- Pay Apple Developer when we hit the go/no-go gate
- App Store Connect admin (listing, pricing, privacy questionnaire)
- Test on iPad and iPhone like a real user
- Approve copy and screenshots
- Final submit confirmation

### Vijay (Engineer)
- Run/build the app
- Xcode device installs (pre-payment)
- EAS builds, credentials, and submit
- Fix crashes or bugs found on real devices
- All terminal / technical work

### Jon (PM)
- Track milestones and call out slippage
- Draft listing copy and review readiness checklists
- Block scope creep — v1 ships as-is
- Tell you when to pay, when to submit, when to stop tinkering

---

## Rules of engagement

1. **No paying Apple until real devices pass.** Prove value on iPad + iPhone first.
2. **No feature work before TestFlight.** Bugs yes, features no.
3. **If it involves a terminal, it's Vijay.** You don't need to fight CocoaPods.
4. **"While we wait for X" tasks are traps.** If it's not on this plan, it's backlog.
5. **Done is better than perfect.** Simple app, simple listing, ship it.
6. **Golf Bag ships first.** Next Train runs in parallel for device testing only — no App Store work until Golf Bag is live.

---

## Schedule health (10 Aug)

| Track | Status |
|-------|--------|
| **Golf Bag** | **Slightly ahead** on store prep (#8, #9, #11 done early). #4 done early. Minor slip: daughter's iPhone pushed to morning (planned). |
| **Next Train** | **New scope** — not on original timeline. Acceptable if it doesn't delay Golf Bag #5 or morning iPhone session. |
| **Overall** | **On track** for ~28 Aug Golf Bag ship, assuming iPad QA tonight + iPhone tomorrow AM. |

---

## Phase A — Prove it works (simulator) ✅

| # | Task | Owner | Target | Status |
|---|------|-------|--------|--------|
| 1 | Simulator running | Vijay | — | ✅ Done |
| 2 | Simulator QA: add/edit/delete clubs, yards/metres, kill & reopen | Tim | 11 Aug | ✅ Done |
| 3 | Bug-fix round | Vijay | 12 Aug | ✅ Done |

---

## Phase B — Real devices (free, before payment)

| # | Task | Owner | Target | Status |
|---|------|-------|--------|--------|
| 4 | Install on **Tim's iPad** via Xcode (no TestFlight) | Vijay | 11 Aug | ✅ Done |
| 5 | Test on iPad — same workflow as simulator | Tim | 12 Aug | ✅ Done |
| 6 | Install on **daughter's iPhone** via Xcode | Vijay | 12 Aug | ⬜ |
| 7 | Quick check on iPhone — launches, clubs work, layout OK | Tim | 13 Aug | ⬜ |

**Exit criteria:** App runs on iPad and at least one real iPhone. No showstoppers.

**Note:** Direct Xcode installs use free Apple ID provisioning. TestFlight requires paid Developer account.

### Morning iPhone session (both apps)

When daughter's phone is available, test **both apps in one sitting**:

| Order | App | Task | Owner |
|-------|-----|------|-------|
| 1 | My Golf Bag | Install + quick check (#6–7) | Vijay + Tim |
| 2 | Next Train | Install + quick check (#NT-5) | Vijay + Tim |

---

## Parallel track — Next Train (device testing only)

**Repo:** `~/Projects/next-train-app`  
**Stack:** Capacitor (Android live on Play Store; **no iOS folder yet**)  
**App Store ship:** Phase 2 — after Golf Bag is live. Not on critical path.

| # | Task | Owner | Target | Status |
|---|------|-------|--------|--------|
| NT-1 | `npm install` + add iOS platform (`cap add ios`) | Vijay | Tonight | ✅ Done (10 Aug) |
| NT-2 | CocoaPods + Xcode build (simulator) | Vijay | Tonight | ✅ Done (10 Aug) |
| NT-3 | Simulator QA — station, direction, live times load | Tim | 10 Aug | ⬜ Blocked — issues |
| NT-4 | Install on daughter's iPhone via Xcode | Vijay | Morning | ⬜ |
| NT-5 | Tim quick check on iPhone — launches, times load, settings save | Tim | Morning | ⬜ |

**Exit criteria:** Next Train runs on a real iPhone. No showstoppers. App Store listing/privacy/email updates deferred.

**Risk flag:** Next Train is harder than Golf Bag on iOS (Capacitor + CocoaPods + API + location + ads). If Vijay hits walls tonight, **Golf Bag still wins** — don't burn the morning iPhone slot debugging Next Train.

**Later (post–Golf Bag ship):** listing copy, EvansAppStudio email in privacy, App Store Connect, iOS AdMob review, submit.

---

## Phase C — Store prep (parallel, still free)

| # | Task | Owner | Target | Status |
|---|------|-------|--------|--------|
| 8 | Draft App Store listing (name, subtitle, description, keywords) | Jon | 13 Aug | ✅ Draft ready |
| 9 | Tim approves listing copy | Tim | 14 Aug | ✅ Done |
| 10 | Screenshots — **iPad first**, then iPhone | Tim | 15–16 Aug | ⬜ |
| 11 | Confirm privacy policy URL is live | Tim | Anytime | ✅ Done (9 Aug) |
| 11b | Update privacy policy + hosted page with EvansAppStudio email | Vijay | Before submit | ⬜ |

Privacy policy: https://tdrevans-aus.github.io/my-golf-bag/privacy-policy.html

---

## Phase D — Confidence gate (still free)

| # | Task | Owner | Target | Status |
|---|------|-------|--------|--------|
| 12 | Go/no-go: "Am I confident this ships?" | Tim | 20 Aug | ⬜ |

### Pre-payment checklist

- [x] Simulator workflow verified
- [x] No known bugs from simulator pass
- [x] Runs on Tim's iPad
- [ ] Runs on a real iPhone (daughter's)
- [x] Listing copy approved
- [x] Support email created (evansappstudio@gmail.com)
- [ ] Screenshots captured (iPad + iPhone)
- [x] Privacy policy URL confirmed live (9 Aug — email still old; Vijay updates before submit)
- [ ] Go/no-go: "I'm paying to ship this"

**Only pay when every box above is ticked.**

---

## Phase E — Pay, build, ship

| # | Task | Owner | Target | Status |
|---|------|-------|--------|--------|
| 13 | **Pay Apple Developer ($149 AUD)** | Tim | 24 Aug | ⬜ |
| 14 | Create app in App Store Connect | Tim + Jon | 24 Aug | ⬜ |
| 15 | EAS iOS production build | Vijay | 25 Aug | ⬜ |
| 16 | TestFlight install on iPad + iPhone | Tim | 26 Aug | ⬜ |
| 17 | Paste listing, screenshots, privacy label, age rating | Tim | 26 Aug | ⬜ |
| 18 | Submit for App Review | Vijay triggers, Tim confirms | 27 Aug | ⬜ |
| 19 | **LIVE** (Apple review ~1–3 days) | — | ~28–30 Aug | ⬜ |

---

## App Store listing prep (for Phase C/E)

Fill in App Store Connect when ready:

| Field | Value / notes |
|-------|---------------|
| App name | My Golf Bag - Club Tracker |
| Bundle ID | `com.tdrevansaus.mygolfbag` |
| Subtitle | See draft below — pending Tim approval (#9) |
| Description | See draft below — pending Tim approval (#9) |
| Keywords | See draft below — pending Tim approval (#9) |
| Support email | evansappstudio@gmail.com (forwards to Tim) |
| Support URL | _(TBD — GitHub README or simple page)_ |
| Privacy policy URL | https://tdrevans-aus.github.io/my-golf-bag/privacy-policy.html |
| Age rating | 4+ (no objectionable content) |
| Pricing | Free (v1) |
| iPad screenshots | Required — app supports tablet |
| iPhone screenshots | Required |

### Privacy nutrition label
- Data not collected (local storage only, no accounts, no analytics)

---

## Listing copy draft (Task #8 — pending approval)

### App name (30 char max)
**My Golf Bag - Club Tracker** (28 chars) ✓

Alternative if you want shorter on the home screen icon label:
- **My Golf Bag** (11 chars) — cleaner, but less searchable

**Recommendation:** Keep the full name for App Store search.

---

### Subtitle (30 char max)
**Know your distances. Play smarter.** (35 chars — too long)

Options (pick one):

| Option | Chars | Notes |
|--------|-------|-------|
| **A** Track clubs & distances | 25 | Clear, functional |
| **B** Your clubs. Your distances. | 30 | Personal, exact fit |
| **C** Avg & PB for every club | 26 | Feature-led |

**Approved:** **B** — Your clubs. Your distances.

---

### Promotional text (170 char max, optional — can update without new build)
**Know how far you hit every club. Track average and personal-best distances, reorder your bag, and switch between yards and metres. All on your phone — no account needed.**

(168 chars)

---

### Description

```
Know your numbers. Play with confidence.

My Golf Bag is a simple club tracker for golfers who want their distances at a glance — without accounts, subscriptions, or clutter.

WHAT YOU GET
• Your full bag on one screen — avg and personal best for every club
• Add, edit, and remove clubs in seconds
• Drag to reorder — your bag, your way
• Switch between yards and metres anytime
• Everything stays on your device — private by default

BUILT FOR THE COURSE
No sign-up. No cloud sync. No ads. Open the app, check your distances, and go play.

Whether you're dialing in a new iron or reminding yourself what your 7-iron actually does, My Golf Bag keeps it simple.

Perfect for casual rounds, practice sessions, or anyone building a reliable distance chart.

Questions or feedback? evansappstudio@gmail.com
```

---

### Keywords (100 char max, comma-separated, no spaces after commas)

**golf,clubs,bag,distance,yardage,tracker,avg,handicap,round,course**

(72 chars — room to add more if you want)

Alternates to swap in: `iron,wedge,driver,metres,yards,scorecard`

---

### What's New (v1.0.0 launch notes)
```
Welcome to My Golf Bag!

Track your clubs, average distances, and personal bests — all stored locally on your device. Switch between yards and metres, reorder your bag, and keep your numbers handy for every round.
```

---

## What NOT to do

- Don't troubleshoot Expo Go — simulator + device installs are enough
- Don't pay Apple Developer until go/no-go checklist is complete
- Don't add features — ship v1 as-is
- Don't do engineering tasks yourself — hand to Vijay

---

## Milestones to celebrate

1. **First real device install (iPad)** — stops being a project, becomes an app
2. **Go/no-go yes** — you're committed
3. **TestFlight on your iPad** — one step from the store
4. **LIVE on App Store** — you shipped

---

## Quick reference

### my-golf-bag (Expo — Vijay only)

```bash
cd ~/Projects/my-golf-bag
npm start          # dev server
npm run ios        # iOS simulator
npm run build:ios  # EAS cloud build (after Apple Developer paid)
npm run submit:ios # Submit to App Store Connect
```

### next-train-app (Capacitor — Vijay only)

```bash
cd ~/Projects/next-train-app
npm install
npm run build:ads && npm run build:train-times
npx cap add ios          # first time only
npx cap sync ios
npx cap open ios         # Xcode — simulator or device
```
