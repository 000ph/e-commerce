import { CircleAlert } from "lucide-react";
import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-16">
      <div className="rounded-lg border border-amber-200 bg-[#fffdf8] p-8 text-center shadow-sm">
        <CircleAlert
          className="mx-auto text-amber-600"
          size={44}
          aria-hidden="true"
        />
        <h1 className="mt-4 font-semibold text-2xl text-[#20251f]">
          Checkout cancelado
        </h1>
        <p className="mt-2 text-[#667064]">
          O pedido continua na sua conta. Você pode tentar pagar novamente ou
          escolher outro produto.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-md border border-[#dfe5db] bg-[#fffdf8] px-5 font-medium text-[#20251f] text-sm"
          >
            Voltar à loja
          </Link>
          <Link
            href="/account/orders"
            className="inline-flex h-11 items-center rounded-md bg-[#173f35] px-5 font-medium text-sm text-white"
          >
            Ver pedidos
          </Link>
        </div>
      </div>
    </main>
  );
}
