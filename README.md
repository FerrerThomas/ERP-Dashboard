# 📊 ERP Dashboard

Es un sistema de gestión pensado para un comercio chico (almacén, kiosco, tienda). Desde un solo panel ves la caja del día, el stock de los productos, las ventas y las compras a proveedores, y podés registrar ventas nuevas con un carrito.

👉 **Probalo acá:** https://erp-dashboard-ft.vercel.app

> 💡 Por ahora es el frontend: todos los datos son de ejemplo y están en el código, así que se puede recorrer entero pero los cambios no se guardan. El diseño de la base de datos que va a usar está en [`EsquemaBaseDeDatos.md`](EsquemaBaseDeDatos.md).

## Capturas

| Caja del día | Productos |
|---|---|
| ![Dashboard](docs/capturas/dashboard.png) | ![Productos](docs/capturas/productos.png) |
| **Ventas** | **Registrar una venta** |
| ![Ventas](docs/capturas/ventas.png) | ![Nueva venta](docs/capturas/nueva-venta.png) |

| Compras |
|---|
| ![Compras](docs/capturas/compras.png) |

## ¿Qué tiene?

- **Caja de hoy**: total del día y cuánto entró por cada forma de pago (efectivo, tarjeta, Mercado Pago, Cuenta DNI, transferencia), más la lista de ventas del día.
- **Inventario**: productos con buscador, filtros por categoría y proveedor, y aviso de bajo stock o agotado. También categorías, proveedores y movimientos de stock.
- **Ventas**: historial con filtros por fecha, forma de pago y estado (pagada, pendiente, anulada), y un carrito para registrar ventas nuevas.
- **Compras**: historial de compras a proveedores y registro de compras nuevas.
- **Modo claro y oscuro**.

Todavía están vacías las secciones de Reportes, Tareas y Configuración.

## ¿Con qué está hecho?

- **Next.js + React**, con **Tailwind** y componentes de **shadcn/ui**
- Deploy en **Vercel**

## Correrlo en tu compu

```bash
npm install
npm run dev
```

Y abrís http://localhost:3000.
