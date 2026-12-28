# Dominio de Valsaa

Borrador acordado antes de escribir código. Si una prueba muestra que algo estaba mal pensado, se cambia acá también.

```mermaid
classDiagram
    Producto "*" --> "1" Categoria
    Producto "1" *-- "*" Variante
    Categoria "*" --> "1" SistemaDeTalles
    Orden "1" *-- "1..*" ItemOrden
    Orden "1" *-- "1" DatosComprador
    Orden "1" *-- "1" Envio
    Orden --> EstadoOrden
    Orden "*" --> "0..1" Usuario
    Usuario --> Rol
    Envio <|-- RetiroEnLocal
    Envio <|-- EnvioADomicilio
    EnvioADomicilio "1" *-- "1" Direccion

    class SistemaDeTalles {
        Nombre
        Talles
        Admite(talle)
    }
    class Categoria {
        Nombre
        AdmiteTalle(talle)
    }
    class Producto {
        Nombre
        Codigo
        Precio
        AgregarVariante(talle, stock)
        DescontarStock(talle, cantidad)
        ReponerStock(talle, cantidad)
    }
    class Variante {
        Talle
        Stock
    }
    class Orden {
        Codigo
        CalcularTotal()
        Pagar()
        Despachar()
        Entregar()
        Cancelar()
    }
    class ItemOrden {
        NombreProducto
        Talle
        PrecioUnitario
        Cantidad
        CalcularSubtotal()
    }
    class Envio {
        <<abstract>>
        CalcularCosto(subtotal)*
    }
```

## Talles

| Sistema | Talles |
|---|---|
| Ropa | XS, S, M, L, XL |
| Calzado | 35 a 40 |
| Único | Único |

- Cada categoría usa un sistema de talles. Un producto toma los talles de su categoría.
- `Producto.AgregarVariante` rechaza un talle que la categoría no admite y un talle repetido.
- Un producto con variantes no puede pasar a una categoría con otro sistema de talles.
- El stock es de cada variante y nunca es negativo.

**Por qué no hay herencia** (`ProductoRopa`, `ProductoCalzado`): lo único que cambia entre ellos es la lista de talles, que es un dato y no un comportamiento. Con esta solución, sumar pantalones con talle numérico es agregar un sistema, sin modificar `Producto` (OCP).

## Usuario

- Email válido y contraseña hasheada.
- Roles: `Cliente` y `Administrador`. Solo el administrador publica y modifica productos.
- Nadie puede registrarse como administrador.

## Orden

- Tiene al menos un ítem. Cada ítem guarda nombre, talle y precio **del momento de comprar**.
- Se puede comprar con cuenta o como invitado: el usuario es opcional, los datos del comprador no.
- Total = suma de los ítems + costo de envío.

| Estado | Puede pasar a |
|---|---|
| `PendienteDePago` | `Pagada`, `Cancelada` |
| `Pagada` | `Enviada` (domicilio), `ListaParaRetirar` (retiro), `Cancelada` |
| `ListaParaRetirar` | `Entregada`, `Cancelada` |
| `Enviada` | `Entregada` |
| `Entregada`, `Cancelada` | — |

El stock se descuenta al pagar. Si se cancela una orden que ya estaba pagada, se repone: la orden cambia de estado y el servicio coordina la reposición con los productos.

## Envío

- `RetiroEnLocal` (Pocitos o Punta del Este): siempre gratis.
- `EnvioADomicilio`: $ 250, gratis desde $ 5.000.

Acá sí hay herencia, porque cada tipo **calcula** distinto (Polimorfismo).

## Fuera del dominio

- **Carrito:** vive en el navegador.
- **Pago:** `IPasarelaDePago` en `BusinessLogic`, con una implementación simulada. Mercado Pago sería otra implementación (DIP).
- **Persistencia y DTOs:** en sus propias capas.
