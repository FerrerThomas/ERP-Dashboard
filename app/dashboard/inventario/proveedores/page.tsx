"use client"

import { useState } from "react";
import {
  MoreHorizontal,
  PlusCircle,
  Search,
  ArrowUp,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea";

const providersData = [
  {
    idProveedor: "prov-a",
    nombre: "Tech Solutions",
    telefono: "123-456-7890",
    email: "contact@techsolutions.com",
    direccion: "123 Tech Road, Silicon Valley",
    productCount: 2,
  },
  {
    idProveedor: "prov-b",
    nombre: "Gaming Gear",
    telefono: "987-654-3210",
    email: "sales@gaminggear.com",
    direccion: "456 Game Ave, Gamers City",
    productCount: 1,
  },
  {
    idProveedor: "prov-c",
    nombre: "Display Inc.",
    telefono: "555-555-5555",
    email: "info@displayinc.com",
    direccion: "789 Screen St, Pixel Town",
    productCount: 1,
  },
  {
    idProveedor: "prov-d",
    nombre: "Comfort Zone",
    telefono: "111-222-3333",
    email: "support@comfortzone.com",
    direccion: "101 Relax Blvd, Cozy Corner",
    productCount: 1,
  },
    {
    idProveedor: "prov-e",
    nombre: "Fresh Foods",
    telefono: "444-888-9999",
    email: "orders@freshfoods.net",
    direccion: "222 Farm Lane, Groveton",
    productCount: 0,
  },
];

export default function ProveedoresPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedProvider, setSelectedProvider] = useState<any>(null);

  const handleOpenDialog = (mode: "create" | "edit", provider?: any) => {
    setDialogMode(mode);
    setSelectedProvider(provider || null);
    setIsDialogOpen(true);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Proveedores</h1>
              <Button size="sm" onClick={() => handleOpenDialog("create")}>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Agregar Proveedor
              </Button>
          </div>
        <Card>
          <CardHeader>
            <CardTitle>Lista de Proveedores</CardTitle>
            <CardDescription>Gestiona los proveedores de tus productos.</CardDescription>
            <div className="pt-4 flex items-center justify-between">
              <div className="relative w-full max-w-sm">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Buscar por nombre o email..." className="pl-8" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                      <Button variant="ghost" size="sm">
                          Nombre
                          <ArrowUp className="h-4 w-4 ml-2" />
                      </Button>
                  </TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Dirección</TableHead>
                  <TableHead className="text-right">Productos</TableHead>
                  <TableHead>
                    <span className="sr-only">Acciones</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {providersData.map((provider) => (
                  <TableRow key={provider.idProveedor}>
                    <TableCell className="font-medium">{provider.nombre}</TableCell>
                    <TableCell>
                        <div className="flex flex-col">
                            <span className="text-sm">{provider.telefono}</span>
                            <span className="text-xs text-muted-foreground">{provider.email}</span>
                        </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{provider.direccion}</TableCell>
                    <TableCell className="text-right">{provider.productCount} productos</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleOpenDialog("edit", provider)}>
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            disabled={provider.productCount > 0}
                            className={provider.productCount > 0 ? "" : "text-red-600"}
                          >
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{dialogMode === 'create' ? 'Agregar Nuevo Proveedor' : 'Editar Proveedor'}</DialogTitle>
          <DialogDescription>
            {dialogMode === 'create' ? 'Añade un nuevo proveedor a tu lista.' : `Editando a: ${selectedProvider?.nombre}`}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Nombre</Label>
            <Input id="name" defaultValue={selectedProvider?.nombre || ''} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">Teléfono</Label>
            <Input id="phone" defaultValue={selectedProvider?.telefono || ''} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">Email</Label>
            <Input id="email" type="email" defaultValue={selectedProvider?.email || ''} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="address" className="text-right">Dirección</Label>
            <Textarea id="address" defaultValue={selectedProvider?.direccion || ''} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancelar</Button>
          <Button type="submit">Guardar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
