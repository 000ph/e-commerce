import { ProductCard } from "@/components/catalog/product-card";

type ProductGridProps = {
  products: Array<Parameters<typeof ProductCard>[0]["product"]>;
  stripeEnabled: boolean;
};

export function ProductGrid({ products, stripeEnabled }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border border-[#25231d] border-dashed bg-[#fffaf0] p-10 text-center">
        <h2 className="font-semibold text-[#25231d] text-xl">
          Nenhum produto encontrado
        </h2>
        <p className="mt-2 text-[#656257] text-sm">
          Ajuste a busca ou remova alguns filtros para ver mais opções.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          index={index}
          product={product}
          stripeEnabled={stripeEnabled}
        />
      ))}
    </div>
  );
}
