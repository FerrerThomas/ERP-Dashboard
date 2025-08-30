"use client"

import { useState } from 'react';
import { Calendar, CreditCard, Wallet, PlusCircle } from "lucide-react"
import List01 from "./list-01"
import List02 from "./list-02"
import List03 from "./list-03"
import { Button } from "@/components/ui/button";
import { SaleRegistrarDialog } from "@/components/pages/sale-registrar-dialog";

export default function Content() {
  const [isSaleDialogOpen, setIsSaleDialogOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Button onClick={() => setIsSaleDialogOpen(true)}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Nueva Venta
        </Button>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2 ">
              <Wallet className="w-4 h-4 text-zinc-900 dark:text-zinc-50" />
              Caja Hoy
            </h2>
            <div className="flex-1">
              <List01 className="h-full" />
            </div>
          </div>
          <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-zinc-900 dark:text-zinc-50" />
              Ventas Hoy
            </h2>
            <div className="flex-1">
              <List02 className="h-full" />
            </div>
          </div>
        </div>
      </div>
      <SaleRegistrarDialog isOpen={isSaleDialogOpen} onOpenChange={setIsSaleDialogOpen} />
    </>
  )
}