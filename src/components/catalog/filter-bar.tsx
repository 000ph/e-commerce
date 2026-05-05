import { Filter, Search } from "lucide-react";
import type { CatalogFilters } from "@/lib/catalog/filters";
import { formatProductType } from "@/lib/format";

type FilterBarProps = {
  categories: Array<{ name: string; slug: string }>;
  filters: CatalogFilters;
};

const productTypes = [
  "ACCESSORY",
  "APPAREL",
  "HOME",
  "TECH",
  "WELLNESS",
] as const;

export function FilterBar({ categories, filters }: FilterBarProps) {
  return (
    <form
      id="catalog"
      className="grid gap-3 rounded-lg border border-[#dfe5db] bg-[#fffdf8] p-4 shadow-sm lg:grid-cols-[1.4fr_1fr_1fr_0.7fr_0.7fr_1fr_auto]"
    >
      <label className="relative block">
        <Search
          size={17}
          aria-hidden="true"
          className="-translate-y-1/2 absolute top-1/2 left-3 text-[#7b8478]"
        />
        <input
          name="q"
          defaultValue={filters.query}
          placeholder="Buscar produto"
          className="h-11 w-full rounded-md border border-[#dfe5db] bg-[#f8faf5] pr-3 pl-10 text-[#20251f] text-sm outline-none transition placeholder:text-[#7b8478] focus:border-[#173f35] focus:bg-[#fffdf8]"
        />
      </label>

      <select
        name="category"
        defaultValue={filters.category}
        className="h-11 rounded-md border border-[#dfe5db] bg-[#f8faf5] px-3 text-[#20251f] text-sm outline-none transition focus:border-[#173f35] focus:bg-[#fffdf8]"
      >
        <option value="">Todas categorias</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>

      <select
        name="type"
        defaultValue={filters.type ?? ""}
        className="h-11 rounded-md border border-[#dfe5db] bg-[#f8faf5] px-3 text-[#20251f] text-sm outline-none transition focus:border-[#173f35] focus:bg-[#fffdf8]"
      >
        <option value="">Todos os tipos</option>
        {productTypes.map((type) => (
          <option key={type} value={type}>
            {formatProductType(type)}
          </option>
        ))}
      </select>

      <input
        name="min"
        defaultValue={filters.minPriceCents ? filters.minPriceCents / 100 : ""}
        inputMode="decimal"
        placeholder="Preço min."
        className="h-11 rounded-md border border-[#dfe5db] bg-[#f8faf5] px-3 text-[#20251f] text-sm outline-none transition placeholder:text-[#7b8478] focus:border-[#173f35] focus:bg-[#fffdf8]"
      />

      <input
        name="max"
        defaultValue={filters.maxPriceCents ? filters.maxPriceCents / 100 : ""}
        inputMode="decimal"
        placeholder="Preço max."
        className="h-11 rounded-md border border-[#dfe5db] bg-[#f8faf5] px-3 text-[#20251f] text-sm outline-none transition placeholder:text-[#7b8478] focus:border-[#173f35] focus:bg-[#fffdf8]"
      />

      <select
        name="sort"
        defaultValue={filters.sort}
        className="h-11 rounded-md border border-[#dfe5db] bg-[#f8faf5] px-3 text-[#20251f] text-sm outline-none transition focus:border-[#173f35] focus:bg-[#fffdf8]"
      >
        <option value="featured">Destaques</option>
        <option value="newest">Mais recentes</option>
        <option value="price-asc">Menor preço</option>
        <option value="price-desc">Maior preço</option>
      </select>

      <button
        type="submit"
        className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#173f35] px-4 font-medium text-sm text-white transition hover:bg-[#0f3028]"
      >
        <Filter size={16} aria-hidden="true" />
        Filtrar
      </button>
    </form>
  );
}
