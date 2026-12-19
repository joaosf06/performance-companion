# Project architecture rules

- Store one shared logo image with per-page placement settings for mobile, tablet, and desktop (pages without their own settings fall back to the global ones); this keeps branding consistent while letting each page and screen size be adjusted independently.
- Keep user role assignment enforced by database policies and opt-in authenticated integration tests using a disposable player; this prevents client-side privilege escalation without touching real users' roles.
- Keep the athlete management register separate from account profiles, joining live profile data for account-backed athletes; this supports manual athletes without creating authentication accounts. Attendance and financial histories remain coach-owned and protected by RLS.
- Confirm calendar sessions through one database operation that records attendance, evaluation and any automatic payment together; this prevents partial records and duplicate charges for the same booking.
