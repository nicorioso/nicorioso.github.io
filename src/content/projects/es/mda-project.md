---
description: Cómo MDA_project publica una historia interactiva con ASP.NET Core, PostgreSQL y Next.js. Borradores, permisos, control de cambios y límites.
---

## El problema

MDA_project cuenta una historia de ficción ambientada en octubre de 2007 como si ocurriera en el muro de una red social. Quien la escribe necesita preparar borradores, ordenar los hechos por la fecha de la historia y decidir cuándo se publica cada parte, sin que los lectores vean nada antes de tiempo.

## Mi rol

Soy la única persona con commits en el repositorio: modelo de datos, panel editorial, API y sitio público. Lo desarrollo con ayuda de Codex.

## Decisiones y costos

### Separar la escritura de la lectura

El panel editorial y la API son dos aplicaciones distintas. El panel usa un rol de PostgreSQL que puede escribir; la API, otro que solo tiene permiso de lectura.

**Costo:** hay más procesos que iniciar y permisos que mantener en cada migración. **Beneficio:** un fallo en la API pública no puede modificar la historia.

### Mantener las reglas en el modelo

Las entidades no se pueden modificar libremente: validan textos, fechas y estados en sus propios métodos. Una publicación, por ejemplo, solo admite cambios de personaje y fecha mientras es borrador. Se puede ver en [la clase CharacterPost](https://github.com/nicorioso/MDA_project/blob/a853495c2dcfc46df86c37f5e7e65cf6a84a9a5b/src/Mda.Core/Character.cs).

**Costo:** más código que con propiedades públicas. **Beneficio:** una regla se escribe una vez y vale para todo el panel.

### Ocultar los borradores en un solo lugar

La API consulta los hilos y los recortes a través de [filtros compartidos](https://github.com/nicorioso/MDA_project/blob/a853495c2dcfc46df86c37f5e7e65cf6a84a9a5b/src/Mda.Core/Story.cs) que excluyen lo no publicado. La migración que añadió los borradores tampoco se puede revertir mientras exista alguno, para que no se hagan públicos por accidente.

**Costo:** revertir esa versión exige resolver antes los borradores o restaurar un respaldo. **Beneficio:** la regla de qué es público no se repite en cada consulta.

### Detectar cambios simultáneos

Las publicaciones y los recortes guardan una versión de fila. Si otra sesión cambió el mismo contenido, el panel avisa en lugar de sobrescribirlo.

**Costo:** hay que volver a abrir el contenido y repetir el cambio. **Beneficio:** no se pierden ediciones sin aviso.

## Límites conocidos

- Está en desarrollo y solo se ejecuta en local; todavía no hay una versión publicada en internet.
- No tiene pruebas automáticas. El README describe una verificación manual.
- El muro carga todas las publicaciones, sin paginación.
- El panel admite un único usuario editor, definido por configuración.

## Resultado

- El flujo editorial está implementado: personajes, borradores, publicación, respuestas, reacciones y recortes.
- El README explica cómo preparar la base de datos, los roles y las tres aplicaciones.
- El código es público.
