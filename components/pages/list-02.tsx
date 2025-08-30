import { cn } from "@/lib/utils"
import {
  ArrowUpRight,
  ArrowDownLeft,
  Wallet,
  ShoppingCart,
  CreditCard,
  type LucideIcon,
  ArrowRight,
} from "lucide-react"
import { format } from "date-fns"

interface Sale {
  id: string
  total: number
  timestamp: Date
}

interface List02Props {
  sales?: Sale[]
  className?: string
}

const TODAY_SALES: Sale[] = [
  {
    id: "VENTA-001",
    total: 155.50,
    timestamp: new Date("2023-10-26T10:30:00Z"),
  },
  {
    id: "VENTA-002",
    total: 80.00,
    timestamp: new Date("2023-10-26T11:15:00Z"),
  },
  {
    id: "VENTA-003",
    total: 45.00,
    timestamp: new Date("2023-10-26T12:40:00Z"),
  },
  {
    id: "VENTA-004",
    total: 250.75,
    timestamp: new Date("2023-10-26T14:05:00Z"),
  },
  {
    id: "VENTA-005",
    total: 1200.00,
    timestamp: new Date("2023-10-26T15:30:00Z"),
  },
];

export default function List02({ sales = TODAY_SALES, className }: List02Props) {
  return (
    <div
      className={cn(
        "w-full max-w-xxl mx-auto",
        "bg-white dark:bg-zinc-900/70",
        "border border-zinc-100 dark:border-zinc-800",
        "rounded-xl shadow-sm backdrop-blur-xl",
        className,
      )}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Ventas de Hoy
            <span className="text-xs font-normal text-zinc-600 dark:text-zinc-400 ml-1">({sales.length} ventas)</span>
          </h2>
          <span className="text-xs text-zinc-600 dark:text-zinc-400">Hoy</span>
        </div>

        <div className="space-y-1">
          {sales.length === 0 ? (
            <div className="text-center text-muted-foreground py-4">
              No hay ventas registradas para hoy.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-xs">
                <thead>
                  <tr className="text-left text-zinc-600 dark:text-zinc-400">
                    <th className="py-2">Nº Venta</th>
                    <th className="py-2">Fecha y Hora</th>
                    <th className="py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {sales.map((sale) => (
                    <tr key={sale.id} className="border-t border-zinc-100 dark:border-zinc-800">
                      <td className="py-2 font-medium">{sale.id}</td>
                      <td className="py-2">{format(sale.timestamp, "HH:mm")}</td>
                      <td className="py-2 text-right font-semibold">${sale.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="p-2 border-t border-zinc-100 dark:border-zinc-800">
        <button
          type="button"
          className={cn(
            "w-full flex items-center justify-center gap-2",
            "py-2 px-3 rounded-lg",
            "text-xs font-medium",
            "bg-gradient-to-r from-zinc-900 to-zinc-800",
            "dark:from-zinc-50 dark:to-zinc-200",
            "text-zinc-50 dark:text-zinc-900",
            "hover:from-zinc-800 hover:to-zinc-700",
            "dark:hover:from-zinc-200 dark:hover:to-zinc-300",
            "shadow-sm hover:shadow",
            "transform transition-all duration-200",
            "hover:-translate-y-0.5",
            "active:translate-y-0",
            "focus:outline-none focus:ring-2",
            "focus:ring-zinc-500 dark:focus:ring-zinc-400",
            "focus:ring-offset-2 dark:focus:ring-offset-zinc-900",
          )}
        >
          <span>Ver Todas las Ventas</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}