import type { Prisma } from "@/generated/prisma/client";
import type { CatalogFilters } from "@/lib/catalog/filters";
import { prisma } from "@/lib/prisma";

function getOrderBy(
  sort: CatalogFilters["sort"],
): Prisma.ProductOrderByWithRelationInput[] {
  if (sort === "price-asc") {
    return [{ priceCents: "asc" }, { createdAt: "desc" }];
  }

  if (sort === "price-desc") {
    return [{ priceCents: "desc" }, { createdAt: "desc" }];
  }

  if (sort === "newest") {
    return [{ createdAt: "desc" }];
  }

  return [{ isFeatured: "desc" }, { createdAt: "desc" }];
}

export async function getCatalog(filters: CatalogFilters) {
  const where: Prisma.ProductWhereInput = {
    isActive: true,
    category: filters.category ? { slug: filters.category } : undefined,
    type: filters.type,
    stock: filters.onlyInStock ? { gt: 0 } : undefined,
    priceCents: {
      gte: filters.minPriceCents,
      lte: filters.maxPriceCents,
    },
  };

  if (filters.query) {
    where.OR = [
      { name: { contains: filters.query, mode: "insensitive" } },
      { subtitle: { contains: filters.query, mode: "insensitive" } },
      { description: { contains: filters.query, mode: "insensitive" } },
      { tags: { has: filters.query.toLowerCase() } },
    ];
  }

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: getOrderBy(filters.sort),
      include: { category: { select: { name: true, slug: true } } },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { name: true, slug: true },
    }),
  ]);

  return { products, categories };
}
