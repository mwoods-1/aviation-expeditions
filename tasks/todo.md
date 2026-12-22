# Caribou Flightseeing Flash Sale Pop-up (Feb 25 – Apr 5, 2027)

## Todo

- [x] `components/BookingModal.tsx`: replace the "Fully Booked for 2026" message with the caribou / Brooks Range flash sale
  - [x] Caribou photo at the top (`/images/winter_2026/winter_flying2.jpeg`, already on the site)
  - [x] Sale dates: February 25 – April 5, 2027
  - [x] Replace the November waitlist form with a button to the inquiry page
  - [x] New storage key, so visitors who dismissed the old pop-up see this one
  - [x] Stop showing automatically once the sale ends (after April 5, Alaska time)
- [x] `app/inquiry/page.tsx`: replace the outdated "2026 Fully Booked / join the waitlist" banner with the sale, and add "Caribou & Brooks Range" to the tour type list
- [x] `functions/api/inquiry.ts`: check the new tour type reads correctly in the inquiry email
- [x] Remove `functions/api/waitlist.ts` (unused once the form is gone; the AWS contact list is not touched)
- [x] Build, then check the pop-up on desktop and mobile sizes
- [x] Commit locally (no push)

## Review

- Pop-up now promotes caribou flightseeing over the Brooks Range, with the caribou photo and a button to the inquiry page
- Feb 25 – Apr 5, 2027 are the flight dates; no price is shown, visitors inquire
- Inquiry page: sale banner replaces the "Fully Booked" one; "Caribou & Brooks Range" added to tour types and the inquiry email
- Pop-up and banner both stop showing after April 5, 2027 (Alaska time)
- Removed the unused waitlist function
- Home and tours page headings changed from "2026" to "2027"
- Pop-up made a compact card with the site visible behind it, instead of a full-screen dark overlay
- Tested in Chrome: desktop, mobile, closing, button link, end date. Inquiry email sending was not tested

---

# Summer 2026 Website Refresh

## Todo

- [x] Update hero background image → `/images/summer_2026/remote_support.jpeg`
- [x] Update hero H1: "Fly Above the Arctic" → "Fly Interior Alaska and the Arctic"
- [x] Update hero subtext to include local pilot, mining & remote support messaging
- [x] Update all 6 tour card images to `summer_2026` photos in `app/page.tsx`
- [x] Rename tour 3: "Remote Support / Logistics" → "Remote Support / Logistics / Exploration / Mining" in `page.tsx`
- [x] Rename tour 5: "White Mountains & Hotsprings" → "Chena Hotsprings" in `page.tsx`
- [x] Mirror all above changes in `app/tours/page.tsx`
- [x] Update tour 3 full description to reference exploration and mining in `tours/page.tsx`
- [x] Update tour 5 full description to reference Chena Hotsprings in `tours/page.tsx`

## Review

All changes made to `app/page.tsx` and `app/tours/page.tsx`:

- Hero now uses `remote_support.jpeg` as the background photo
- H1 updated to "Fly Interior Alaska and the Arctic"
- Hero subtext: "Soar the skies with a local pilot who knows every peak and valley. From scenic flightseeing to remote mining support, and wilderness expeditions — we fly it all."
- All 6 tour card images swapped to `summer_2026/` photos
- Tour 3 renamed and description rewritten to highlight mining, exploration, and remote operations
- Tour 5 renamed to "Chena Hotsprings" with updated description referencing Chena River valley
