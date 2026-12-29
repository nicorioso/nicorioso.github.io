---
description: Cómo un equipo creó TechCol, una tienda en línea con Spring Boot y React. Pagos, acceso en dos pasos, sesiones, costos y límites conocidos.
---

## El problema

Una tienda que vende componentes de computador en línea necesita más que un catálogo. Debe identificar a sus clientes, conservar su carrito, cobrarles y permitir que el personal gestione productos y pedidos.

## Mi rol

TechCol fue mi proyecto de grado en el SENA. Lo desarrollamos en equipo entre agosto de 2025 y abril de 2026.

Hice 68 de los 88 commits del [backend](https://github.com/nicorioso/Backend_TechCol/commits/eb8073728eb01ec9b662ced8197158da57ff5c7f/), sin contar fusiones. Medido por líneas, algo más de un tercio del código actual de la aplicación es mío y la mayor parte del resto, de un compañero. El historial de Git muestra este reparto:

- **Sobre todo mío:** los pagos con PayPal, los tokens de acceso y renovación, el envío de correos y SMS, y los códigos de verificación.
- **Entre dos:** el carrito.
- **Sobre todo de mis compañeros:** el registro y el inicio de sesión, los pedidos, los reportes, la auditoría, la interfaz y la mayoría de las pruebas, como [las de los códigos de verificación](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/test/java/com/techgroup/techcop/service/verification/VerificationCodeServiceImplTest.java).

## El recorrido de una compra

1. **El navegador** envía solo productos y cantidades, nunca precios. `PUT /cart/{customerId}/sync`
2. **La API** toma los precios de la base de datos y [calcula el total](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/cart/impl/CartPriceService.java#L12-L18).
3. **La API** [crea la orden en PayPal](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L83-L191) con ese total y devuelve el enlace de pago. `POST /paypal/create-order`
4. **PayPal** muestra el pago al cliente y, cuando lo aprueba, lo devuelve a la tienda.
5. **La API** pide a PayPal que cobre la orden. `POST /paypal/capture/{paypalOrderId}`
6. **La API** [registra el pedido](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L232-L287) solo si PayPal responde `COMPLETED`. Después vacía el carrito y anota la compra en la auditoría.

La actualización del carrito, en el paso 1, es sobre todo de un compañero. El cálculo del total y los pasos de PayPal son sobre todo míos.

## Decisiones y costos

### Calcular el total en el servidor

El navegador nunca envía el importe que se cobra. La API lee el carrito del cliente, crea la orden en PayPal y guarda la compra solo cuando PayPal confirma el pago.

**Costo:** hay que sincronizar el carrito con la API antes de pagar. **Beneficio:** cambiar el precio en el navegador no cambia el cobro.

### Evitar capturar dos veces el mismo pago

Cada pedido guarda su identificador de PayPal. Si ya existe un pedido con ese identificador, [la captura no se repite](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L193-L204).

### Acceso corto, sesión renovable

El token de acceso dura 15 minutos y el de renovación, 7 días; ambos se crean en [este servicio](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/security/jwt/JwtService.java#L26-L46). Este último viaja en una cookie `HttpOnly` que JavaScript no puede leer.

**Costo:** el frontend debe renovar la sesión y reintentar peticiones. **Beneficio:** el token que mantiene la sesión queda fuera del alcance de JavaScript.

### Confirmar el acceso con un código

Después de la contraseña, la API envía por correo o SMS [un código de seis dígitos](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/verification/impl/VerificationCodeServiceImpl.java#L34-L103) que caduca en 5 minutos.

**Costo:** un paso más para el cliente y una dependencia de servicios externos. **Beneficio:** una contraseña robada no basta para entrar.

## Límites conocidos

TechCol es un trabajo académico terminado: solo usa pagos de prueba y no tiene más correcciones previstas. Una tienda real tendría que resolver esto:

- PayPal recibe el importe en pesos colombianos como si fueran dólares, sin IVA ni envío.
- Una compra no comprueba ni descuenta existencias, y tampoco compara el carrito final con el importe cobrado.
- Los códigos se generan con `Random` en lugar de `SecureRandom`, y la API acepta un token de acceso para renovar la sesión.
- La base de datos no tiene migraciones versionadas y el frontend no tiene pruebas automáticas.

## Resultado

- Presentamos TechCol como proyecto para graduarnos.
- La tienda cubre el recorrido completo, desde el catálogo hasta un pago de prueba, y un panel de administración.
- El backend tiene 61 pruebas automáticas y su API está documentada con OpenAPI.
- Las capturas usan productos de ejemplo sin fotografía; por eso muestran «ITEM».
- Ambas partes incluyen un Dockerfile y su código es público.
