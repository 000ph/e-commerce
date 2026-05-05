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
          <span className="font-medium text-sm text-zinc-800">Nome</span>
          <input
            name="name"
            required
            className="mt-2 h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-950"
            placeholder="Seu nome"
          />
        </label>
        <label className="block">
          <span className="font-medium text-sm text-zinc-800">E-mail</span>
          <input
            name="email"
            type="email"
            required
            className="mt-2 h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-950"
            placeholder="voce@email.com"
          />
        </label>
        <label className="block">
          <span className="font-medium text-sm text-zinc-800">Senha</span>
          <input
            name="password"
            type="password"
            minLength={8}
            required
            className="mt-2 h-11 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-950"
            placeholder="No mínimo 8 caracteres"
          />
        </label>
        <button
          type="submit"
          className="h-11 w-full rounded-md bg-zinc-950 font-medium text-sm text-white transition hover:bg-zinc-800"
        >
          Criar conta
        </button>
      </form>
    </AuthCard>
  );
}
