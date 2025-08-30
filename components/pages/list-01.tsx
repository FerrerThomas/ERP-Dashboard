import { cn } from "@/lib/utils"
import { Wallet, CreditCard, Banknote, Landmark, Repeat } from "lucide-react"

interface PaymentMethodBalance {
  id: string
  name: string
  balance: string
  icon: any;
}

interface List01Props {
  totalBalance?: string
  paymentMethods?: PaymentMethodBalance[]
  className?: string
}

const PAYMENT_METHODS: PaymentMethodBalance[] = [
  {
    id: "1",
    name: "Efectivo",
    balance: "$1,500.00",
    icon: Banknote,
  },
  {
    id: "2",
    name: "Tarjeta",
    balance: "$5,200.00",
    icon: CreditCard,
  },
  {
    id: "3",
    name: "Mercado Pago",
    balance: "$2,100.00",
    icon: Wallet,
  },
  {
    id: "4",
    name: "Cuenta DNI",
    balance: "$800.00",
    icon: Landmark,
  },
  {
    id: "5",
    name: "Transferencia",
    balance: "$3,500.00",
    icon: Repeat,
  },
]

export default function List01({ totalBalance = "$13,100.00", paymentMethods = PAYMENT_METHODS, className }: List01Props) {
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
      {/* Total Balance Section */}
      <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
        <p className="text-xs text-zinc-600 dark:text-zinc-400">Total en Caja Hoy</p>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{totalBalance}</h1>
      </div>

      {/* Payment Methods List */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">Por Forma de Pago</h2>
        </div>

        <div className="space-y-1">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={cn(
                "group flex items-center justify-between",
                "p-2 rounded-lg",
                "hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                "transition-all duration-200",
              )}
            >
              <div className="flex items-center gap-2">
                <div
                  className={cn("p-1.5 rounded-lg", 
                    method.name === "Efectivo" && "bg-green-100 dark:bg-green-900/30",
                    method.name === "Tarjeta" && "bg-blue-100 dark:bg-blue-900/30",
                    method.name === "Mercado Pago" && "bg-orange-100 dark:bg-orange-900/30",
                    method.name === "Cuenta DNI" && "bg-purple-100 dark:bg-purple-900/30",
                    method.name === "Transferencia" && "bg-yellow-100 dark:bg-yellow-900/30",
                  )}
                >
                  <method.icon className="w-3.5 h-3.5" 
                    className={cn(
                      method.name === "Efectivo" && "text-green-600 dark:text-green-400",
                      method.name === "Tarjeta" && "text-blue-600 dark:text-blue-400",
                      method.name === "Mercado Pago" && "text-orange-600 dark:text-orange-400",
                      method.name === "Cuenta DNI" && "text-purple-600 dark:text-purple-400",
                      method.name === "Transferencia" && "text-yellow-600 dark:text-yellow-400",
                    )}
                  />
                </div>
                <div>
                  <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{method.name}</h3>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{method.balance}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Removed footer buttons as they are not relevant for this context */}
    </div>
  )
}