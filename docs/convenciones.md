# Convenciones de `api/`

## Código

- Todo en español: clases, métodos, pruebas y mensajes.
- PascalCase para tipos, métodos, propiedades y constantes. camelCase para parámetros y variables. `_camelCase` para atributos privados.
- Propiedades con `{ get; private set; }`: el estado cambia solo a través de métodos que cumplen las reglas.
- Una entidad nunca queda en un estado inválido: valida en el constructor y en cada método que la modifica.
- Las colecciones internas se exponen como `IReadOnlyList<T>`.
- Constantes con nombre en lugar de números mágicos.
- `decimal` para el dinero, nunca `double`.

## Excepciones

| Situación | Excepción |
|---|---|
| Parámetro nulo | `ArgumentNullException` |
| Número fuera de rango | `ArgumentOutOfRangeException` |
| Dato con formato o contenido inválido | `ArgumentException` |
| Regla de negocio que no permite la operación | `InvalidOperationException` |
| No se encontró lo pedido por id o código | `KeyNotFoundException` |

Una búsqueda sin resultados devuelve una lista vacía. `ArgumentNullException` y `ArgumentOutOfRangeException` con un solo argumento reciben el **nombre del parámetro**, no el mensaje.

## Pruebas

- MSTest, y Moq solo en los bordes (repositorios, pasarela de pagos, reloj). Las entidades se usan reales.
- Nombre: `Metodo_Escenario_ResultadoEsperado`, por ejemplo `Constructor_PrecioCero_LanzaArgumentOutOfRangeException`.
- Secciones `// Arrange`, `// Act`, `// Assert`.
- Un concepto por prueba, sin depender del orden, de la fecha actual ni del azar.
- Los datos que se verifican no usan valores por defecto (`0`, `false`, `null`), para que la prueba pueda fallar.
- Repositorios con EF: base en memoria distinta por prueba.
