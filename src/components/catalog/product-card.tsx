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
    <article className="group overflow-hidden rounded-lg border border-[#dfe5db] bg-[#fffdf8] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e9efe7]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            quality={88}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : null}
        {product.isFeatured ? (
          <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-[#fffdf8]/92 px-2.5 py-1 font-medium text-[#20251f] text-xs backdrop-blur">
            <Sparkles size={13} aria-hidden="true" />
            Destaque
          </span>
        ) : null}
      </div>

      <div className="space-y-4 p-4">
        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#e3efe7] px-2.5 py-1 text-[#1f584b] text-xs">
              {formatProductType(product.type)}
            </span>
            {product.category ? (
              <span className="rounded-full bg-[#f1e8df] px-2.5 py-1 text-[#8a4c36] text-xs">
                {product.category.name}
              </span>
            ) : null}
          </div>
          <h2 className="font-semibold text-[#20251f] text-lg">
            {product.name}
          </h2>
          {product.subtitle ? (
            <p className="text-[#667064] text-sm">{product.subtitle}</p>
          ) : null}
        </div>

        {product.description ? (
          <p className="line-clamp-2 min-h-10 text-[#667064] text-sm">
            {product.description}
          </p>
        ) : null}

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-semibold text-2xl text-[#20251f]">
              {formatCurrency(product.priceCents)}
            </p>
            <p className="text-[#667064] text-xs">
              {product.stock > 0
                ? `${product.stock} em estoque`
                : "Sem estoque"}
            </p>
          </div>
          <p className="font-medium text-[#8a4c36] text-sm">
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
            className="h-10 rounded-md border border-[#dfe5db] bg-[#f8faf5] px-3 text-[#20251f] text-sm outline-none transition focus:border-[#173f35]"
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
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-[#173f35] px-4 font-medium text-sm text-white transition hover:bg-[#0f3028] disabled:cursor-not-allowed disabled:bg-[#c8cec4] disabled:text-[#667064]"
          >
            <ShoppingCart size={16} aria-hidden="true" />
            Comprar
          </button>
        </form>
      </div>
    </article>
  );
}
