# Playwright Restful Booker API Tests

Automated API tests for the [Restful Booker API](https://restful-booker.herokuapp.com/apidoc/index.html), written with Playwright (`APIRequestContext`) and TypeScript.

## What is covered

13 tests in 3 spec files:

- **Authentication (2):** login with valid and invalid credentials
- **Booking flow (4):** create, retrieve, update and delete a booking, verifying each result
- **Negative scenarios (7):** non-existent ID, non-numeric ID, missing fields on create, update with no or invalid token, delete with no token, delete of a non-existent booking

## How to run

You need Node.js (tested on version [your version]).

```bash
npm install
npm test
```

To run a single file:

```bash
npx playwright test tests/auth.spec.ts
```

## Project structure

```
src/
  config/       config.ts        : base URL, username and password
  Test_data/    bookingData.ts   : newBooking and updatedBooking payloads
  Utils/        helper.ts        : getToken, createBooking, authHeader
tests/
  auth.spec.ts        : login tests
  booking.spec.ts     : create, get, update, delete (run in order)
  negative.spec.ts    : error and unauthorized cases
playwright.config.ts  : test folder, timeout, base URL and Accept header
```

## How it works

- Tests use Playwright's `APIRequestContext`. The base URL is set once in `playwright.config.ts`.
- The booking ID is read from the create response, never hard-coded.
- Getting a token, creating a booking and building the auth header are helper functions, so the code is not repeated.
- Configuration and test data are kept in their own files.
- Tests check status codes, and response bodies or error messages.

## Assumptions and limitations

- The tests use the public demo API, so they need internet and can be slow.
- The username and password are the public demo ones, kept in `src/config/config.ts`.
- The tests assert the status codes and messages this API actually returns, even where they differ from common REST conventions.
- The booking flow tests run in order because they share one booking ID.
