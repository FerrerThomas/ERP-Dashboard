# 📄 Documento de la Base de Datos – ERP Chico (Inventario + Ventas)

## 🎯 Objetivo
La base de datos permite gestionar **productos, compras, ventas y stock** en un pequeño sistema tipo ERP, pensado para un almacén o tienda chica.  

---

## 📦 Tablas principales

### 1. **Categoria**
Define los grupos en los que se organizan los productos.  
**Campos:**
- `idCategoria` *(PK, entero)* → Identificador único.  
- `nombre` *(varchar, obligatorio)* → Nombre de la categoría (ej. Bebidas, Snacks).  
- `descripcion` *(texto)* → Información adicional.  

---

### 2. **Proveedor**
Almacena los datos de los proveedores de productos.  
**Campos:**
- `idProveedor` *(PK, entero)*  
- `nombre` *(varchar, obligatorio)*  
- `telefono` *(varchar)*  
- `email` *(varchar)*  
- `direccion` *(texto)*  

---

### 3. **Producto**
Catálogo de productos disponibles en el inventario.  
**Campos:**
- `idProducto` *(PK, entero)*  
- `nombre` *(varchar, obligatorio)*  
- `descripcion` *(texto)*  
- `idCategoria` *(FK → Categoria.idCategoria)*  
- `precio_unitario` *(decimal, obligatorio)*  
- `stock_actual` *(entero, por defecto 0)*  
- `stock_minimo` *(entero, usado para alertas)*  
- `idProveedor` *(FK → Proveedor.idProveedor)*  
- `estado` *(booleano, default TRUE → activo/inactivo)*  

**Relaciones:**  
- Un producto pertenece a una **categoría**.  
- Puede estar asociado a un **proveedor**.  

---

### 4. **Empleado**
Usuarios que interactúan con el sistema (ej. cajeros, administradores).  
**Campos:**
- `idEmpleado` *(PK, entero)*  
- `nombre` *(varchar, obligatorio)*  
- `usuario` *(varchar, único, obligatorio)*  
- `contrasena` *(texto, obligatorio – se recomienda usar Supabase Auth en lugar de esta tabla para producción)*  
- `rol` *(varchar, default "cajero")*  

---

### 5. **Compra**
Registro de compras hechas a proveedores (entradas de stock).  
**Campos:**
- `idCompra` *(PK, entero)*  
- `fecha` *(timestamp, default NOW())*  
- `idProveedor` *(FK → Proveedor.idProveedor)*  
- `total` *(decimal)*  

---

### 6. **DetalleCompra**
Detalle de productos dentro de una compra.  
**Campos:**
- `idDetalleCompra` *(PK, entero)*  
- `idCompra` *(FK → Compra.idCompra)*  
- `idProducto` *(FK → Producto.idProducto)*  
- `cantidad` *(entero, obligatorio)*  
- `costo_unitario` *(decimal, obligatorio)*  
- `subtotal` *(decimal, calculado: cantidad × costo_unitario)*  

---

### 7. **Venta**
Registro de ventas realizadas (salida de stock).  
**Campos:**
- `idVenta` *(PK, entero)*  
- `fecha` *(timestamp, default NOW())*  
- `total` *(decimal, obligatorio)*  
- `forma_pago` *(varchar, obligatorio – ej. efectivo, tarjeta, transferencia)*  
- `estado` *(varchar, default "pagada")*  
- `idEmpleado` *(FK → Empleado.idEmpleado)*  

---

### 8. **DetalleVenta**
Detalle de productos en una venta.  
**Campos:**
- `idDetalleVenta` *(PK, entero)*  
- `idVenta` *(FK → Venta.idVenta)*  
- `idProducto` *(FK → Producto.idProducto)*  
- `cantidad` *(entero, obligatorio)*  
- `precio_unitario` *(decimal, obligatorio)*  
- `subtotal` *(decimal, calculado: cantidad × precio_unitario)*  

---

### 9. **MovimientoInventario** *(opcional, para auditoría)*
Historial de movimientos de stock (entradas, salidas, ajustes).  
**Campos:**
- `idMovimiento` *(PK, entero)*  
- `idProducto` *(FK → Producto.idProducto)*  
- `tipo` *(varchar – entrada, salida, ajuste)*  
- `cantidad` *(entero, obligatorio)*  
- `fecha` *(timestamp, default NOW())*  
- `referencia` *(varchar, opcional – ej: “Venta 24”, “Compra 15”)*  

---

## 📊 Relaciones clave

- **Producto ↔ Categoria** → 1 categoría puede tener muchos productos.  
- **Producto ↔ Proveedor** → un proveedor puede proveer muchos productos.  
- **Compra ↔ DetalleCompra ↔ Producto** → una compra puede incluir varios productos.  
- **Venta ↔ DetalleVenta ↔ Producto** → una venta puede incluir varios productos.  
- **Empleado ↔ Venta** → un empleado puede registrar muchas ventas.  
- **MovimientoInventario ↔ Producto** → cada movimiento afecta a un producto específico.  

---

## 🖥️ Cómo usar esta estructura en el frontend

- **Pantalla de productos:** listar, filtrar por categoría, mostrar stock actual.  
- **Pantalla de ventas:** crear una venta con varios productos, cantidades y forma de pago.  
- **Pantalla de compras:** registrar compras a proveedores y actualizar stock.  
- **Pantalla de reportes:**  
  - Stock bajo → `stock_actual < stock_minimo`  
  - Ventas por día/mes  
  - Productos más vendidos  
  - Flujo de caja (ventas por forma de pago)  
