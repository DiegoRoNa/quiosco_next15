"use client"

import useSWR from 'swr'
import OrderCard from "@/components/order/OrderCard";
import Heading from "@/components/ui/Heading";
import { OrderWithProducts } from '@/src/types';

export default function OrdersPage() {
    const url = '/admin/orders/api'
    const fetcher = () => fetch(url).then(res => res.json()).then(data => data)

    const { data: orders, error, isLoading } = useSWR<OrderWithProducts[]>(url, fetcher, {
        refreshInterval: 60000,
        revalidateOnFocus: false
    })

    if (isLoading) return <p>Cargando...</p>

    if (orders) return (
        <>
        <Heading>Administrar órdenes</Heading>

        {orders.length 
        ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
                {orders.map(order => (
                    <OrderCard key={String(order.id)} order={order}/>
                ))}
            </div>
        ) 
        : <p className="text-center">No hay órdenes pendientes</p>
        }
        </>
    )
}
