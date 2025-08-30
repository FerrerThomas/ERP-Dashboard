"use client"

import { useState } from "react";
import { File, ListFilter, MoreHorizontal, PlusCircle, Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SaleRegistrarDialog } from "@/components/pages/sale-registrar-dialog";

const salesData = [
  {
    idVenta: "VENTA-001",
    fecha: new Date("2023-10-20T10:30:00Z"),
    total: 155.50,
    forma_pago: "tarjeta",
    estado: "pagada",
    empleado: "Juan Pérez",
  },
  {
    idVenta: "VENTA-002",
    fecha: new Date("2023-10-20T11:15:00Z"),
    total: 80.00,
    forma_pago: "efectivo",
    estado: "pagada",
    empleado: "Maria García",
  },
  {
    idVenta: "VENTA-003",
    fecha: new Date("2023-10-19T18:00:00Z"),
    total: 45.00,
    forma_pago: "transferencia",
    estado: "pendiente",
    empleado: "Juan Pérez",
  },
  {
    idVenta: "VENTA-004",
    fecha: new Date("2023-10-18T09:45:00Z"),
    total: 250.75,
    forma_pago: "tarjeta",
    estado: "anulada",
    empleado: "Maria García",
  },
  {
    idVenta: "VENTA-005",
    fecha: new Date("2023-10-18T15:20:00Z"),
    total: 1200.00,
    forma_pago: "tarjeta",
    estado: "pagada",
    empleado: "Juan Pérez",
  },
];

export default function VentasPage() {
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [isSaleDialogOpen, setIsSaleDialogOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Ventas</h1>
              <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                      <File className="h-4 w-4 mr-2" />
                      Exportar
                  </Button>
                  <Button size="sm" onClick={() => setIsSaleDialogOpen(true)}>
                      <PlusCircle className="h-4 w-4 mr-2" />
                      Registrar Venta
                  </Button>
              </div>
          </div>
        <Card>
          <CardHeader>
            <CardTitle>Historial de Ventas</CardTitle>
            <CardDescription>Consulta y gestiona el historial de ventas.</CardDescription>
            <div className="pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                  <Popover>
                      <PopoverTrigger asChild>
                      <Button
                          variant={"outline"}
                          className="w-[240px] justify-start text-left font-normal"
                      >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : <span>Filtrar por fecha</span>}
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
                          <SelectValue placeholder="Forma de pago" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="efectivo">Efectivo</SelectItem>
                          <SelectItem value="tarjeta">Tarjeta</SelectItem>
                          <SelectItem value="transferencia">Transferencia</SelectItem>
                      </SelectContent>
                  </Select>
                  <Select>
                      <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Estado" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="pagada">Pagada</SelectItem>
                          <SelectItem value="pendiente">Pendiente</SelectItem>
                          <SelectItem value="anulada">Anulada</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Venta</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Empleado</TableHead>
                  <TableHead>Forma de Pago</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>
                    <span className="sr-only">Acciones</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesData.map((sale) => (
                  <TableRow key={sale.idVenta}>
                    <TableCell className="font-mono text-xs">{sale.idVenta}</TableCell>
                    <TableCell>{format(sale.fecha, "dd/MM/yyyy HH:mm")}</TableCell>
                    <TableCell>{sale.empleado}</TableCell>
                    <TableCell className="capitalize">{sale.forma_pago}</TableCell>
                    <TableCell>
                      <Badge variant={sale.estado === 'pagada' ? 'default' : sale.estado === 'anulada' ? 'destructive' : 'secondary'}>
                        {sale.estado.charAt(0).toUpperCase() + sale.estado.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold">${sale.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem>Ver Detalle</DropdownMenuItem>
                          <DropdownMenuItem>Anular Venta</DropdownMenuItem>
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
                  Mostrando <strong>1-5</strong> de <strong>{salesData.length}</strong> ventas
              </div>
          </CardFooter>
        </Card>
      </div>
      <SaleRegistrarDialog isOpen={isSaleDialogOpen} onOpenChange={setIsSaleDialogOpen} />
    </>
  );
}
