// src/app/layout.jsx

import './globals.css';
import { Lora, Nunito_Sans } from 'next/font/google';

// --- Configuração das Fontes ---
// O Next.js tem um sistema otimizado para carregar fontes do Google Fonts.
// Aqui, estamos importando e configurando duas fontes que vamos usar no projeto.

// A fonte 'Lora' é uma fonte serifada, que usaremos para títulos (efeito de cafeteria clássica).
const lora = Lora({
  subsets: ['latin'], // Subconjunto de caracteres (latino é o mais comum).
  variable: '--font-lora', // Isso cria uma variável CSS (--font-lora) que podemos usar no Tailwind.
  display: 'swap', // Melhora a performance de carregamento da fonte.
  weight: ['400', '700'], // Os pesos da fonte que vamos usar (400=Regular, 700=Bold).
});

// A fonte 'Nunito Sans' é uma fonte sem serifa, que usaremos para o corpo do texto (mais legível).
const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-nunito-sans', // Cria a variável CSS --font-nunito-sans.
  display: 'swap', 
  weight: ['400', '600', '700'], // Pesos: Regular, SemiBold e Bold.
});

// --- Metadados da Página ---
// Essas informações são importantes para SEO (Search Engine Optimization) e para como
// o link do site aparece quando compartilhado.
export const metadata = {
  title: 'Café do Cuidado',
  description: 'Seu assistente pessoal para gerenciar suas rotinas com um toque de aconchego.',
};

/**
 * Este é o Layout Raiz da aplicação. 
 * Todo o conteúdo de todas as páginas será envolvido por este componente.
 * É o lugar ideal para definir elementos globais como fontes, cor de fundo e o cabeçalho (head) do HTML.
 * @param {object} props
 * @param {React.ReactNode} props.children - Representa o conteúdo da página que está sendo renderizada.
 */
export default function RootLayout({ children }) {
  return (
    // A tag <html> é o elemento raiz de qualquer página HTML.
    // Adicionamos as variáveis das fontes como classes aqui, para que elas estejam disponíveis em todo o site.
    <html lang="pt-BR" className={`${lora.variable} ${nunitoSans.variable}`}>
      <head>
        {/* O favicon é o ícone que aparece na aba do navegador. */}
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
      
      {/* A tag <body> é onde todo o conteúdo visível da página fica. */}
      {/* Aplicamos classes do Tailwind CSS para definir a cor de fundo, a textura,
          a fonte padrão (sans-serif, que mapeamos para Nunito Sans no tailwind.config.js)
          e a cor do texto. */}
      <body className="bg-latte bg-paper-texture font-sans text-coffee">
        {/* A propriedade 'children' renderiza o conteúdo da página atual (por exemplo, page.jsx). */}
        {children}
      </body>
    </html>
  );
}
