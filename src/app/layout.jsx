import './globals.css';
import { Lora, Nunito_Sans } from 'next/font/google';

// Configuração das fontes
const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
  weight: ['400', '700'],
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-nunito-sans',
  display: 'swap',
  weight: ['400', '600', '700'],
});

export const metadata = {
  title: 'Café do Cuidado',
  description: 'Seu assistente pessoal para gerenciar suas rotinas com um toque de aconchego.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${nunitoSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
      {/* Aplicando a cor de fundo e a fonte principal */}
      <body className="bg-latte bg-paper-texture font-sans text-coffee">
        {children}
      </body>
    </html>
  );
}