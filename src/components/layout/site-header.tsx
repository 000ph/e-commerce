import { LogOut, Package, Search, UserRound } from "lucide-react";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { getCurrentCustomer } from "@/lib/auth/current-customer";

export async function SiteHeader() {
  const customer = await getCurrentCustomer();

  return (
    <header className="sticky top-0 z-20 border-[#25231d] border-b bg-[#f4efe2]/95">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-[#25231d]">
          <span className="flex size-10 items-center justify-center border border-[#25231d] bg-[#103d35] font-semibold text-white text-xs">
            L8
          </span>
          <span className="font-semibold text-lg">Linha Oito</span>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/#catalog"
            className="hidden items-center gap-2 border border-transparent px-3 py-2 text-[#656257] transition hover:border-[#d8cfbc] hover:bg-[#fffaf0] hover:text-[#25231d] sm:flex"
          >
            <Search size={16} aria-hidden="true" />
            Produtos
          </Link>
          <Link
            href="/account/orders"
            className="flex items-center gap-2 border border-transparent px-3 py-2 text-[#656257] transition hover:border-[#d8cfbc] hover:bg-[#fffaf0] hover:text-[#25231d]"
          >
            <Package size={16} aria-hidden="true" />
            Pedidos
          </Link>
          {customer ? (
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex items-center gap-2 border border-[#25231d] bg-[#25231d] px-4 py-2 font-medium text-white transition hover:bg-[#103d35]"
              >
                <LogOut size={16} aria-hidden="true" />
                Sair
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 border border-[#25231d] bg-[#25231d] px-4 py-2 font-medium text-white transition hover:bg-[#103d35]"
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
