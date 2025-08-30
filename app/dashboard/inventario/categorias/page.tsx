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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea";

const categoriesData = [
  {
    idCategoria: "cat-01",
    nombre: "Electrónica",
    descripcion: "Dispositivos y gadgets tecnológicos.",
    productCount: 2,
  },
  {
    idCategoria: "cat-02",
    nombre: "Accesorios",
    descripcion: "Complementos para productos principales.",
    productCount: 2,
  },
  {
    idCategoria: "cat-03",
    nombre: "Mobiliario",
    descripcion: "Muebles para oficina y hogar.",
    productCount: 1,
  },
  {
    idCategoria: "cat-04",
    nombre: "Bebidas",
    descripcion: "Refrescos, jugos y aguas.",
    productCount: 0,
  },
  {
    idCategoria: "cat-05",
    nombre: "Snacks",
    descripcion: "Aperitivos y comida rápida.",
    productCount: 0,
  },
];

export default function CategoriasPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedCategory, setSelectedCategory] = useState<any>(null);

  const handleOpenDialog = (mode: "create" | "edit", category?: any) => {
    setDialogMode(mode);
    setSelectedCategory(category || null);
    setIsDialogOpen(true);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Categorías</h1>
              <Button size="sm" onClick={() => handleOpenDialog("create")}>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Crear Nueva Categoría
              </Button>
          </div>
        <Card>
          <CardHeader>
            <CardTitle>Lista de Categorías</CardTitle>
            <CardDescription>Organiza y gestiona las categorías de tus productos.</CardDescription>
            <div className="pt-4 flex items-center justify-between">
              <div className="relative w-full max-w-sm">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Buscar por nombre..." className="pl-8" />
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
                  <TableHead>Descripción</TableHead>
                  <TableHead className="text-right">
                      <Button variant="ghost" size="sm">
                          Productos
                      </Button>
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Acciones</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categoriesData.map((category) => (
                  <TableRow key={category.idCategoria}>
                    <TableCell className="font-medium">{category.nombre}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{category.descripcion}</TableCell>
                    <TableCell className="text-right">{category.productCount} productos</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleOpenDialog("edit", category)}>
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            disabled={category.productCount > 0}
                            className={category.productCount > 0 ? "" : "text-red-600"}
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
          <DialogTitle>{dialogMode === 'create' ? 'Crear Nueva Categoría' : 'Editar Categoría'}</DialogTitle>
          <DialogDescription>
            {dialogMode === 'create' ? 'Añade una nueva categoría a tu inventario.' : `Editando la categoría: ${selectedCategory?.nombre}`}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nombre
            </Label>
            <Input id="name" defaultValue={selectedCategory?.nombre || ''} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Descripción
            </Label>
            <Textarea id="description" defaultValue={selectedCategory?.descripcion || ''} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancelar</Button>
          <Button type="submit">Guardar Cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
