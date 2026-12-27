---
description: How a team built TechCol, an online store with Spring Boot and React. Payments, two-step sign-in, sessions, trade-offs and known limits.
---

## The problem

A store that sells computer components online needs more than a catalog. It has to identify customers, keep their cart, charge them and give the staff a way to manage products and orders.

## My role

TechCol was a team project, developed between August 2025 and April 2026. I wrote most of the commits in the backend repository. My main areas were the PayPal integration, the email and SMS verification codes, the access and refresh tokens, and the deployment setup.

The interface, the reports and most of the automated tests were mainly the work of my teammates.

## Decisions and trade-offs

### Calculate the total on the server

The browser never sends the amount to charge. The API reads the customer's cart, creates the PayPal order and saves the purchase only when PayPal confirms the payment.

**Cost:** the cart has to be synced with the API before paying. **Benefit:** changing the price in the browser does not change the charge.

### Avoid capturing the same payment twice

Each order stores its PayPal identifier. If an order with that identifier already exists, the capture is not repeated.

### Short access, renewable session

The access token lasts 15 minutes and the refresh token 7 days. The refresh token travels in an `HttpOnly` cookie that JavaScript cannot read.

**Cost:** the frontend has to renew the session and retry requests. **Benefit:** a leaked access token is useful for less time.

### Confirm sign-in with a code

After the password, the API sends a six-digit code by email or SMS that expires in 5 minutes.

**Cost:** one more step for the customer and a dependency on external services. **Benefit:** a stolen password is not enough to sign in.

## Known limits

- PayPal receives the amount in Colombian pesos as if it were dollars, without tax or shipping. It must be fixed before accepting real payments.
- A purchase does not check or reduce stock.
- The database has no versioned migrations, and the frontend has no automated tests.

## Result

- The store covers the full path from the catalog to a test payment, plus an administration panel.
- The backend has 61 automated tests, and its API is documented with OpenAPI.
- Both parts include a Dockerfile, and their code is public.
