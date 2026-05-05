import { ProductCard } from "@/components/catalog/product-card";

type ProductGridProps = {
  products: Array<Parameters<typeof ProductCard>[0]["product"]>;
  stripeEnabled: boolean;
};

export function ProductGrid({ products, stripeEnabled }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center">
        <h2 className="font-semibold text-xl text-zinc-950">
          Nenhum produto encontrado
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          Ajuste a busca ou remova alguns filtros para ver mais opções.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          stripeEnabled={stripeEnabled}
        />
      ))}
    </div>
  );
}
