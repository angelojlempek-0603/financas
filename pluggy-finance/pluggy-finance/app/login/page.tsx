export default async function Login({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  return (
    <main className="login">
      <form method="post" action="/api/login" className="card login-card">
        <div className="logo">◐</div>
        <h1>Minhas Finanças</h1>
        <p className="muted">Digite a senha do app</p>
        <input type="password" name="password" placeholder="Senha" autoFocus autoComplete="current-password" required />
        {erro && <p className="err">Senha incorreta</p>}
        <button type="submit" className="btn primary">Entrar</button>
      </form>
    </main>
  );
}
