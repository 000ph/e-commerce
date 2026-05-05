import type { ProductType } from "@/generated/prisma/enums";

export type CatalogSearchParams = {
  q?: string | string[];
  category?: string | string[];
  type?: string | string[];
  min?: string | string[];
  max?: string | string[];
  sort?: string | string[];
  stock?: string | string[];
};

export type CatalogFilters = {
  query: string;
  category: string;
  type?: ProductType;
  minPriceCents?: number;
  maxPriceCents?: number;
  sort: "featured" | "newest" | "price-asc" | "price-desc";
  onlyInStock: boolean;
};

const productTypes = new Set([
  "ACCESSORY",
  "APPAREL",
  "HOME",
  "TECH",
  "WELLNESS",
]);

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseMoneyToCents(value: string | undefined) {
  if (!value) {
    return undefined;
  }

  const parsed = Number.parseFloat(value.replace(",", "."));
  return Number.isFinite(parsed) && parsed >= 0
    ? Math.round(parsed * 100)
    : undefined;
}

export function parseCatalogFilters(
  params: CatalogSearchParams,
): CatalogFilters {
  const type = first(params.type);
  const sort = first(params.sort);

  return {
    query: first(params.q)?.trim() ?? "",
    category: first(params.category)?.trim() ?? "",
    type: productTypes.has(type ?? "") ? (type as ProductType) : undefined,
    minPriceCents: parseMoneyToCents(first(params.min)),
    maxPriceCents: parseMoneyToCents(first(params.max)),
    sort:
      sort === "newest" || sort === "price-asc" || sort === "price-desc"
        ? sort
        : "featured",
    onlyInStock: first(params.stock) === "1",
  };
}
