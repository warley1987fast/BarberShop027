import Link from 'next/link'
import { Scissors } from 'lucide-react'

export default function Header({ businessName = 'Barbearia Premium' }: { businessName?: string }) {
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-coal/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
      <Link href="/" className="flex items-center gap-3 font-black tracking-tight"><span className="rounded-2xl bg-gold p-2 text-coal"><Scissors size={20}/></span>{businessName}</Link>
      <nav className="hidden items-center gap-6 text-sm text-cream/75 md:flex">
        <a href="/#servicos" className="hover:text-gold">Serviços</a><a href="/#beneficios" className="hover:text-gold">Benefícios</a><a href="/#contato" className="hover:text-gold">Contato</a>
        <Link href="/login" className="hover:text-gold">Entrar</Link>
      </nav>
      <Link href="/agendar" className="btn-primary px-4 py-2 text-sm">Agendar</Link>
    </div>
  </header>
}
