---
description: How a team built TechCol, an online store with Spring Boot and React. Payments, two-step sign-in, sessions, trade-offs and known limits.
---

## The problem

A store that sells computer components online needs more than a catalog. It has to identify customers, keep their cart, charge them and give the staff a way to manage products and orders.

## My role

TechCol was a team project, developed between August 2025 and April 2026. I wrote most of the commits in the backend repository. My main areas were the PayPal integration, the email and SMS verification codes, the access and refresh tokens, and the deployment setup.

The interface, the reports and most of the automated tests were mainly the work of my teammates, such as [the tests for the verification codes](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/test/java/com/techgroup/techcop/service/verification/VerificationCodeServiceImplTest.java). Of the code linked below, the payment and token parts are almost entirely mine; two of us wrote the verification codes.

## Decisions and trade-offs

### Calculate the total on the server

The browser never sends the amount to charge. The API reads the customer's cart, creates the PayPal order and saves the purchase only when PayPal confirms the payment. The amount comes from the stored cart [when the order is created](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L83-L102).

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

- PayPal receives the amount in Colombian pesos as if it were dollars, without tax or shipping. It must be fixed before accepting real payments.
- A purchase does not check or reduce stock, nor does it compare the final cart with the amount charged.
- Codes are generated with `Random` instead of `SecureRandom`, and the API accepts an access token to renew the session. Both must be fixed before the store goes live.
- The database has no versioned migrations, and the frontend has no automated tests.

## Result

- The store covers the full path from the catalog to a test payment, plus an administration panel.
- The backend has 61 automated tests, and its API is documented with OpenAPI.
- Both parts include a Dockerfile, and their code is public.
