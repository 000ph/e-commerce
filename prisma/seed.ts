import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { hashPassword } from "../src/lib/auth/password";

const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://ecommerce:ecommerce@localhost:5432/ecommerce?schema=public";
const prisma = new PrismaClient({
  adapter: new PrismaPg(
    { connectionString: databaseUrl },
    { schema: "public" },
  ),
});

const categories = [
  { slug: "daily-carry", name: "Daily carry" },
  { slug: "desk", name: "Mesa e setup" },
  { slug: "home", name: "Casa" },
  { slug: "wearables", name: "Wearables" },
];

const products = [
  {
    slug: "orbit-pack",
    name: "Orbit Pack",
    subtitle: "Mochila modular impermeável",
    description:
      "Mochila compacta com divisórias inteligentes, bolso protegido para notebook e tecido repelente a água.",
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    categorySlug: "daily-carry",
    type: "ACCESSORY" as const,
    tags: ["modular", "waterproof", "travel"],
    rating: "4.9",
    priceCents: 48900,
    stock: 18,
    isFeatured: true,
  },
  {
    slug: "beam-lamp",
    name: "Beam Lamp",
    subtitle: "Luminária LED de foco suave",
    description:
      "Luminária minimalista com temperatura ajustável e base de alumínio escovado para leitura e trabalho.",
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    categorySlug: "desk",
    type: "HOME" as const,
    tags: ["led", "desk", "aluminum"],
    rating: "4.7",
    priceCents: 32900,
    stock: 27,
    isFeatured: true,
  },
  {
    slug: "halo-watch",
    name: "Halo Watch",
    subtitle: "Relógio híbrido com bateria de 20 dias",
    description:
      "Wearable discreto para acompanhar treinos, sono e notificações sem parecer um computador no pulso.",
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    categorySlug: "wearables",
    type: "TECH" as const,
    tags: ["watch", "fitness", "battery"],
    rating: "4.8",
    priceCents: 79900,
    stock: 12,
    isFeatured: true,
  },
  {
    slug: "linen-overshirt",
    name: "Linen Overshirt",
    subtitle: "Camisa leve de linho lavado",
    description:
      "Camada leve para meia-estação, com corte reto e tecido respirável de toque natural.",
    imageUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    categorySlug: "daily-carry",
    type: "APPAREL" as const,
    tags: ["linen", "layering", "minimal"],
    rating: "4.6",
    priceCents: 25900,
    stock: 34,
    isFeatured: false,
  },
  {
    slug: "dock-station",
    name: "Dock Station",
    subtitle: "Hub USB-C em alumínio",
    description:
      "Expansor compacto com HDMI, Ethernet, USB-A e carregamento pass-through para setups de notebook.",
    imageUrl:
      "https://images.unsplash.com/photo-1616410011236-7a42121dd981?auto=format&fit=crop&w=900&q=80",
    categorySlug: "desk",
    type: "TECH" as const,
    tags: ["usb-c", "productivity", "notebook"],
    rating: "4.8",
    priceCents: 41900,
    stock: 20,
    isFeatured: false,
  },
  {
    slug: "ceramic-filter",
    name: "Ceramic Filter",
    subtitle: "Filtro de cerâmica para café",
    description:
      "Peça artesanal com fluxo estável e retenção térmica para cafés filtrados mais consistentes.",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home",
    type: "HOME" as const,
    tags: ["coffee", "ceramic", "ritual"],
    rating: "4.7",
    priceCents: 18900,
    stock: 25,
    isFeatured: false,
  },
  {
    slug: "recovery-mat",
    name: "Recovery Mat",
    subtitle: "Tapete dobrável para mobilidade",
    description:
      "Base firme para alongamento, treino funcional e sessões rápidas de recuperação em casa.",
    imageUrl:
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=900&q=80",
    categorySlug: "home",
    type: "WELLNESS" as const,
    tags: ["training", "mobility", "home"],
    rating: "4.5",
    priceCents: 21900,
    stock: 31,
    isFeatured: false,
  },
  {
    slug: "axis-organizer",
    name: "Axis Organizer",
    subtitle: "Organizador magnético de mesa",
    description:
      "Bandeja modular para cabos, chaves e acessórios pequenos, com base magnética removível.",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    categorySlug: "desk",
    type: "ACCESSORY" as const,
    tags: ["desk", "magnetic", "organizer"],
    rating: "4.6",
    priceCents: 14900,
    stock: 40,
    isFeatured: false,
  },
];

