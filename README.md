# Nossa Finança

Aplicação privada de finanças para um casal, construída com Next.js, TypeScript, Tailwind CSS e Supabase. O núcleo inclui login, dashboard, transações, contas, gastos compartilhados e acerto do casal; os demais módulos têm navegação e estados vazios prontos para evolução.

## Instalação

1. Rode `npm install`.
2. Copie `.env.example` para `.env.local` e preencha URL e chave `anon` do Supabase.
3. No SQL Editor do Supabase, execute `supabase/migrations/001_initial_schema.sql`.
4. Rode `npm run dev` e acesse `http://localhost:3000`.

Sem as variáveis do Supabase, a interface abre em modo de prévia local. Nenhum dado dessa prévia é persistido. Com as variáveis configuradas, todas as rotas privadas exigem sessão válida.

## Configuração inicial do casal

Desative **Allow new users to sign up** em Authentication > Providers > Email. Crie os dois usuários manualmente em Authentication > Users. Depois crie um único registro em `households` e dois registros em `profiles`, usando os UUIDs dos usuários e os papéis `owner` e `partner`. A restrição única impede um terceiro perfil em qualquer desses papéis no mesmo domicílio. Defina `ALLOWED_EMAILS` como documentação operacional; a barreira efetiva para novos usuários é o cadastro público desativado no Supabase.

## Segurança

- RLS habilitado em todas as tabelas com dados pessoais; transações privadas só são visíveis ao responsável.
- Valores monetários são `bigint` em centavos e têm constraints de validade.
- Saldo de conta é recalculado por trigger após inserir, editar, pagar ou excluir logicamente transações.
- Parcelas têm índice único por grupo e número.
- Comprovantes ficam em bucket privado, limitados a 10 MB e tipos permitidos.
- Auditoria é append-only pela aplicação, gravada por triggers; usuários só podem consultar.
- Formulários usam Zod; React escapa texto por padrão. O cliente usa queries parametrizadas do Supabase, evitando SQL Injection.
- Para ações sensíveis em produção, aplique rate limiting no WAF/Vercel Firewall ou numa Edge Function. Não use `service_role` no navegador.

## Deploy na Vercel

Importe o repositório, configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`, selecione Next.js e faça o deploy. Cadastre a URL final em Authentication > URL Configuration no Supabase. Nunca envie `.env.local` ao Git.

## Implementado

- Design escuro, responsivo, sidebar móvel e dashboard com gráficos.
- Login por e-mail/senha e proteção de rotas quando o Supabase está configurado.
- Estrutura de transações, contas, cartões/faturas, parcelas, recorrências, categorias, orçamentos, metas, acertos, notificações, anexos e auditoria.
- RLS, constraints, índices, exclusão lógica, storage privado e gatilho de saldo.
- Validação do formulário principal e testes unitários do schema.

## Próximos passos

- Conectar as telas de módulos complementares ao CRUD real do Supabase.
- Implementar geração agendada de recorrências, PDFs/CSV e recuperação de senha.
- Adicionar testes E2E com um projeto Supabase de staging e rate limiting no ambiente de deploy.
- Criar função RPC transacional para parcelamentos e validação da soma das divisões compartilhadas.
