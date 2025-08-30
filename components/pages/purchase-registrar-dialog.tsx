"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, X, Plus, Minus, ShoppingCart } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

// Mock data
const providers = [
    { idProveedor: "prov-a", nombre: "Tech Solutions" },
    { idProveedor: "prov-b", nombre: "Gaming Gear" },
    { idProveedor: "prov-c", nombre: "Display Inc." },
    { idProveedor: "prov-d", nombre: "Comfort Zone" },
];

const allProducts = [
  { idProducto: "PROD-001", idProveedor: "prov-a", nombre: "Laptop Pro 15", precio_unitario: 1200.00, stock_actual: 25 },
  { idProducto: "PROD-002", idProveedor: "prov-a", nombre: "Mouse Inalámbrico Ergo", precio_unitario: 45.50, stock_actual: 8 },
  { idProducto: "PROD-003", idProveedor: "prov-b", nombre: "Teclado Mecánico RGB", precio_unitario: 110.00, stock_actual: 40 },
  { idProducto: "PROD-005", idProveedor: "prov-d", nombre: "Silla de Oficina Ergonómica", precio_unitario: 250.75, stock_actual: 12 },
  { idProducto: "PROD-006", idProveedor: "prov-c", nombre: "Monitor 4K 27'", precio_unitario: 400.00, stock_actual: 15 },
  { idProducto: "PROD-007", idProveedor: "prov-a", nombre: "Hub USB-C", precio_unitario: 35.00, stock_actual: 50 },
];

interface PurchaseCartItem {
  idProducto: string;
  nombre: string;
  quantity: number;
  costo_unitario: number;
}

interface PurchaseRegistrarDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function PurchaseRegistrarDialog({ isOpen, onOpenChange }: PurchaseRegistrarDialogProps) {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [availableProducts, setAvailableProducts] = useState<typeof allProducts>([]);
  const [cart, setCart] = useState<PurchaseCartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (selectedProvider) {
      const filtered = allProducts.filter(p => p.idProveedor === selectedProvider);
      setAvailableProducts(filtered);
    } else {
      setAvailableProducts([]);
    }
    setCart([]);
  }, [selectedProvider]);

  useEffect(() => {
    const newTotal = cart.reduce((acc, item) => acc + item.costo_unitario * item.quantity, 0);
    setTotal(newTotal);
  }, [cart]);

  const addToCart = (product: typeof allProducts[0]) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.idProducto === product.idProducto);
      if (existingItem) {
        return prevCart.map(item => 
            item.idProducto === product.idProducto ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { idProducto: product.idProducto, nombre: product.nombre, quantity: 1, costo_unitario: 0 }];
      }
    });
  };

  const updateCartItem = (productId: string, newQuantity?: number, newCost?: number) => {
    setCart(prevCart => {
        if (newQuantity === 0) {
            return prevCart.filter(item => item.idProducto !== productId);
        }
        return prevCart.map(item => {
            if (item.idProducto === productId) {
                const updatedItem = { ...item };
                if (newQuantity !== undefined) updatedItem.quantity = newQuantity;
                if (newCost !== undefined) updatedItem.costo_unitario = newCost;
                return updatedItem;
            }
            return item;
        });
    });
  };

  const filteredProducts = availableProducts.filter(p => p.nombre.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>Registrar Nueva Compra</DialogTitle>
          <DialogDescription>Selecciona un proveedor, añade productos y define el costo.</DialogDescription>
        </DialogHeader>
        
        <div className="py-4 flex flex-col gap-4">
            <div>
                <Label htmlFor="provider-select" className="mb-2 block">Proveedor</Label>
                <Select onValueChange={setSelectedProvider} defaultValue={selectedProvider || undefined}>
                    <SelectTrigger id="provider-select">
                        <SelectValue placeholder="Selecciona un proveedor..." />
                    </SelectTrigger>
                    <SelectContent>
                        {providers.map(p => (
                            <SelectItem key={p.idProveedor} value={p.idProveedor}>{p.nombre}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 ${!selectedProvider ? 'opacity-50 pointer-events-none' : ''}`}>
                {/* Left Column: Product Selection */}
                <div className="flex flex-col gap-4">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Buscar producto..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                    <div className="border rounded-lg h-[400px] overflow-y-auto">
                        {filteredProducts.map(product => (
                            <div key={product.idProducto} className="flex items-center justify-between p-3 border-b">
                                <p className="font-medium">{product.nombre}</p>
                                <Button size="sm" variant="outline" onClick={() => addToCart(product)}>Añadir</Button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Cart Summary */}
                <div className="flex flex-col justify-between border rounded-lg p-4">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Orden de Compra</h3>
                        <div className="flex flex-col gap-4 h-[350px] overflow-y-auto pr-2">
                            {cart.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                    <ShoppingCart className="h-12 w-12 mb-4" />
                                    <p>La orden está vacía</p>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.idProducto} className="flex flex-col gap-2 p-2 border rounded-md">
                                        <div className="flex justify-between items-center">
                                            <p className="font-medium text-sm">{item.nombre}</p>
                                            <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500" onClick={() => updateCartItem(item.idProducto, 0)}><X className="h-4 w-4" /></Button>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1">
                                                <Label htmlFor={`cost-${item.idProducto}`} className="text-xs">Costo Unit.</Label>
                                                <Input 
                                                    id={`cost-${item.idProducto}`} 
                                                    type="number" 
                                                    value={item.costo_unitario}
                                                    onChange={(e) => updateCartItem(item.idProducto, undefined, parseFloat(e.target.value) || 0)}
                                                    className="h-8"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <Label htmlFor={`qty-${item.idProducto}`} className="text-xs">Cantidad</Label>
                                                <Input 
                                                    id={`qty-${item.idProducto}`} 
                                                    type="number" 
                                                    value={item.quantity}
                                                    onChange={(e) => updateCartItem(item.idProducto, parseInt(e.target.value) || 0)}
                                                    className="h-8"
                                                />
                                            </div>
                                            <div className="text-right flex-1">
                                                <p className="text-xs text-muted-foreground">Subtotal</p>
                                                <p className="font-semibold">${(item.costo_unitario * item.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between items-center text-2xl font-bold">
                            <p>Total:</p>
                            <p>${total.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button disabled={cart.length === 0}>Finalizar Compra</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}