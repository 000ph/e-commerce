import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { createCheckoutAction } from "@/app/actions/checkout";
import { formatCurrency, formatProductType } from "@/lib/format";

type ProductCardProps = {
  index: number;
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

export function ProductCard({
  index,
  product,
  stripeEnabled,
}: ProductCardProps) {
  return (
    <article className="group border border-[#25231d] bg-[#fffaf0] transition hover:-translate-y-0.5 hover:bg-white">
      <div className="flex items-center justify-between border-[#25231d] border-b px-3 py-2 font-mono text-[11px] uppercase">
        <span className="text-[#656257]">
          {product.category?.slug ?? product.type.toLowerCase()}
        </span>
        <span className="text-[#25231d]">
          Nº {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative aspect-[5/4] overflow-hidden border-[#25231d] border-b bg-[#d9dfd0]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            quality={88}
            className="h-full w-full object-cover saturate-[.92] transition duration-500 group-hover:saturate-100"
          />
        ) : null}
        {product.isFeatured ? (
          <span className="absolute bottom-3 left-3 border border-[#25231d] bg-[#f8dfc9] px-2.5 py-1 font-mono text-[#25231d] text-[11px] uppercase">
            seleção
          </span>
        ) : null}
      </div>

      <div className="space-y-4 p-4">
        <div>
          <div className="mb-3 flex flex-wrap gap-2 font-mono text-[11px] uppercase">
            <span className="border border-[#d8cfbc] bg-[#f4efe2] px-2 py-1 text-[#103d35]">
              {formatProductType(product.type)}
            </span>
            {product.category ? (
              <span className="border border-[#d8cfbc] bg-[#f6e3d3] px-2 py-1 text-[#b4462b]">
                {product.category.name}
              </span>
            ) : null}
          </div>
          <h2 className="font-semibold text-[#25231d] text-xl leading-tight">
            {product.name}
          </h2>
          {product.subtitle ? (
            <p className="mt-1 text-[#656257] text-sm">{product.subtitle}</p>
          ) : null}
        </div>

        {product.description ? (
          <p className="line-clamp-2 min-h-10 text-[#656257] text-sm">
            {product.description}
          </p>
        ) : null}

        <div className="grid grid-cols-[1fr_auto] items-end gap-3 border-[#d8cfbc] border-y py-3">
          <div>
            <p className="font-semibold text-2xl text-[#25231d]">
              {formatCurrency(product.priceCents)}
            </p>
            <p className="font-mono text-[#656257] text-[11px] uppercase">
              {product.stock > 0
                ? `${product.stock} em estoque`
                : "Sem estoque"}
            </p>
          </div>
          <p className="font-medium text-[#2d5d7c] text-sm">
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
            className="h-10 border border-[#d8cfbc] bg-[#f4efe2] px-3 text-[#25231d] text-sm outline-none transition focus:border-[#25231d]"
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
            className="flex h-10 items-center justify-center gap-2 border border-[#25231d] bg-[#25231d] px-4 font-medium text-sm text-white transition hover:bg-[#103d35] disabled:cursor-not-allowed disabled:bg-[#d8cfbc] disabled:text-[#656257]"
          >
            <ShoppingCart size={16} aria-hidden="true" />
            Comprar
          </button>
        </form>
      </div>
    </article>
  );
}
