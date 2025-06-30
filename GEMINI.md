# Contexto do Projeto: Café do Cuidado

Olá, Gemini! Este arquivo contém todas as regras e o contexto para o projeto "Café do Cuidado". Por favor, siga estas diretrizes em todas as suas respostas e gerações de código.

## 1. Contexto de Negócio e Tom

- **Nome do Projeto:** Café do Cuidado
- **Objetivo Principal:** Um PWA (Progressive Web App) para gerenciamento de horários e estoque de medicamentos.
- **A Metáfora Central:** O aplicativo utiliza uma metáfora de **cafeteria aconchegante** para tornar a experiência de cuidar da saúde menos clínica e mais acolhedora.
  - **Medicamentos** são chamados de **"Pedidos"**.
  - **Tomar uma dose** é referido como **"Servir"** o pedido.
  - **Cuidadores ou contatos de emergência** são os **"Baristas"**.
- **Tom da Linguagem:** A comunicação deve ser sempre amigável, calma e positiva. Use termos da nossa metáfora sempre que possível.

## 2. Stack Tecnológico

- **Framework:** Next.js 14+ (usando o App Router)
- **Linguagem:** JavaScript (React com JSX)
- **Estilização:** Tailwind CSS (abordagem utility-first).
- **Banco de Dados e Backend:** Supabase (usamos para o banco de dados PostgreSQL, autenticação e Edge Functions).
- **Cliente Supabase:** `supabase-js`
- **Notificações Push:** OneSignal
- **Animações:** Framer Motion
- **Manipulação de Datas:** `date-fns` (sempre com o locale `pt-BR`).
- **Deploy:** Cloudflare Pages

## 3. Padrões e Regras de Código

### Nomenclatura

- **Componentes:** `PascalCase` (ex: `PedidoCard.jsx`, `WhatsappModal.jsx`).
- **Arquivos:** `kebab-case` para utilitários ou configurações (ex: `local-storage.js`).
- **Funções e Variáveis:** `camelCase` (ex: `handleSalvarPedido`, `isSaving`).
- **Classes CSS:** Não aplicável, usamos exclusivamente classes de utilitários do Tailwind CSS.

### Formatação (Prettier)

O código deve seguir um padrão consistente. Use estas regras (equivalente a um arquivo `.prettierrc`):

```json
{
  "semi": true,
  "singleQuote": true,
  "jsxSingleQuote": false,
  "trailingComma": "es5",
  "printWidth": 80,
  "tabWidth": 2,
  "arrowParens": "always"
}
```

### Arquitetura

- **Estrutura de Pastas:**
  - `src/app/`: Páginas principais (App Router).
  - `src/components/`: Componentes React reutilizáveis.
  - `src/utils/`: Funções utilitárias (ex: `localStorage.js`, `supabaseClient.js`).
- **Gerenciamento de Estado:**
  - Para estado local de componentes, use `useState` e `useEffect`.
  - Para dados persistentes do lado do cliente (não-críticos), use `localStorage` através dos helpers em `src/utils/localStorage.js`.
  - **Fonte da Verdade** para dados críticos (`pedidos`, `histórico`) é sempre o **Supabase**. Sempre busque e atualize os dados no Supabase após uma ação.
- **Componentes:** Todos os componentes interativos devem usar a diretiva `'use client';` no topo do arquivo.

## 4. Instruções de Geração de Código

- **Componentes React:** Sempre crie componentes funcionais usando Hooks. Evite componentes de classe.
- **Estilização:** **NUNCA** use CSS inline (`style={{}}`) ou arquivos `.css` separados. **SEMPRE** use as classes de utilitários do Tailwind CSS. Para cores, use as variáveis definidas no `tailwind.config.js` (ex: `bg-primary`, `text-on-surface`).
- **Interações com Supabase:** Para qualquer operação de banco de dados (SELECT, INSERT, UPDATE, DELETE), use o cliente `supabase-js` importado de `src/utils/supabaseClient.js`.
- **Animações:** Para animações de entrada/saída ou de interação, utilize a biblioteca `framer-motion`, especialmente os componentes `<AnimatePresence>` e `<motion.div>`.
- **Datas e Horas:** Para formatar qualquer data ou hora para exibição, **SEMPRE** use a biblioteca `date-fns` com o `locale: ptBR`. Exemplo: `format(new Date(), "dd 'de' MMMM, HH:mm'h'", { locale: ptBR })`.

## 5. Dicas de Interação (Para o Usuário)

- **Seja Específico:** Ao me pedir para criar algo, detalhe o máximo possível usando o nosso vocabulário.
  - ❌ **Ruim:** "crie um modal"
  - ✅ **Bom:** "crie um componente de modal em React usando Tailwind CSS para a seção 'Adicionar Barista', contendo os inputs 'nome' e 'celular' e um botão de salvar"
- **Use `@` para Focar em Arquivos:** Se sua pergunta for sobre um arquivo específico, mencione-o.
  - Ex: "No arquivo `@/src/app/page.jsx`, como posso refatorar a função `handleSalvarPedido` para..."
- **Use `/memory` para Verificar o Contexto:**
  - `/memory show`: Use este comando se quiser verificar se eu li e entendi o conteúdo deste arquivo `GEMINI.md`.
  - `/memory refresh`: Use se você fizer alguma alteração neste arquivo e quiser que eu a releia imediatamente.

