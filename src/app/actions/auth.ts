"use server";

import { redirect } from "next/navigation";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import {
  createCustomerSession,
  deleteCustomerSession,
} from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

function safeNext(value: FormDataEntryValue | null) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//")
  ) {
    return "/account/orders";
  }

  return value;
}

function normalizeEmail(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export async function loginAction(formData: FormData) {
  const email = normalizeEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  const customer = await prisma.customer.findUnique({
    where: { email },
    select: { id: true, passwordHash: true },
  });

  if (!customer?.passwordHash) {
    redirect(`/login?error=invalid&next=${encodeURIComponent(next)}`);
  }

  const isValid = await verifyPassword(password, customer.passwordHash);

  if (!isValid) {
    redirect(`/login?error=invalid&next=${encodeURIComponent(next)}`);
  }

  await createCustomerSession(customer.id);
  redirect(next);
}

export async function registerAction(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = normalizeEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  if (name.length < 2 || !email.includes("@") || password.length < 8) {
    redirect(`/register?error=invalid&next=${encodeURIComponent(next)}`);
  }

  const existingCustomer = await prisma.customer.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingCustomer) {
    redirect(`/register?error=exists&next=${encodeURIComponent(next)}`);
  }

  const customer = await prisma.customer.create({
    data: {
      name,
      email,
      passwordHash: await hashPassword(password),
    },
    select: { id: true },
  });

  await createCustomerSession(customer.id);
  redirect(next);
}

export async function logoutAction() {
  await deleteCustomerSession();
  redirect("/");
}
