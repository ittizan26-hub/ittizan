# Ittizan — Test Log

Case details are in `docs/TESTS.md`. Each tester fills in **Actual Result**, **Status** (Pass / Fail) and **Date** for her rows.
If a case fails, describe exactly what happened in **Actual Result**; after the fix, add a new row with the same ID followed by `-retest`.

| Test Case ID | SRS Requirement | Type | Steps | Expected Result | Actual Result | Status (Pass/Fail) | Tester | Date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| I01-W1 | 8.1 | White-box | As user A: `select` and `update` user B's row in `profiles` | 0 rows returned; the update changes nothing |  |  | Amani |  |
| I01-B1 | 3.1.2 | Black-box | Sign up with a new email, then enter the code received by email | The code has 6 digits; the account is activated and opens the app |  |  | Ghaida |  |
| I01-B2 | 3.1 | Black-box | "Forgot password" with the same email, set a new password, then sign in with it | The email arrives; the new password works and the old one is refused |  |  | Ghaida |  |
| I01-B3 | Added | Black-box | Open the profile: save with an empty phone, then add a phone and turn on marketing consent | Saves without a phone; then the phone and consent are saved and still shown after reopening |  |  | Ghaida |  |
| I02-W1 | 3.1.8 | White-box | Delete a test user, then count their rows in every user table (`profiles`, activities, challenges, favorites, schedule, invitations…) | 0 in every table |  |  | Amani |  |
| I02-B1 | 3.1.8 | Black-box | Profile → Delete account → confirm, then try to sign in with the same email | The account is deleted after confirmation; sign-in is refused |  |  | Ghaida |  |
| I03-W1 | 3.4.4 | White-box | Insert a rating other than `up`/`down`; then change an existing rating and compare `rated_at` | The first is refused; the second updates `rated_at` |  |  | Amani |  |
| I03-B1 | 3.4.1 | Black-box | Choose interests and a state, note the suggestions, then change the interests | The suggestions change and match the new interests |  |  | Ghaida |  |
| I03-B2 | 3.4.4 | Black-box | Rate a suggestion 👍, then change it to 👎 | One rating remains, with the latest value |  |  | Ghaida |  |
| I04-W1 | Added | White-box | Insert a custom activity with an empty title, then with duration 0, then 481 | All three are refused |  |  | Amani |  |
| I04-W2 | 3.4.5 | White-box | Insert a `user_activities` row with both a built-in and a custom activity | Refused (exactly one is required) |  |  | Amani |  |
| I04-B1 | 3.4.5–3.4.6 | Black-box | Start an activity, confirm it is completed, then open Achievements | It appears in Achievements with its completion time |  |  | Ghaida |  |
| I04-B2 | Added | Black-box | Add a custom activity with a title and duration, then start it | It appears in My activities and starts normally |  |  | Ghaida |  |
| I05-W1 | 3.5 | White-box | Update a challenge status to a value other than `in_progress`, `paused`, `left`, `completed` | Refused |  |  | Amani |  |
| I05-W2 | 3.5 | White-box | Compare `challenge_completion_counts()` with a manual count from `user_challenges` | Same numbers |  |  | Amani |  |
| I05-B1 | 3.5 | Black-box | Start a challenge → pause → resume → complete | The status changes in that order; the challenge appears under Completed |  |  | Ghaida |  |
| I05-B2 | 3.5 | Black-box | Step challenge: complete two steps | Each step is recorded and the progress is shown |  |  | Amani |  |
| I06-W1 | Added | White-box | Insert an appointment with a 15-minute reminder | Refused (only 0, 10, 30 or 60 are allowed) |  |  | Amani |  |
| I06-B1 | Added | Black-box | Schedule an activity in one hour with a 10-minute reminder, then cancel it | It appears in the schedule, then becomes cancelled |  |  | Amani |  |
| I07-W1 | Added | White-box | Insert a favorite with both an activity and a challenge, and an empty one | Both are refused |  |  | Amani |  |
| I07-B1 | Added | Black-box | Add an activity and a place to Favorites, then remove them | They appear in Favorites, then disappear |  |  | Amani |  |
| I08-W1 | 5.3 | White-box | Review `discover-nearby/index.ts` and the database tables | The location is not stored in any table or written to logs; invalid coordinates return 400 |  |  | Amani |  |
| I08-B1 | 3.4.3 | Black-box | Allow location → choose a place type | Nearby places are shown |  |  | Amani |  |
| I08-B2 | 3.4.3 | Black-box | Deny location permission → Discover nearby | A clear message instead of an empty page or an error |  |  | Amani |  |
| I09-W1 | Added | White-box | As another user: `select` on `invitations`; then `respond_invitation` on a cancelled invitation | 0 rows; the cancelled invitation does not change |  |  | Amani |  |
| I09-B1 | Added | Black-box | Amani schedules a group activity and sends the invitation link; Ghaida opens it in a private window without an account and accepts with her name | She sees the appointment details; for Amani the invitation becomes "accepted" with Ghaida's name |  |  | Amani + Ghaida |  |
| I10-W1 | Added | White-box | Insert a focus session with 0 minutes | Refused |  |  | Amani |  |
| I10-B1 | Added | Black-box | Run a short focus session, then open Statistics | The session is counted in the statistics |  |  | Amani |  |
| I10-B2 | 8.1 | Black-box | Sign in as user A and add an activity, then sign out and sign in as user B on the same device | None of A's data is shown |  |  | Ghaida |  |
