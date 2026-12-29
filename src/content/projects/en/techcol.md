---
description: How a team built TechCol, an online store with Spring Boot and React. Payments, two-step sign-in, sessions, trade-offs and known limits.
---

## The problem

A store that sells computer components online needs more than a catalog. It has to identify customers, keep their cart, charge them and give the staff a way to manage products and orders.

## My role

TechCol was my graduation project at SENA, Colombia's public training institution. We built it as a team between August 2025 and April 2026.

I made 68 of the 88 commits in the [backend](https://github.com/nicorioso/Backend_TechCol/commits/eb8073728eb01ec9b662ced8197158da57ff5c7f/), not counting merges. Measured by lines, a little over a third of the current application code is mine, and most of the rest belongs to one teammate. The Git history shows this split:

- **Mostly mine:** the PayPal payments, the access and refresh tokens, the email and SMS delivery, and the verification codes.
- **Shared by two:** the cart.
- **Mostly my teammates':** sign-up and sign-in, orders, reports, the audit log, the interface and most of the tests, such as [those for the verification codes](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/test/java/com/techgroup/techcop/service/verification/VerificationCodeServiceImplTest.java).

## How a purchase works

1. **The browser** sends only products and quantities, never prices. `PUT /cart/{customerId}/sync`
2. **The API** takes the prices from the database and [calculates the total](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/cart/impl/CartPriceService.java#L12-L18).
3. **The API** [creates the PayPal order](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L83-L191) with that total and returns the payment link. `POST /paypal/create-order`
4. **PayPal** shows the payment to the customer and, once approved, sends them back to the store.
5. **The API** asks PayPal to charge the order. `POST /paypal/capture/{paypalOrderId}`
6. **The API** [records the order](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L232-L287) only if PayPal answers `COMPLETED`. It then empties the cart and logs the purchase in the audit log.

The cart update in step 1 is mostly a teammate's work. The total and the PayPal steps are mostly mine.

## Decisions and trade-offs

### Calculate the total on the server

The browser never sends the amount to charge. The API reads the customer's cart, creates the PayPal order and saves the purchase only when PayPal confirms the payment.

**Cost:** the cart has to be synced with the API before paying. **Benefit:** changing the price in the browser does not change the charge.

### Avoid capturing the same payment twice

Each order stores its PayPal identifier. If an order with that identifier already exists, [the capture is not repeated](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L193-L204).

### Short access, renewable session

The access token lasts 15 minutes and the refresh token 7 days; both are created in [this service](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/security/jwt/JwtService.java#L26-L46). The refresh token travels in an `HttpOnly` cookie that JavaScript cannot read.

**Cost:** the frontend has to renew the session and retry requests. **Benefit:** the token that keeps the session alive is out of reach of JavaScript.

### Confirm sign-in with a code

After the password, the API sends [a six-digit code](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/verification/impl/VerificationCodeServiceImpl.java#L34-L103) by email or SMS that expires in 5 minutes.

**Cost:** one more step for the customer and a dependency on external services. **Benefit:** a stolen password is not enough to sign in.

## Known limits

TechCol is a finished academic project: it only uses sandbox payments and has no further fixes planned. A real store would have to solve this:

- PayPal receives the amount in Colombian pesos as if it were dollars, without tax or shipping.
- A purchase does not check or reduce stock, nor does it compare the final cart with the amount charged.
- Codes are generated with `Random` instead of `SecureRandom`, and the API accepts an access token to renew the session.
- The database has no versioned migrations, and the frontend has no automated tests.

## Result

- We presented TechCol as our project to graduate.
- The store covers the full path from the catalog to a test payment, plus an administration panel.
- The backend has 61 automated tests, and its API is documented with OpenAPI.
- The screenshots use sample products without photos, which is why they show “ITEM”.
- Both parts include a Dockerfile, and their code is public.
