# AGENTS.md

Instrucciones para los agentes de IA que trabajan en este repositorio.

## Proyecto

Valsaa es una tienda online de ropa. El backend original (Node, Express y MongoDB) se está reemplazando por una API en .NET, de a una parte por vez.

| Carpeta | Contenido | Estado |
|---|---|---|
| `client/` | React, Vite, Bootstrap y SCSS | En uso |
| `server/` | API en Node | En uso. Se borra cuando `api/` haga todo |
| `api/` | API en .NET 8: `Dominio`, `Repositorio`, `BusinessLogic`, `Api` y sus proyectos `*.Tests` | A crear |
| `legacy/` | Sitio estático original | Solo referencia |

- `docs/dominio.md`: clases, reglas y decisiones del dominio. Leelo antes de tocar `api/`.
- `docs/convenciones.md`: convenciones de código y de pruebas.

## Quién escribe qué

**El dominio y sus pruebas los escribe Florencia.** En `api/Dominio` y `api/Dominio.Tests` el agente guía, explica y revisa, pero no escribe ni modifica código salvo que se lo pida explícitamente para ese caso. En el resto del repositorio puede escribir código.

## Arquitectura de `api/`

- `Dominio` no depende de nada: ni de EF, ni de la API, ni de los DTOs.
- `Repositorio` depende de `Dominio`. `BusinessLogic`, de `Dominio` y `Repositorio`. `Api`, de `BusinessLogic`.
- Las dependencias se reciben por constructor, como interfaces.
- La API trabaja con DTOs, nunca devuelve entidades.
- Los precios, el costo de envío y el stock los decide siempre el servidor, nunca el navegador.

## Skills

| Skill | Cuándo |
|---|---|
| `tdd-ciclo` | Al implementar o cambiar lógica en `api/` |
| `cohesion-acoplamiento` | Al agregar o cambiar entidades o servicios |
| `revision-calidad` | Antes de abrir un PR |

## Git

- Las ramas salen de `dev` y los PR van a `dev`. `main` solo recibe versiones.
- Nombres: `feat/<tema>`, `fix/<tema>`, `refactor/<tema>`, `chore/<tema>`.
- Commits en español, sin líneas de atribución a la IA.
- No hacer push ni abrir PR salvo pedido.
- No subir `.env`, credenciales, `bin/` ni `obj/`.
