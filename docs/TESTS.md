# Ittizan — Test Cases

This file lists the app's test cases: what is tested, who tests it, and how. Results are recorded in `docs/TEST_LOG.md`.

- **Amani** built the backend, so she runs the **White-box** (W) cases from inside the database, plus some **Black-box** (B) cases.
- **Ghaida** did not take part in building the app, so she runs most **Black-box** cases from the published app without reading the code (independent testing).

## How to run the tests

### Black-box (B)
- Use the app published on Netlify with a test account (never a real one).
- Follow the steps, compare what happens with the expected result, and record it in `TEST_LOG.md`.

### White-box (W)
- Run in the Supabase project's **SQL Editor**, each test inside `begin; … rollback;` so no data is changed.
- To test permissions (RLS) as a specific user:
  ```sql
  begin;
  set local role authenticated;
  set local request.jwt.claims = '{"sub":"<user id>"}';
  -- the query under test
  rollback;
  ```
- Cases that need a code review (such as I08-W1) are recorded with the file and line.

## Test cases

| Group | Test Case ID | Type | Tester | SRS Requirement | Steps | Expected Result |
| --- | --- | --- | --- | --- | --- | --- |
| I01 Account | I01-W1 | White-box | Amani | 8.1 | As user A: `select` and `update` user B's row in `profiles` | 0 rows returned; the update changes nothing |
|  | I01-B1 | Black-box | Ghaida | 3.1.2 | Sign up with a new email, then enter the code received by email | The code has 6 digits; the account is activated and opens the app |
|  | I01-B2 | Black-box | Ghaida | 3.1 | "Forgot password" with the same email, set a new password, then sign in with it | The email arrives; the new password works and the old one is refused |
|  | I01-B3 | Black-box | Ghaida | Added | Open the profile: save with an empty phone, then add a phone and turn on marketing consent | Saves without a phone; then the phone and consent are saved and still shown after reopening |
| I02 Account deletion | I02-W1 | White-box | Amani | 3.1.8 | Delete a test user, then count their rows in every user table (`profiles`, activities, challenges, favorites, schedule, invitations…) | 0 in every table |
|  | I02-B1 | Black-box | Ghaida | 3.1.8 | Profile → Delete account → confirm, then try to sign in with the same email | The account is deleted after confirmation; sign-in is refused |
| I03 Interests and suggestions | I03-W1 | White-box | Amani | 3.4.4 | Insert a rating other than `up`/`down`; then change an existing rating and compare `rated_at` | The first is refused; the second updates `rated_at` |
|  | I03-B1 | Black-box | Ghaida | 3.4.1 | Choose interests and a state, note the suggestions, then change the interests | The suggestions change and match the new interests |
|  | I03-B2 | Black-box | Ghaida | 3.4.4 | Rate a suggestion 👍, then change it to 👎 | One rating remains, with the latest value |
| I04 Activities | I04-W1 | White-box | Amani | Added | Insert a custom activity with an empty title, then with duration 0, then 481 | All three are refused |
|  | I04-W2 | White-box | Amani | 3.4.5 | Insert a `user_activities` row with both a built-in and a custom activity | Refused (exactly one is required) |
|  | I04-B1 | Black-box | Ghaida | 3.4.5–3.4.6 | Start an activity, confirm it is completed, then open Achievements | It appears in Achievements with its completion time |
|  | I04-B2 | Black-box | Ghaida | Added | Add a custom activity with a title and duration, then start it | It appears in My activities and starts normally |
| I05 Challenges | I05-W1 | White-box | Amani | 3.5 | Update a challenge status to a value other than `in_progress`, `paused`, `left`, `completed` | Refused |
|  | I05-W2 | White-box | Amani | 3.5 | Compare `challenge_completion_counts()` with a manual count from `user_challenges` | Same numbers |
|  | I05-B1 | Black-box | Ghaida | 3.5 | Start a challenge → pause → resume → complete | The status changes in that order; the challenge appears under Completed |
|  | I05-B2 | Black-box | Amani | 3.5 | Step challenge: complete two steps | Each step is recorded and the progress is shown |
| I06 Scheduling | I06-W1 | White-box | Amani | Added | Insert an appointment with a 15-minute reminder | Refused (only 0, 10, 30 or 60 are allowed) |
|  | I06-B1 | Black-box | Amani | Added | Schedule an activity in one hour with a 10-minute reminder, then cancel it | It appears in the schedule, then becomes cancelled |
| I07 Favorites | I07-W1 | White-box | Amani | Added | Insert a favorite with both an activity and a challenge, and an empty one | Both are refused |
|  | I07-B1 | Black-box | Amani | Added | Add an activity and a place to Favorites, then remove them | They appear in Favorites, then disappear |
| I08 Discover nearby | I08-W1 | White-box | Amani | 5.3 | Review `discover-nearby/index.ts` and the database tables | The location is not stored in any table or written to logs; invalid coordinates return 400 |
|  | I08-B1 | Black-box | Amani | 3.4.3 | Allow location → choose a place type | Nearby places are shown |
|  | I08-B2 | Black-box | Amani | 3.4.3 | Deny location permission → Discover nearby | A clear message instead of an empty page or an error |
| I09 Invitations | I09-W1 | White-box | Amani | Added | As another user: `select` on `invitations`; then `respond_invitation` on a cancelled invitation | 0 rows; the cancelled invitation does not change |
|  | I09-B1 | Black-box | Amani + Ghaida | Added | Amani schedules a group activity and sends the invitation link; Ghaida opens it in a private window without an account and accepts with her name | She sees the appointment details; for Amani the invitation becomes "accepted" with Ghaida's name |
| I10 Focus and privacy | I10-W1 | White-box | Amani | Added | Insert a focus session with 0 minutes | Refused |
|  | I10-B1 | Black-box | Amani | Added | Run a short focus session, then open Statistics | The session is counted in the statistics |
|  | I10-B2 | Black-box | Ghaida | 8.1 | Sign in as user A and add an activity, then sign out and sign in as user B on the same device | None of A's data is shown |

**Count:** Amani 12 W and 6 B; Ghaida 10 B; the invitation case (I09-B1) is run together. "Added" = a feature added after the SRS.
