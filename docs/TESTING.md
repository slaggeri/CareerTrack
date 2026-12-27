# Test plan

## Automated checks

- `cd server && npm test` runs the Node built-in test runner.
- `cd client && npm run build` verifies the React/Vite production bundle compiles.

## Manual test cases

| ID | Scenario | Expected result |
|---|---|---|
| TC-01 | Open `/api/health` | HTTP 200 and success JSON |
| TC-02 | Create valid application | HTTP 201; document saved in MongoDB |
| TC-03 | Submit without company or role | Client blocks submission; schema rejects invalid API payload |
| TC-04 | Update an existing application | HTTP 200; changed values persist |
| TC-05 | Update unknown ID | HTTP 404 |
| TC-06 | Delete an existing application | HTTP 200; document removed |
| TC-07 | Search by company | Only matching records shown |
| TC-08 | Filter by status | Only selected status shown |
| TC-09 | API/database unavailable | UI displays error and retry action |
| TC-10 | Narrow viewport | Navigation and table remain usable via responsive layout/scroll |

Record actual execution date, environment and pass/fail evidence before submission. The test suite is intentionally small and should not be represented as comprehensive integration coverage.
