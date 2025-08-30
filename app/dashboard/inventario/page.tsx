import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, File, PlusCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const productsData = [
  {
    idProducto: "PROD-001",
    nombre: "Laptop Pro 15",
    idCategoria: "cat-01",
    categoria: "Electrónica",
    idProveedor: "prov-a",
    proveedor: "Tech Solutions",
    precio_unitario: 1200.00,
    stock_actual: 25,
    stock_minimo: 10,
    estado: true,
  },
  {
    idProducto: "PROD-002",
    nombre: "Mouse Inalámbrico Ergo",
    idCategoria: "cat-02",
    categoria: "Accesorios",
    idProveedor: "prov-a",
    proveedor: "Tech Solutions",
    precio_unitario: 45.50,
    stock_actual: 8,
    stock_minimo: 15,
    estado: true,
  },
  {
    idProducto: "PROD-003",
    nombre: "Teclado Mecánico RGB",
    idCategoria: "cat-02",
    categoria: "Accesorios",
    idProveedor: "prov-b",
    proveedor: "Gaming Gear",
    precio_unitario: 110.00,
    stock_actual: 40,
    stock_minimo: 20,
    estado: true,
  },
  {
    idProducto: "PROD-004",
    nombre: "Monitor Curvo 27'",
    idCategoria: "cat-01",
    categoria: "Electrónica",
    idProveedor: "prov-c",
    proveedor: "Display Inc.",
    precio_unitario: 350.00,
    stock_actual: 0,
    stock_minimo: 5,
    estado: false,
  },
  {
    idProducto: "PROD-005",
    nombre: "Silla de Oficina Ergonómica",
    idCategoria: "cat-03",
    categoria: "Mobiliario",
    idProveedor: "prov-d",
    proveedor: "Comfort Zone",
    precio_unitario: 250.75,
    stock_actual: 12,
    stock_minimo: 10,
    estado: true,
  },
];

export default function InventarioPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Productos</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            <File className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button size="sm">
            <PlusCircle className="h-4 w-4 mr-2" />
            Añadir Producto
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Inventario de Productos</CardTitle>
          <CardDescription>Busca, filtra y gestiona todos los productos de tu inventario.</CardDescription>
          <div className="pt-4 flex items-center gap-4">
            <div className="relative w-full max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Buscar por nombre o SKU..." className="pl-8" />
            </div>
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="cat-01">Electrónica</SelectItem>
                    <SelectItem value="cat-02">Accesorios</SelectItem>
                    <SelectItem value="cat-03">Mobiliario</SelectItem>
                </SelectContent>
            </Select>
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Proveedor" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="prov-a">Tech Solutions</SelectItem>
                    <SelectItem value="prov-b">Gaming Gear</SelectItem>
                    <SelectItem value="prov-c">Display Inc.</SelectItem>
                    <SelectItem value="prov-d">Comfort Zone</SelectItem>
                </SelectContent>
            </Select>
            <div className="flex items-center space-x-2">
                <Checkbox id="low-stock" />
                <Label htmlFor="low-stock">Solo bajo stock</Label>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead className="text-right">Precio</TableHead>
                <TableHead>
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productsData.map((product) => (
                <TableRow key={product.idProducto}>
                  <TableCell className="font-medium">{product.nombre}</TableCell>
                  <TableCell>{product.categoria}</TableCell>
                  <TableCell>{product.proveedor}</TableCell>
                  <TableCell>
                    <Badge variant={product.stock_actual === 0 ? "destructive" : product.stock_actual < product.stock_minimo ? "outline" : "default"}>
                      {product.stock_actual === 0 ? "Agotado" : product.stock_actual < product.stock_minimo ? "Bajo Stock" : "En Stock"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{product.stock_actual}</TableCell>
                  <TableCell className="text-right">${product.precio_unitario.toFixed(2)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Ajustar Stock</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Eliminar</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
            <div className="text-xs text-muted-foreground">
                Mostrando <strong>1-5</strong> de <strong>{productsData.length}</strong> productos
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}