import ProductUnique from "@/app/components/products/ProductsUnique";

export default async function ProductView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductUnique props={{ id }} />;
}