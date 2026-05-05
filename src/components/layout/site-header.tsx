import { LogOut, Package, Search, ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { getCurrentCustomer } from "@/lib/auth/current-customer";

export async function SiteHeader() {
  const customer = await getCurrentCustomer();

  return (
    <header className="sticky top-0 z-20 border-[#dfe5db] border-b bg-[#fffdf8]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-semibold text-[#20251f]"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-[#173f35] text-white">
            <ShoppingBag size={18} aria-hidden="true" />
          </span>
          <span>E-commerce</span>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/#catalog"
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-[#667064] transition hover:bg-[#edf3ea] hover:text-[#20251f] sm:flex"
          >
            <Search size={16} aria-hidden="true" />
            Produtos
          </Link>
          <Link
            href="/account/orders"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-[#667064] transition hover:bg-[#edf3ea] hover:text-[#20251f]"
          >
            <Package size={16} aria-hidden="true" />
            Pedidos
          </Link>
          {customer ? (
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-full bg-[#173f35] px-4 py-2 font-medium text-white transition hover:bg-[#0f3028]"
              >
                <LogOut size={16} aria-hidden="true" />
                Sair
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-full bg-[#173f35] px-4 py-2 font-medium text-white transition hover:bg-[#0f3028]"
            >
              <UserRound size={16} aria-hidden="true" />
              Entrar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
