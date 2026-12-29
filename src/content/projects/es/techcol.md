---
description: Cómo un equipo creó TechCol, una tienda en línea con Spring Boot y React. Pagos, acceso en dos pasos, sesiones, costos y límites conocidos.
---

## El problema

Una tienda que vende componentes de computador en línea necesita más que un catálogo. Debe identificar a sus clientes, conservar su carrito, cobrarles y permitir que el personal gestione productos y pedidos.

## Mi rol

TechCol fue un proyecto en equipo, desarrollado entre agosto de 2025 y abril de 2026. Hice la mayoría de los commits del repositorio del backend. Me ocupé sobre todo de la integración con PayPal, los códigos de verificación por correo y SMS, los tokens de acceso y renovación, y la preparación del despliegue.

La interfaz, los reportes y la mayoría de las pruebas automáticas fueron principalmente trabajo de mis compañeros, como [las pruebas de los códigos de verificación](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/test/java/com/techgroup/techcop/service/verification/VerificationCodeServiceImplTest.java). De lo que enlazo abajo, el código de pagos y de tokens es casi todo mío; el de los códigos de verificación lo escribimos entre dos.

## Decisiones y costos

### Calcular el total en el servidor

El navegador nunca envía el importe que se cobra. La API lee el carrito del cliente, crea la orden en PayPal y guarda la compra solo cuando PayPal confirma el pago. El importe sale del carrito guardado [al crear la orden](https://github.com/nicorioso/Backend_TechCol/blob/eb8073728eb01ec9b662ced8197158da57ff5c7f/src/main/java/com/techgroup/techcop/service/payment/impl/PaymentServiceImpl.java#L83-L102).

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

- PayPal recibe el importe en pesos colombianos como si fueran dólares, sin IVA ni envío. Debe corregirse antes de aceptar pagos reales.
- Una compra no comprueba ni descuenta existencias, y tampoco compara el carrito final con el importe cobrado.
- Los códigos se generan con `Random` en lugar de `SecureRandom`, y la API acepta un token de acceso para renovar la sesión. Ambas cosas deben corregirse antes de publicar la tienda.
- La base de datos no tiene migraciones versionadas y el frontend no tiene pruebas automáticas.

## Resultado

- La tienda cubre el recorrido completo, desde el catálogo hasta un pago de prueba, y un panel de administración.
- El backend tiene 61 pruebas automáticas y su API está documentada con OpenAPI.
- Ambas partes incluyen un Dockerfile y su código es público.
