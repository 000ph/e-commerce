import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { reconcileStripeCheckoutSession } from "@/lib/payments/stripe-provider";

type CheckoutSuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const { session_id: sessionId } = await searchParams;

  if (sessionId) {
    await reconcileStripeCheckoutSession(sessionId);
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-16">
      <div className="rounded-lg border border-emerald-200 bg-[#fffdf8] p-8 text-center shadow-sm">
        <CheckCircle2
          className="mx-auto text-emerald-600"
          size={44}
          aria-hidden="true"
        />
        <h1 className="mt-4 font-semibold text-2xl text-[#20251f]">
          Pagamento confirmado
        </h1>
        <p className="mt-2 text-[#667064]">
          Seu pedido foi atualizado. Acompanhe o status na área de pedidos.
        </p>
        <Link
          href="/account/orders"
          className="mt-6 inline-flex h-11 items-center rounded-md bg-[#173f35] px-5 font-medium text-sm text-white"
        >
          Ver pedidos
        </Link>
      </div>
    </main>
  );
}
