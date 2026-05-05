import { loginAction } from "@/app/actions/auth";
import { AuthCard } from "@/components/layout/auth-card";

type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

const errors: Record<string, string> = {
  invalid: "E-mail ou senha inválidos.",
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const next = params.next ?? "/account/orders";

  return (
    <AuthCard
      title="Entrar"
      description="Acesse sua conta para acompanhar pedidos, pagamentos e entrega."
      error={params.error ? errors[params.error] : undefined}
      footerHref={`/register?next=${encodeURIComponent(next)}`}
      footerLabel="criar conta"
      footerText="Ainda não tem cadastro?"
    >
      <form action={loginAction} className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <label className="block">
          <span className="font-medium text-[#20251f] text-sm">E-mail</span>
          <input
            name="email"
            type="email"
            required
            className="mt-2 h-11 w-full rounded-md border border-[#dfe5db] bg-[#fffdf8] px-3 text-[#20251f] text-sm outline-none transition placeholder:text-[#7b8478] focus:border-[#173f35]"
            placeholder="voce@email.com"
          />
        </label>
        <label className="block">
          <span className="font-medium text-[#20251f] text-sm">Senha</span>
          <input
            name="password"
            type="password"
            required
            className="mt-2 h-11 w-full rounded-md border border-[#dfe5db] bg-[#fffdf8] px-3 text-[#20251f] text-sm outline-none transition placeholder:text-[#7b8478] focus:border-[#173f35]"
            placeholder="Sua senha"
          />
        </label>
        <button
          type="submit"
          className="h-11 w-full rounded-md bg-[#173f35] font-medium text-sm text-white transition hover:bg-[#0f3028]"
        >
          Entrar
        </button>
      </form>
    </AuthCard>
  );
}
