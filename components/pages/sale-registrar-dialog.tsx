"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, X, Plus, Minus, ShoppingCart } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock data for available products
const availableProducts = [
  { idProducto: "PROD-001", nombre: "Laptop Pro 15", precio_unitario: 1200.00, stock_actual: 25 },
  { idProducto: "PROD-002", nombre: "Mouse Inalámbrico Ergo", precio_unitario: 45.50, stock_actual: 8 },
  { idProducto: "PROD-003", nombre: "Teclado Mecánico RGB", precio_unitario: 110.00, stock_actual: 40 },
  { idProducto: "PROD-005", nombre: "Silla de Oficina Ergonómica", precio_unitario: 250.75, stock_actual: 12 },
  { idProducto: "PROD-006", nombre: "Monitor 4K 27'", precio_unitario: 400.00, stock_actual: 15 },
  { idProducto: "PROD-007", nombre: "Hub USB-C", precio_unitario: 35.00, stock_actual: 50 },
];

interface CartItem {
  idProducto: string;
  nombre: string;
  precio_unitario: number;
  quantity: number;
  stock_actual: number;
}

interface SaleRegistrarDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function SaleRegistrarDialog({ isOpen, onOpenChange }: SaleRegistrarDialogProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const newTotal = cart.reduce((acc, item) => acc + item.precio_unitario * item.quantity, 0);
    setTotal(newTotal);
  }, [cart]);

  const addToCart = (product: typeof availableProducts[0]) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.idProducto === product.idProducto);
      if (existingItem) {
        if (existingItem.quantity < product.stock_actual) {
            return prevCart.map(item => 
                item.idProducto === product.idProducto ? { ...item, quantity: item.quantity + 1 } : item
            );
        }
        return prevCart; // Do not add more than available stock
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    setCart(prevCart => {
        const itemToUpdate = prevCart.find(item => item.idProducto === productId);
        if (!itemToUpdate) return prevCart;

        if (newQuantity > 0 && newQuantity <= itemToUpdate.stock_actual) {
            return prevCart.map(item => item.idProducto === productId ? { ...item, quantity: newQuantity } : item);
        } else if (newQuantity === 0) {
            return prevCart.filter(item => item.idProducto !== productId);
        }
        return prevCart; // Do not update if new quantity is invalid
    });
  };

  const filteredProducts = availableProducts.filter(p => p.nombre.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Registrar Nueva Venta</DialogTitle>
          <DialogDescription>Busca productos y añádelos al carrito para completar la venta.</DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
            {/* Left Column: Product Selection */}
            <div className="flex flex-col gap-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar producto..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <div className="border rounded-lg h-[450px] overflow-y-auto">
                    {filteredProducts.map(product => (
                        <div key={product.idProducto} className="flex items-center justify-between p-3 border-b">
                            <div>
                                <p className="font-medium">{product.nombre}</p>
                                <p className="text-sm text-muted-foreground">Stock: {product.stock_actual} | ${product.precio_unitario.toFixed(2)}</p>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => addToCart(product)}>Añadir</Button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: Cart Summary */}
            <div className="flex flex-col justify-between border rounded-lg p-4">
                <div>
                    <h3 className="text-lg font-semibold mb-4">Carrito de Compras</h3>
                    <div className="flex flex-col gap-3 h-[320px] overflow-y-auto pr-2">
                        {cart.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                <ShoppingCart className="h-12 w-12 mb-4" />
                                <p>El carrito está vacío</p>
                            </div>
                        ) : (
                            cart.map(item => (
                                <div key={item.idProducto} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-sm">{item.nombre}</p>
                                        <p className="text-xs text-muted-foreground">${item.precio_unitario.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.idProducto, item.quantity - 1)}><Minus className="h-3 w-3" /></Button>
                                        <span>{item.quantity}</span>
                                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.idProducto, item.quantity + 1)}><Plus className="h-3 w-3" /></Button>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500" onClick={() => updateQuantity(item.idProducto, 0)}><X className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                    <div className="mb-4">
                        <Select defaultValue="tarjeta">
                            <SelectTrigger>
                                <SelectValue placeholder="Forma de pago" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="efectivo">Efectivo</SelectItem>
                                <SelectItem value="tarjeta">Tarjeta</SelectItem>
                                <SelectItem value="transferencia">Transferencia</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex justify-between items-center text-2xl font-bold">
                        <p>Total:</p>
                        <p>${total.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </div>

        <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button disabled={cart.length === 0}>Finalizar Venta</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
