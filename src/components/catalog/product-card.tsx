import { ShoppingCart, Sparkles } from "lucide-react";
import Image from "next/image";
import { createCheckoutAction } from "@/app/actions/checkout";
import { formatCurrency, formatProductType } from "@/lib/format";

type ProductCardProps = {
  product: {
    id: string;
    name: string;
    subtitle: string | null;
    description: string | null;
    imageUrl: string | null;
    type: "ACCESSORY" | "APPAREL" | "HOME" | "TECH" | "WELLNESS";
    tags: string[];
    rating: unknown;
    priceCents: number;
    stock: number;
    isFeatured: boolean;
    category: { name: string; slug: string } | null;
  };
  stripeEnabled: boolean;
};

export function ProductCard({ product, stripeEnabled }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : null}
        {product.isFeatured ? (
          <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-medium text-xs text-zinc-900 backdrop-blur">
            <Sparkles size={13} aria-hidden="true" />
            Destaque
          </span>
        ) : null}
      </div>

      <div className="space-y-4 p-4">
        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#e8f4dc] px-2.5 py-1 text-[#31511e] text-xs">
              {formatProductType(product.type)}
            </span>
            {product.category ? (
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600">
                {product.category.name}
              </span>
            ) : null}
          </div>
          <h2 className="font-semibold text-lg text-zinc-950">
            {product.name}
          </h2>
          {product.subtitle ? (
            <p className="text-sm text-zinc-600">{product.subtitle}</p>
          ) : null}
        </div>

        {product.description ? (
          <p className="line-clamp-2 min-h-10 text-sm text-zinc-500">
            {product.description}
          </p>
        ) : null}

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-semibold text-2xl text-zinc-950">
              {formatCurrency(product.priceCents)}
            </p>
            <p className="text-xs text-zinc-500">
              {product.stock > 0
                ? `${product.stock} em estoque`
                : "Sem estoque"}
            </p>
          </div>
          <p className="font-medium text-sm text-zinc-600">
            ★ {String(product.rating)}
          </p>
        </div>

        <form
          action={createCheckoutAction}
          className="grid gap-2 sm:grid-cols-[1fr_auto]"
        >
          <input type="hidden" name="productId" value={product.id} />
          <select
            name="provider"
            defaultValue="MOCK"
            className="h-10 rounded-md border border-zinc-200 bg-zinc-50 px-3 text-sm outline-none transition focus:border-zinc-950"
          >
            <option value="MOCK">Pagamento simulado</option>
            <option value="MANUAL">Pagar depois</option>
            <option value="STRIPE" disabled={!stripeEnabled}>
              Stripe{stripeEnabled ? "" : " indisponível"}
            </option>
          </select>
          <button
            type="submit"
            disabled={product.stock <= 0}
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 font-medium text-sm text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            <ShoppingCart size={16} aria-hidden="true" />
            Comprar
          </button>
        </form>
      </div>
    </article>
  );
}
