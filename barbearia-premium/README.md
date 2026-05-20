# Barbearia Premium - Next.js + Supabase

Projeto completo para barbearia com visual premium, cadastro/login, agendamento online, área do cliente e Admin Hub.

## Tecnologias

- Next.js App Router
- React
- Tailwind CSS
- Supabase Auth, Database e RLS
- TypeScript

## Como instalar

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra `http://localhost:3000`.

## Configurar Supabase

1. Crie um projeto no Supabase.
2. Copie a `Project URL` e a `anon public key`.
3. Preencha `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. No Supabase, abra **SQL Editor**.
5. Rode primeiro `supabase/schema.sql`.
6. Rode depois `supabase/seed.sql`.

## Criar um administrador

1. Cadastre um usuário normalmente pelo site em `/cadastro`.
2. No Supabase, vá em **Table Editor > profiles**.
3. Encontre esse usuário e altere `role` de `client` para `admin`.
4. Entre pelo `/login`.
5. Acesse `/admin`.

Atenção: o projeto usa RLS. Usuário comum não acessa `/admin` e também não consegue alterar serviços, preços, barbeiros, horários ou configurações.

## Como alterar preços pelo Admin Hub

Acesse `/admin/servicos`. Lá você pode criar, excluir e ativar/desativar serviços. A base já está preparada para nome, descrição, preço, duração, destaque e ordem de exibição.

## Como alterar horários

Os horários padrão estão na tabela `business_hours`:

- Domingo: fechado
- Segunda a sexta: 09:00 às 19:00
- Sábado: 09:00 às 17:00

Você pode editar diretamente no Supabase ou expandir a tela `/admin/horarios`.

## Como bloquear horários

Acesse `/admin/horarios` e crie bloqueios em `blocked_times` informando:

- motivo
- data
- hora inicial
- hora final
- barbeiro opcional

Se `barber_id` ficar vazio/nulo, o bloqueio vale para todos.

## Agendamento e conflito de horário

A tela `/agendar` gera horários em intervalos de 30 minutos e considera:

- serviço escolhido
- duração do serviço
- barbeiro escolhido
- dia fechado
- horário passado no dia atual
- agendamentos já existentes
- bloqueios manuais

Além disso, o banco possui:

- índice único para impedir dois agendamentos ativos no mesmo barbeiro, data e hora;
- trigger `prevent_appointment_overlap` para impedir sobreposição considerando duração do serviço;
- bloqueio no banco para horários bloqueados pelo admin.

## Publicar no Netlify

1. Envie o projeto para um repositório GitHub.
2. No Netlify, escolha **Add new site > Import an existing project**.
3. Build command: `npm run build`.
4. Publish directory: `.next`.
5. Configure as variáveis de ambiente no painel do Netlify.
6. Use o plugin oficial Next.js se o Netlify solicitar.

## Publicar no Vercel

1. Envie o projeto para GitHub.
2. Importe na Vercel.
3. Configure as variáveis de ambiente.
4. Deploy.

## Publicar no Render

1. Crie um Web Service.
2. Build command: `npm install && npm run build`.
3. Start command: `npm run start`.
4. Configure as variáveis de ambiente.

## Segurança

- Nunca coloque a `service_role key` no frontend.
- Use apenas `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- As políticas RLS protegem clientes, admin, agendamentos e configurações.
- Admin é definido pelo campo `role` na tabela `profiles`.

## Estrutura

```txt
app/
components/
lib/
supabase/schema.sql
supabase/seed.sql
README.md
.env.example
package.json
```
