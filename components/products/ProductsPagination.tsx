import Link from "next/link";

type ProductsPaginationProps = {
    page: number,
    totalPages: number
}

export default function ProductsPagination({page, totalPages} : ProductsPaginationProps) {
    // generar array para los botones del paginador
    const pages = Array.from({length: totalPages}, (_, i) => i + 1)

    return (
        <nav className="flex justify-center">
            {page > 1 && (
                <Link href={`/admin/products?page=${page - 1}`}
                        className="bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0">
                    &laquo;
                </Link>
            )}
            {pages.map((currentPage, index) => (
                <Link href={`/admin/products?page=${currentPage}`} key={index}
                    className={`${page === currentPage ? 'font-black bg-amber-400' : 'bg-white'} px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`}>
                    {currentPage}
                </Link>
            ))}
            {page < totalPages && (
                <Link href={`/admin/products?page=${page + 1}`}
                        className="bg-white px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0">
                    &raquo;
                </Link>
            )}
        </nav>
    )
}
