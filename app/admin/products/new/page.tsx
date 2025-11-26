import AddProductForm from "@/components/products/AddProductForm";
import ProductForm from "@/components/products/ProductForm";
import Heading from "@/components/ui/Heading";

export default function CreateProductPage() {
    return (
        <>
        <Heading>Nuevo Producto</Heading>

        {/**
         * Este componente es de servidor
         * De esta manera ProductForm sigue siendo un componente de servidor
         * A pesar que en AddProductForm se usa la directiva "use client"
         * Pero resive un children, ese children se mantiene en memoria del servidor
         */}
        <AddProductForm>
            <ProductForm/>
        </AddProductForm>
        </>
    )
}
