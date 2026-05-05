import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { hashSessionToken, sessionCookieName } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export const getCurrentCustomer = cache(async () => {
  const token = (await cookies()).get(sessionCookieName)?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.authSession.findFirst({
    where: {
      tokenHash: hashSessionToken(token),
      expiresAt: { gt: new Date() },
    },
    select: {
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return session?.customer ?? null;
});

export async function requireCustomer(next = "/account/orders") {
  const customer = await getCurrentCustomer();

  if (!customer) {
    redirect(`/login?next=${encodeURIComponent(next)}`);
  }

  return customer;
}
