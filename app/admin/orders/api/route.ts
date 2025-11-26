import { prisma } from "@/src/lib/prisma"

export async function GET() {
    const orders = await prisma.order.findMany({
        where: {
            status: false
        },
        include: {
            orderProducts: { // nombre de la relacion en Order
                include: {
                    product: true // product es el atributo en OrderProducts
                }
            }
        }
    })

    return Response.json(orders)
}