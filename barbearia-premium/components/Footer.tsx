export default function Footer({ name = 'Barbearia Premium' }: { name?: string }) {
  return <footer className="border-t border-white/10 bg-black/30 px-4 py-10 text-center text-sm text-cream/60">
    <p className="font-semibold text-cream">{name}</p>
    <p className="mt-2">Atendimento premium, agendamento online e experiência profissional.</p>
  </footer>
}