async function main() {
  const categoryBySlug = new Map<string, { id: string }>();

  for (const category of categories) {
    const record = await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category,
      select: { id: true },
    });
    categoryBySlug.set(category.slug, record);
  }

  for (const product of products) {
    const category = categoryBySlug.get(product.categorySlug);

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        subtitle: product.subtitle,
        description: product.description,
        imageUrl: product.imageUrl,
        categoryId: category?.id,
        type: product.type,
        tags: product.tags,
        rating: product.rating,
        priceCents: product.priceCents,
        stock: product.stock,
        isFeatured: product.isFeatured,
        isActive: true,
      },
      create: {
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        description: product.description,
        imageUrl: product.imageUrl,
        categoryId: category?.id,
        type: product.type,
        tags: product.tags,
        rating: product.rating,
        priceCents: product.priceCents,
        stock: product.stock,
        isFeatured: product.isFeatured,
        isActive: true,
      },
    });
  }

  const demoCustomer = await prisma.customer.upsert({
    where: { email: "demo@commerce.local" },
    update: {
      name: "Cliente Demo",
      passwordHash: await hashPassword("Demo@12345"),
      phone: "+55 11 90000-0000",
    },
    create: {
      email: "demo@commerce.local",
      name: "Cliente Demo",
      passwordHash: await hashPassword("Demo@12345"),
      phone: "+55 11 90000-0000",
    },
  });

  const seededOrders = [
    {
      orderNumber: "EC-1001",
      productSlug: "orbit-pack",
      status: "PAID" as const,
      paymentProvider: "MOCK" as const,
      paymentStatus: "SUCCEEDED" as const,
    },
    {
      orderNumber: "EC-1002",
      productSlug: "beam-lamp",
      status: "PREPARING" as const,
      paymentProvider: "MOCK" as const,
      paymentStatus: "SUCCEEDED" as const,
    },
    {
      orderNumber: "EC-1003",
      productSlug: "halo-watch",
      status: "OUT_FOR_DELIVERY" as const,
      paymentProvider: "MOCK" as const,
      paymentStatus: "SUCCEEDED" as const,
    },
    {
      orderNumber: "EC-1004",
      productSlug: "ceramic-filter",
      status: "FULFILLED" as const,
      paymentProvider: "MOCK" as const,
      paymentStatus: "SUCCEEDED" as const,
    },
  ];

  for (const seededOrder of seededOrders) {
    const product = await prisma.product.findUniqueOrThrow({
      where: { slug: seededOrder.productSlug },
      select: { id: true, priceCents: true },
    });
    const existing = await prisma.order.findUnique({
      where: { orderNumber: seededOrder.orderNumber },
    });

    if (existing) {
      continue;
    }

    await prisma.order.create({
      data: {
        orderNumber: seededOrder.orderNumber,
        customerId: demoCustomer.id,
        status: seededOrder.status,
        paymentProvider: seededOrder.paymentProvider,
        paymentStatus: seededOrder.paymentStatus,
        totalCents: product.priceCents,
        shippingName: demoCustomer.name,
        shippingLine: "Rua das Amostras, 120",
        shippingCity: "Sao Paulo",
        shippingState: "SP",
        shippingZip: "01000-000",
        orderItems: {
          create: {
            productId: product.id,
            quantity: 1,
            unitCents: product.priceCents,
          },
        },
        payments: {
          create: {
            provider: seededOrder.paymentProvider,
            status: seededOrder.paymentStatus,
            amountCents: product.priceCents,
            metadata: { seeded: true },
          },
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
