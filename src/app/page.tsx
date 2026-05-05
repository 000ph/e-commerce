import {
  ArrowRight,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
} from "lucide-react";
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

  return (
    <main className="flex-1">
      <section className="relative min-h-[540px] overflow-hidden bg-[#14221d] text-white">
        {featured?.imageUrl ? (
          <Image
            src={featured.imageUrl}
            alt={featured.name}
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,34,29,.94),rgba(20,34,29,.58),rgba(20,34,29,.22))]" />

        <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 font-medium text-sm text-[#f8f4e8] backdrop-blur">
              Curadoria funcional para rotina, casa e trabalho
            </p>
            <h1 className="font-semibold text-5xl leading-tight tracking-normal sm:text-6xl">
              Produtos essenciais, escolhidos com calma.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-zinc-200">
              Uma vitrine enxuta com busca, filtros avançados, checkout modular
              e pedidos acompanhados do pagamento até a entrega.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#catalog"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#f8f4e8] px-5 font-medium text-sm text-[#173f35] transition hover:bg-white"
              >
                Ver produtos
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={customer ? "/account/orders" : "/login"}
                className="inline-flex h-12 items-center justify-center rounded-md border border-white/25 px-5 font-medium text-sm text-white transition hover:bg-white/10"
              >
                {customer ? "Meus pedidos" : "Entrar para comprar"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-[#dfe5db] border-b bg-[#fffdf8]">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <ShieldCheck
              className="text-[#2f6f5e]"
              size={22}
              aria-hidden="true"
            />
            <p className="text-sm text-[#667064]">
              Sessões seguras e dados mínimos no cliente.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <SlidersHorizontal
              className="text-[#2f6f5e]"
              size={22}
              aria-hidden="true"
            />
            <p className="text-sm text-[#667064]">
              Busca com preço, categoria, tipo e ordenação.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Truck className="text-[#2f6f5e]" size={22} aria-hidden="true" />
            <p className="text-sm text-[#667064]">
              Status do pedido do pagamento à entrega.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-medium text-[#b65f43] text-sm">Catálogo</p>
            <h2 className="font-semibold text-3xl text-[#20251f]">
              Escolha com precisão
            </h2>
          </div>
          <p className="text-sm text-[#667064]">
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
