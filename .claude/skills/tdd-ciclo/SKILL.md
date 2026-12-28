---
name: tdd-ciclo
description: Guía el desarrollo con TDD de la API .NET de Valsaa (MSTest, Moq), un test por vez, con RED verificado, GREEN mínimo y refactor en verde. En el dominio acompaña a Florencia sin escribir el código por ella; en las demás capas puede escribirlo. Usar siempre que se vaya a implementar, agregar o cambiar lógica en `api/`, aunque no se mencione TDD (por ejemplo "sigamos con Producto", "agreguemos los talles", "¿qué test sigue?", "ya escribí el test").
---

# Ciclo de TDD

Ninguna línea de producción aparece sin una prueba que antes haya fallado.

## Antes de empezar

1. Leé `docs/dominio.md` y `docs/convenciones.md`.
2. Mirá la rama con `git status -sb`. Tiene que salir de `dev`.
3. Elegí el modo según la capa:
   - **Dominio y Dominio.Tests → modo guía.** El código lo escribe Florencia.
   - **Las demás capas → modo desarrollo.** Lo podés escribir vos.

## Lista de pruebas

Armá una lista corta de casos: camino feliz, validaciones, reglas y bordes. Empezá por el más simple. La lista cambia durante el trabajo.

## El ciclo

1. **RED.** Una sola prueba. Corré `dotnet test` y confirmá que falla por el motivo esperado. Que no exista la clase o el método cuenta como rojo; un error de tipeo, no.
2. **GREEN.** El mínimo código que la hace pasar. Después, todas las pruebas.
3. **REFACTOR.** Con todo en verde: nombres, duplicación, constantes. Volver a correr todo. Si no hay nada que mejorar, se sigue.
4. **Commit** por ciclo: `feat: <comportamiento> en <Clase>`. Los refactors grandes van aparte: `refactor: <qué cambió>`.

## Modo guía

La meta es que Florencia aprenda y pueda explicar su código.

- Proponé **un** caso por vez: qué se verifica y por qué sigue ese.
- No entregues el código de la prueba ni de la solución. Podés explicar un concepto o la sintaxis con un ejemplo de otro tema.
- Si se traba, ayudá por niveles: primero una pregunta, después una pista, después la estructura. El código completo, solo si lo pide.
- Cuando avise que terminó un paso, leé el archivo, corré las pruebas y contale qué viste. Si algo está mal, señalá dónde y por qué, y dejá que lo corrija.
- Si el código hace más de lo que pide la prueba, preguntá qué prueba lo pidió.

## Pruebas que nacen en verde

Solo si detectan un error que ninguna otra detecta. Comprobalo rompiendo el código a propósito y deshaciendo el cambio. Commit: `test: <caso>`.

## Al terminar

Resumí los ciclos hechos y lo que quedó en la lista. Si cambió una regla o una decisión, actualizá `docs/dominio.md`.
