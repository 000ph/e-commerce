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
      className="grid gap-3 border border-[#25231d] bg-[#fffaf0] p-3 lg:grid-cols-[1.4fr_1fr_1fr_0.7fr_0.7fr_1fr_auto]"
    >
      <label className="relative block">
        <Search
          size={17}
          aria-hidden="true"
          className="-translate-y-1/2 absolute top-1/2 left-3 text-[#656257]"
        />
        <input
          name="q"
          defaultValue={filters.query}
          placeholder="Buscar produto"
          className="h-11 w-full border border-[#d8cfbc] bg-[#f4efe2] pr-3 pl-10 text-[#25231d] text-sm outline-none transition placeholder:text-[#656257] focus:border-[#25231d] focus:bg-[#fffaf0]"
        />
      </label>

      <select
        name="category"
        defaultValue={filters.category}
        className="h-11 border border-[#d8cfbc] bg-[#f4efe2] px-3 text-[#25231d] text-sm outline-none transition focus:border-[#25231d] focus:bg-[#fffaf0]"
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
        className="h-11 border border-[#d8cfbc] bg-[#f4efe2] px-3 text-[#25231d] text-sm outline-none transition focus:border-[#25231d] focus:bg-[#fffaf0]"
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
        className="h-11 border border-[#d8cfbc] bg-[#f4efe2] px-3 text-[#25231d] text-sm outline-none transition placeholder:text-[#656257] focus:border-[#25231d] focus:bg-[#fffaf0]"
      />

      <input
        name="max"
        defaultValue={filters.maxPriceCents ? filters.maxPriceCents / 100 : ""}
        inputMode="decimal"
        placeholder="Preço max."
        className="h-11 border border-[#d8cfbc] bg-[#f4efe2] px-3 text-[#25231d] text-sm outline-none transition placeholder:text-[#656257] focus:border-[#25231d] focus:bg-[#fffaf0]"
      />

      <select
        name="sort"
        defaultValue={filters.sort}
        className="h-11 border border-[#d8cfbc] bg-[#f4efe2] px-3 text-[#25231d] text-sm outline-none transition focus:border-[#25231d] focus:bg-[#fffaf0]"
      >
        <option value="featured">Destaques</option>
        <option value="newest">Mais recentes</option>
        <option value="price-asc">Menor preço</option>
        <option value="price-desc">Maior preço</option>
      </select>

      <button
        type="submit"
        className="flex h-11 items-center justify-center gap-2 border border-[#25231d] bg-[#25231d] px-4 font-medium text-sm text-white transition hover:bg-[#103d35]"
      >
        <Filter size={16} aria-hidden="true" />
        Filtrar
      </button>
    </form>
  );
}
