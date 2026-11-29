# PROMPTS.md

## Project
Event Booking System (Next.js + Prisma + Neon PostgreSQL)

This file records cases where AI suggestions required validation, correction, or additional work before becoming production-ready.

---

## Issue 1 - Default Next.js Homepage

Problem:

The project still displayed the default Next.js starter template instead of project-specific content.

AI Suggestion:

Replace the starter template with a homepage that consumes the Events API.

Resolution:

Implemented a custom homepage that fetches events from the backend and displays:

- Event title
- Description
- Capacity
- Remaining seats

Result:

Users can browse events from the database.

---

## Issue 2 - Truncated page.tsx

Problem:

Homepage component became truncated and generated a build failure.

Error:

Expected '</', got '<eof>'

Resolution:

Reviewed the compiler output, restored all missing JSX closing tags, and rebuilt the project.

Result:

Application compiled successfully.

---

## Issue 3 - Admin Dashboard Styling

Problem:

Input fields on the Admin page appeared blank because of poor foreground and background contrast.

Resolution:

Updated Tailwind styling for:

- Input fields
- Textarea fields
- Placeholder text

Result:

Admin form became readable and usable.

---

## Issue 4 - Navigation Between Pages

Problem:

Signup, Login, Admin, and Home pages existed independently without navigation.

Resolution:

Created a shared layout with navigation links for:

- Home
- Signup
- Login
- Admin
- My Bookings

Result:

Application became easier to navigate.

---

## Issue 5 - Concurrency Test Validation

Problem:

AI initially suspected test-concurrency.ts was corrupted.

Verification:

Executed:

npx tsc test-concurrency.ts

Result:

File compiled successfully.

Conclusion:

The displayed HTML entities were introduced by chat rendering and not present in the actual file.

---

## Issue 6 - Preventing Seat Overselling

Challenge Requirement:

No oversell under concurrent requests.

Resolution:

Implemented a transactional update using:

remaining >= requested_quantity

before decrementing inventory.

Result:

Multiple users cannot reserve more seats than the event capacity.

---

## Issue 7 - Hold Expiration

Challenge Requirement:

Expired holds must automatically release seats.

Resolution:

Implemented cleanupExpiredHolds.ts.

Behaviour:

- Find expired ACTIVE holds.
- Return inventory to the event.
- Mark hold as EXPIRED.

Result:

Expired reservations no longer block inventory.

---

## Issue 8 - Booking Idempotency

Challenge Requirement:

Repeated confirmation requests must not create duplicate bookings.

Resolution:

Implemented IdempotencyKey table.

Behaviour:

- Store processed requests.
- Reject duplicate confirmation attempts.
- Return previously processed result.

Result:

Duplicate booking creation is prevented.

---

## Issue 9 - Event Management UI

Problem:

Events could only be created through APIs.

Resolution:

Created Admin Dashboard page.

Features:

- Create event
- Set capacity
- Add description

Result:

Events can be managed through the frontend.

---

## Issue 10 - Booking Management UI

Problem:

Users could not view booking information through the frontend.

Resolution:

Implemented My Bookings page.

Features:

- View holds
- View bookings
- Booking management

Result:

Users can review their reservations.

---

## Issue 11 - Build Validation

Verification:

Executed:

npm run build

Result:

Production build completed successfully.

Outcome:

Application is deployment-ready.

---

## Lessons Learned

- Always verify AI-generated code using actual build output.
- Database-level concurrency protection is critical for booking systems.
- Hold expiration must restore inventory.
- Idempotency is required for reliable booking confirmation.
- Build success is a stronger indicator than assumptions about source code.
- Small UI improvements significantly improve usability.