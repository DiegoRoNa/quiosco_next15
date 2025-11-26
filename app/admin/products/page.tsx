import ProductSearch from "@/components/products/ProductSearch"
import ProductsPagination from "@/components/products/ProductsPagination"
import ProductTable from "@/components/products/ProductTable"
import Heading from "@/components/ui/Heading"
import { prisma } from "@/src/lib/prisma"
import Link from "next/link"
import { redirect } from "next/navigation"

async function productCount() {
    return await prisma.product.count()
}

async function getProducts(page: number, pageSize: number) {
    const skip = (page - 1) * pageSize

    const products = await prisma.product.findMany({
        take: pageSize, // toma primeros 10
        skip, // ignora primeros 10
        include: {
            category: true
        }
    })
    return products
}

/**
 * Type hecho con typesctipt
 * Awaited: nativo de typescript
 * Dinamico si la consulta llega a cambiar
 */
export type ProdcutsWithCategory = Awaited<ReturnType<typeof getProducts>>



export default async function ProductsPage(props: { searchParams: Promise<{ page: string }> }) {
    const searchParams = await props.searchParams
    const page = Number(searchParams.page ?? 1)
    const pageSize = 10
    
    // validar el limite minimo de paginas en la url
    if (page < 0) redirect('/admin/products')

    /**
     * Se recomienda usar 2 await cuando una consulta dependa de otra
     * En este caso, son consultas independientes, entonces es posible usar esta sintaxis
     */
    const productsData = getProducts(page, pageSize)
    const totalProductsData = productCount()
    const [ products, totalProducts ] = await Promise.all([productsData, totalProductsData])
    const totalPages = Math.ceil(totalProducts / pageSize)

    // validar el limite maximo de paginas en la url
    if (page > totalPages) redirect('/admin/products')

    return (
        <>
        <Heading>Administrar productos</Heading>
        <div className="flex flex-col gap-5 lg:flex-row lg:justify-between">
            <Link href={'/admin/products/new'}
                className="bg-amber-400 w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer">
                Crear producto
            </Link>

            <ProductSearch/>
        </div>
        <ProductsPagination page={page} totalPages={totalPages}/>
        <ProductTable products={products}/>
        <ProductsPagination page={page} totalPages={totalPages}/>
        </>
    )
}
