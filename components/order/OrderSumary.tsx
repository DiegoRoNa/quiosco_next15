'use client'
import { useStore } from '@/src/utils/store'
import ProductDetails from './ProductDetails'
import { useMemo } from 'react'
import { formatCurrency } from '@/src/utils'
import { createOrder } from '@/actions/create-order-action'
import { OrderSchema } from '@/src/schema'
import { toast } from 'react-toastify'

export default function OrderSumary() {
    
    const order = useStore((state) => state.order) // para usar zustand en un componente, debe ser del cliente
    const clearOrder = useStore((state) => state.clearOrder) // para usar zustand en un componente, debe ser del cliente

    const total = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0), [order])

    const handlerCreateOrder = async (formData : FormData) => { // formData ya viene por default de action
        const data = {
            name: formData.get('name'),
            total,
            order
        }

        // validar frontend
        const result = OrderSchema.safeParse(data) // validar dato con zod

        if (!result.success) {
            result.error.issues.forEach((issue) => {
                toast.error(issue.message)
            })

            return
        }

        // validar backend
        const response = await createOrder(data)

        if (response?.errors) {
            response.errors.forEach((issue) => {
                toast.error(issue.message)
            })

            return
        }

        // no hay errores
        toast.success('Pedido realizado correctamente')
        clearOrder()
    }

    return (
        <aside className='lg:h-screen lg:overflow-y-scroll md:w-64 lg:w-96 p-5'>
            <h1 className='text-4xl text-center font-black'>Mi pedido</h1>
            {order.length === 0 ? <p className='text-center my-10'>El pedido está vacío</p> : (
                <div className='mt-5'>
                    {order.map(item => (
                        <ProductDetails key={item.id} item={item}/>
                    ))}

                    <p className='text-2xl mt-20 text-center'>
                        Total a pagar <span className='font-bold'>{formatCurrency(total)}</span>
                    </p>

                    <form className='w-full mt-10 space-y-5' action={handlerCreateOrder}>
                        <input type="text" className='bg-white border border-gray-100 p-2 w-full' 
                                placeholder='Tu nombre' name='name'/>
                        <input type="submit" value="Confirmar pedido"
                                className='py-2 rounded uppercase text-white font-bold bg-black w-full text-center cursor-pointer'/>
                    </form>
                </div>
            )}
        </aside>
    )
}
