import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FilterBar } from "@/components/catalog/filter-bar";
import { ProductGrid } from "@/components/catalog/product-grid";
import { getCurrentCustomer } from "@/lib/auth/current-customer";
import {
  type CatalogSearchParams,
  parseCatalogFilters,
} from "@/lib/catalog/filters";
import { getCatalog } from "@/lib/catalog/queries";
import { formatCurrency } from "@/lib/format";
import { isStripeConfigured } from "@/lib/payments/stripe-provider";

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams: Promise<
    CatalogSearchParams & { payment?: string; checkout?: string }
  >;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const filters = parseCatalogFilters(params);
  const [{ products, categories }, customer] = await Promise.all([
    getCatalog(filters),
    getCurrentCustomer(),
  ]);
  const featured =
    products.find((product) => product.isFeatured) ?? products[0];
  const featuredTags = featured?.tags.slice(0, 3) ?? [];

  return (
    <main className="flex-1">
      <section className="border-[#25231d] border-b bg-[#f4efe2]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8 lg:py-12">
          <div className="flex flex-col justify-between border-[#25231d] border-l-4 pl-5">
            <div>
              <p className="font-mono text-[#b4462b] text-xs uppercase">
                Linha Oito / despacho semanal
              </p>
              <h1 className="mt-5 max-w-xl font-normal text-[#25231d] text-5xl leading-[1.02] [font-family:var(--font-display)] sm:text-6xl">
                Objetos úteis, sem vitrine plastificada.
              </h1>
              <p className="mt-5 max-w-lg text-[#575247] text-base leading-7">
                Uma loja enxuta para escolher por função, material e faixa de
                preço, com pedido acompanhado do pagamento até a entrega.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#catalog"
                className="inline-flex h-11 items-center justify-center gap-2 border border-[#25231d] bg-[#25231d] px-5 font-medium text-sm text-white transition hover:bg-[#103d35]"
              >
                Abrir catálogo
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={customer ? "/account/orders" : "/login"}
                className="inline-flex h-11 items-center justify-center border border-[#25231d] bg-[#fffaf0] px-5 font-medium text-[#25231d] text-sm transition hover:bg-[#f8dfc9]"
              >
                {customer ? "Meus pedidos" : "Entrar para comprar"}
              </Link>
            </div>
          </div>

          <div className="grid border border-[#25231d] bg-[#fffaf0] md:grid-cols-[1.15fr_0.85fr]">
            <div className="relative min-h-[320px] border-[#25231d] border-b bg-[#d9dfd0] md:border-r md:border-b-0">
              {featured?.imageUrl ? (
                <Image
                  src={featured.imageUrl}
                  alt={featured.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  quality={90}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>

            <div className="flex flex-col justify-between p-5">
              <div>
                <p className="font-mono text-[#2d5d7c] text-xs uppercase">
                  item em bancada
                </p>
                <h2 className="mt-4 font-semibold text-[#25231d] text-3xl">
                  {featured?.name ?? "Catálogo Linha Oito"}
                </h2>
                {featured?.subtitle ? (
                  <p className="mt-2 text-[#575247] text-sm">
                    {featured.subtitle}
                  </p>
                ) : null}
              </div>

              <div className="mt-8">
                <div className="grid grid-cols-2 border-[#25231d] border-y py-3 text-sm">
                  <span className="text-[#656257]">Preço</span>
                  <span className="text-right font-semibold text-[#25231d]">
                    {featured
                      ? formatCurrency(featured.priceCents)
                      : "Sob consulta"}
                  </span>
                  <span className="mt-2 text-[#656257]">Estoque</span>
                  <span className="mt-2 text-right font-semibold text-[#25231d]">
                    {featured ? `${featured.stock} un.` : "-"}
                  </span>
                </div>

                {featuredTags.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {featuredTags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#d8cfbc] bg-[#f4efe2] px-2 py-1 font-mono text-[#656257] text-[11px] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-[#25231d] border-b bg-[#fffaf0]">
        <div className="mx-auto grid max-w-7xl divide-[#d8cfbc] px-4 sm:grid-cols-3 sm:divide-x sm:px-6 lg:px-8">
          <p className="py-4 text-[#656257] text-sm">
            <span className="mr-3 font-mono text-[#25231d] text-xs uppercase">
              01
            </span>
            Sessões seguras e dados mínimos no cliente
          </p>
          <p className="py-4 text-[#656257] text-sm sm:px-5">
            <span className="mr-3 font-mono text-[#25231d] text-xs uppercase">
              02
            </span>
            Filtro por preço, categoria, tipo e ordenação
          </p>
          <p className="py-4 text-[#656257] text-sm sm:pl-5">
            <span className="mr-3 font-mono text-[#25231d] text-xs uppercase">
              03
            </span>
            Pedido acompanhado do pagamento à entrega
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-2 border-[#25231d] border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[#b4462b] text-xs uppercase">
              Catálogo
            </p>
            <h2 className="font-normal text-[#25231d] text-4xl [font-family:var(--font-display)]">
              Prateleira editável
            </h2>
          </div>
          <p className="font-mono text-[#656257] text-xs uppercase">
            {products.length} produtos encontrados
          </p>
        </div>

        {params.payment === "stripe-unavailable" ? (
          <p className="mb-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800 text-sm">
            Stripe ainda não está configurado. Use pagamento simulado ou manual
            neste ambiente.
          </p>
        ) : null}
        {params.checkout === "unavailable" ? (
          <p className="mb-4 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-rose-700 text-sm">
            Produto indisponível no momento. Escolha outro item do catálogo.
          </p>
        ) : null}

        <FilterBar categories={categories} filters={filters} />
        <div className="mt-6">
          <ProductGrid
            products={products}
            stripeEnabled={isStripeConfigured()}
          />
        </div>
      </section>
    </main>
  );
}
