"use client"

import { useState } from "react";
import { File, ListFilter, Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";

const movementsData = [
    {
        idMovimiento: "MOV-001",
        idProducto: "PROD-001",
        productoNombre: "Laptop Pro 15",
        tipo: "alta",
        cantidad: 20,
        fecha: new Date("2023-10-01T10:00:00Z"),
        referencia: "Compra #101",
    },
    {
        idMovimiento: "MOV-002",
        idProducto: "PROD-002",
        productoNombre: "Mouse Inalámbrico Ergo",
        tipo: "alta",
        cantidad: 50,
        fecha: new Date("2023-10-02T11:30:00Z"),
        referencia: "Compra #102",
    },
    {
        idMovimiento: "MOV-003",
        idProducto: "PROD-001",
        productoNombre: "Laptop Pro 15",
        tipo: "baja",
        cantidad: 5,
        fecha: new Date("2023-10-03T14:15:00Z"),
        referencia: "Venta #201",
    },
    {
        idMovimiento: "MOV-004",
        idProducto: "PROD-003",
        productoNombre: "Teclado Mecánico RGB",
        tipo: "alta",
        cantidad: 30,
        fecha: new Date("2023-10-04T09:00:00Z"),
        referencia: "Compra #103",
    },
    {
        idMovimiento: "MOV-005",
        idProducto: "PROD-002",
        productoNombre: "Mouse Inalámbrico Ergo",
        tipo: "ajuste",
        cantidad: -2,
        fecha: new Date("2023-10-05T18:00:00Z"),
        referencia: "Corrección de stock",
    },
    {
        idMovimiento: "MOV-006",
        idProducto: "PROD-001",
        productoNombre: "Laptop Pro 15",
        tipo: "baja",
        cantidad: 2,
        fecha: new Date("2023-10-06T16:45:00Z"),
        referencia: "Venta #202",
    },
];

export default function ReportesInventarioPage() {
  const [date, setDate] = useState<Date | undefined>(undefined)

  return (
    <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Movimientos de Inventario</h1>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Movimientos de Inventario</CardTitle>
          <CardDescription>Consulta el historial de entradas, salidas y ajustes de stock.</CardDescription>
          <div className="pt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className="w-[240px] justify-start text-left font-normal"
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Selecciona una fecha</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                        />
                    </PopoverContent>
                </Popover>
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Producto" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="prod-001">Laptop Pro 15</SelectItem>
                        <SelectItem value="prod-002">Mouse Inalámbrico</SelectItem>
                        <SelectItem value="prod-003">Teclado Mecánico</SelectItem>
                    </SelectContent>
                </Select>
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Tipo de movimiento" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="alta">Alta</SelectItem>
                        <SelectItem value="baja">Baja</SelectItem>
                        <SelectItem value="ajuste">Ajuste</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button size="sm" variant="outline">
                <File className="h-4 w-4 mr-2" />
                Exportar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Referencia</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movementsData.map((mov) => (
                <TableRow key={mov.idMovimiento}>
                  <TableCell className="font-medium">{format(mov.fecha, "dd/MM/yyyy HH:mm")}</TableCell>
                  <TableCell>{mov.productoNombre}</TableCell>
                  <TableCell>
                    <Badge variant={mov.tipo === 'baja' ? "destructive" : mov.tipo === 'ajuste' ? "secondary" : "default"}>
                        {mov.tipo.charAt(0).toUpperCase() + mov.tipo.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{mov.referencia}</TableCell>
                  <TableCell className={`text-right font-semibold ${mov.cantidad > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {mov.cantidad > 0 ? `+${mov.cantidad}` : mov.cantidad}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
