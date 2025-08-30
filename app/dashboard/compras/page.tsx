"use client"

import { useState } from "react";
import { File, MoreHorizontal, PlusCircle, Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PurchaseRegistrarDialog } from "@/components/pages/purchase-registrar-dialog";

const purchasesData = [
  {
    idCompra: "COMPRA-001",
    fecha: new Date("2023-10-15T09:00:00Z"),
    proveedor: "Tech Solutions",
    total: 24500.00,
    estado: "recibido",
  },
  {
    idCompra: "COMPRA-002",
    fecha: new Date("2023-10-16T14:20:00Z"),
    proveedor: "Gaming Gear",
    total: 3300.00,
    estado: "recibido",
  },
  {
    idCompra: "COMPRA-003",
    fecha: new Date("2023-10-18T11:00:00Z"),
    proveedor: "Display Inc.",
    total: 3500.00,
    estado: "pendiente",
  },
  {
    idCompra: "COMPRA-004",
    fecha: new Date("2023-10-19T16:30:00Z"),
    proveedor: "Comfort Zone",
    total: 3009.00,
    estado: "recibido",
  },
];

export default function ComprasPage() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [isPurchaseDialogOpen, setIsPurchaseDialogOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Compras</h1>
              <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                      <File className="h-4 w-4 mr-2" />
                      Exportar
                  </Button>
                  <Button size="sm" onClick={() => setIsPurchaseDialogOpen(true)}>
                      <PlusCircle className="h-4 w-4 mr-2" />
                      Registrar Compra
                  </Button>
              </div>
          </div>
        <Card>
          <CardHeader>
            <CardTitle>Historial de Compras</CardTitle>
            <CardDescription>Consulta y gestiona el historial de compras a proveedores.</CardDescription>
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
                          <SelectValue placeholder="Proveedor" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="prov-a">Tech Solutions</SelectItem>
                          <SelectItem value="prov-b">Gaming Gear</SelectItem>
                          <SelectItem value="prov-c">Display Inc.</SelectItem>
                          <SelectItem value="prov-d">Comfort Zone</SelectItem>
                      </SelectContent>
                  </Select>
                  <Select>
                      <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Estado" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="recibido">Recibido</SelectItem>
                          <SelectItem value="pendiente">Pendiente</SelectItem>
                          <SelectItem value="cancelado">Cancelado</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Compra</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Proveedor</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>
                    <span className="sr-only">Acciones</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchasesData.map((purchase) => (
                  <TableRow key={purchase.idCompra}>
                    <TableCell className="font-mono text-xs">{purchase.idCompra}</TableCell>
                    <TableCell>{format(purchase.fecha, "dd/MM/yyyy")}</TableCell>
                    <TableCell>{purchase.proveedor}</TableCell>
                    <TableCell>
                      <Badge variant={purchase.estado === 'recibido' ? 'default' : purchase.estado === 'cancelado' ? 'destructive' : 'secondary'}>
                        {purchase.estado.charAt(0).toUpperCase() + purchase.estado.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold">${purchase.total.toFixed(2)}</TableCell>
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
                          <DropdownMenuItem>Marcar como Recibido</DropdownMenuItem>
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
                  Mostrando <strong>1-4</strong> de <strong>{purchasesData.length}</strong> compras
              </div>
          </CardFooter>
        </Card>
      </div>
      <PurchaseRegistrarDialog isOpen={isPurchaseDialogOpen} onOpenChange={setIsPurchaseDialogOpen} />
    </>
  );
}