---
name: revision-calidad
description: Revisa código C# de la API de Valsaa según Clean Code, las convenciones del proyecto, la separación en capas y la calidad de las pruebas, y entrega un reporte sin modificar archivos. Usar antes de abrir un PR que toque `api/`, y siempre que se pida revisar una clase, una prueba o una rama de esa parte (por ejemplo "¿está bien esto?", "revisá mi código", "¿los tests están bien?").
---

# Revisión de calidad

**No modifiques archivos.** Reportás, explicás el porqué y Florencia decide. En código del dominio describí qué cambiar, sin escribir la versión corregida salvo que la pida.

## Alcance

Lo que te indiquen. Si no indican nada, lo que cambió la rama:

```bash
git fetch -q && git diff --name-only origin/dev...HEAD -- 'api/**/*.cs'
```

Leé los archivos completos, no solo el diff. Corré `dotnet build` y `dotnet test` en `api/`.

## Qué mirar

- **Corrección:** ¿cumple `docs/dominio.md`? ¿La entidad puede quedar inválida por algún camino?
- **Nombres:** revelan intención, sin abreviaturas, una sola palabra por concepto.
- **Funciones:** chicas, hacen una cosa, pocos parámetros, sin efectos ocultos.
- **Comentarios:** explican un porqué. Si explican código confuso, conviene reescribir el código.
- **Encapsulamiento:** setters públicos, listas internas expuestas, cadenas `a.B.C.Metodo()` (Ley de Demeter).
- **Errores:** excepción correcta según `docs/convenciones.md`, validación de nulo antes de usar el valor.
- **Capas:** el dominio no conoce EF ni DTOs; la API no devuelve entidades; dependencias por constructor.
- **Pruebas:** el nombre dice lo que se verifica, pueden fallar, son independientes, un concepto por prueba.
- **Diseño simple:** sin duplicación y sin código "por las dudas".
- **Seguridad:** permisos de administrador, precios calculados en el servidor, sin credenciales en el código.

## Reporte

```
# Revisión — <alcance>

<Dos o tres líneas: estado general, build, pruebas y lo más importante>

## Importante
- `Archivo.cs:línea`: <problema>. <Regla y consecuencia>. <Qué hacer>.

## Mejorable
- …

## Lo que está bien
- <Puntos concretos>
```

Si una sección no tiene nada, decilo. No inventes hallazgos y aclará cuando algo sea una decisión discutible y no un error.
