---
name: cohesion-acoplamiento
description: Analiza las responsabilidades y dependencias de las clases C# de la API de Valsaa con GRASP y SOLID, y propone refactors que se aplican solo si se aprueban, con las pruebas en verde. Usar al agregar o cambiar entidades o servicios en `api/`, y cuando se hable de diseño, responsabilidades, cohesión, acoplamiento, GRASP, SOLID o dónde poner una regla (por ejemplo "¿esto va en la orden o en el servicio?", "¿esta clase hace demasiado?").
---

# Cohesión y acoplamiento

## 1. Medir

Para cada clase del alcance, leé el código completo y anotá:

- **Dependencias del constructor.** 1 o 2 es normal; 3 o 4 se justifica si coordina varias entidades; 5 o más sugiere dividir.
- **Dependencias concretas** donde debería haber una interfaz.
- **Grupos de métodos** que no comparten atributos ni se llaman entre sí. Dos o más grupos sugieren más de una responsabilidad.

Son pistas para mirar mejor, no reglas automáticas.

## 2. Analizar

| Pregunta | Principio |
|---|---|
| ¿Se describe en una frase sin "y"? | SRP, Alta Cohesión |
| ¿La regla está en la clase que tiene los datos? | Experto |
| ¿El servicio coordina, o decide por las entidades? | Controlador |
| ¿Crea el objeto quien lo contiene? | Creador |
| ¿Depende de interfaces en los bordes? | DIP, Bajo Acoplamiento |
| ¿Hay un `switch` por tipo que elige un comportamiento? | Polimorfismo, OCP |
| ¿Hay herencia donde solo cambia un dato? | Diseño simple |
| ¿Navega por objetos ajenos? | Ley de Demeter |

## 3. Reportar

```
# Cohesión y acoplamiento — <alcance>

| Clase | Dependencias | Responsabilidad |
|---|---|---|

## Propuestas
1. **<Clase>: <problema>.** <Principio>. Ahora: <archivo:línea>. Propuesta: <cambio>. Riesgo: <qué toca>.

## Se mantiene
- <Clase>: <por qué su diseño está bien>.
```

De mayor a menor impacto. Si no hay nada para mejorar, decilo y justificalo.

## 4. Aplicar

Solo lo aprobado. **En el dominio lo aplica Florencia** y vos la guiás. En las demás capas:

1. Todas las pruebas en verde antes de empezar.
2. Pasos chicos, sin cambiar comportamiento. Si hace falta comportamiento nuevo, va con `tdd-ciclo`.
3. Correr todas las pruebas después de cada paso.
4. Un commit por refactor: `refactor: <qué cambió> (<principio>)`.

Si cambia una decisión de diseño, actualizá `docs/dominio.md`.
