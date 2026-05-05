import { registerAction } from "@/app/actions/auth";
import { AuthCard } from "@/components/layout/auth-card";

type RegisterPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

const errors: Record<string, string> = {
  exists: "Já existe uma conta com este e-mail.",
  invalid: "Preencha nome, e-mail e uma senha com pelo menos 8 caracteres.",
};

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const params = await searchParams;
  const next = params.next ?? "/account/orders";

  return (
    <AuthCard
      title="Criar conta"
      description="Crie sua conta para comprar e acompanhar cada etapa dos pedidos."
      error={params.error ? errors[params.error] : undefined}
      footerHref={`/login?next=${encodeURIComponent(next)}`}
      footerLabel="entrar"
      footerText="Já tem uma conta?"
    >
      <form action={registerAction} className="space-y-4">
        <input type="hidden" name="next" value={next} />
        <label className="block">
          <span className="font-medium text-[#20251f] text-sm">Nome</span>
          <input
            name="name"
            required
            className="mt-2 h-11 w-full rounded-md border border-[#dfe5db] bg-[#fffdf8] px-3 text-[#20251f] text-sm outline-none transition placeholder:text-[#7b8478] focus:border-[#173f35]"
            placeholder="Seu nome"
          />
        </label>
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
            minLength={8}
            required
            className="mt-2 h-11 w-full rounded-md border border-[#dfe5db] bg-[#fffdf8] px-3 text-[#20251f] text-sm outline-none transition placeholder:text-[#7b8478] focus:border-[#173f35]"
            placeholder="No mínimo 8 caracteres"
          />
        </label>
        <button
          type="submit"
          className="h-11 w-full rounded-md bg-[#173f35] font-medium text-sm text-white transition hover:bg-[#0f3028]"
        >
          Criar conta
        </button>
      </form>
    </AuthCard>
  );
}
