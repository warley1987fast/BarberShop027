import Link from 'next/link'
export default function AdminShell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-barber-gradient">
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[260px_1fr]">
      <aside className="card h-fit lg:sticky lg:top-6">
        <h2 className="text-2xl font-black">Admin Hub</h2><p className="mt-1 text-sm text-cream/55">Painel da barbearia</p>
        <nav className="mt-6 flex flex-col gap-2">
          <Link className="admin-link" href="/admin">Dashboard</Link><Link className="admin-link" href="/admin/servicos">Serviços</Link><Link className="admin-link" href="/admin/barbeiros">Barbeiros</Link><Link className="admin-link" href="/admin/horarios">Horários e bloqueios</Link><Link className="admin-link" href="/admin/configuracoes">Configurações do site</Link><Link className="admin-link" href="/">Ver site</Link>
        </nav>
      </aside>
      <main>{children}</main>
    </div>
  </div>
}
