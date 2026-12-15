# Restful Booker API Tests

Automated API tests for the [Restful Booker API](https://restful-booker.herokuapp.com/apidoc/index.html), written with Playwright and TypeScript. There is no UI testing.

## In Scope

- Login with a valid and an invalid username and password
- Create a booking, get it, update it, delete it, and check it is gone
- Error cases: wrong booking ID, missing fields, and missing or wrong token

## How to run

You need Node.js 18 or newer.
npm install
npm test

## Folder structure
src/
  config     :  base URL, username and password
  Test_data  :  booking details used by the tests
  Utils      :  helper functions (get a token, create a booking)
tests/
  auth.spec.ts      :  login tests
  booking.spec.ts   :  create, get, update, delete
  negative.spec.ts  :  error cases


## Workflow

- The tests use Playwright's APIRequestContext. The base URL is set once in playwright.config.ts.
- The booking ID is read from the create response.
- Getting a token and creating a booking are helper functions, so the code is not repeated.
- Each test checks the status code and the response body.

## Assumptions and limitations

- Tests use the public demo API, so they need internet and can be slow.
- Credentials are the public demo ones, kept in src/config/config.ts.
- This API returns unusual codes, and the tests assert them as they are:
  - wrong login: 200 with "Bad credentials" 
  - successful delete: 201
  - missing fields on create: 500 
  - deleting a missing booking: 405 
- The booking flow tests run in order because they share one booking ID.
