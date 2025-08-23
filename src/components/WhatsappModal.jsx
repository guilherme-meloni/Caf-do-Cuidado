// src/components/WhatsappModal.jsx

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Componente para o conteúdo do Modal de envio de mensagem do WhatsApp.
 * @param {object} props
 * @param {object} props.contato - O objeto do contato para quem a mensagem será enviada.
 * @param {Function} props.onClose - Função para fechar o modal.
 */
const WhatsappModal = ({ contato, onClose }) => {
    // Criamos um estado para guardar a mensagem que o usuário vai digitar.
    // O estado inicial é uma string vazia.
    const [message, setMessage] = useState('');

    // useEffect é um Hook do React que executa um código quando certas coisas mudam.
    // Neste caso, queremos definir uma mensagem padrão assim que o componente recebe um contato.
    useEffect(() => {
        // Verificamos se o objeto 'contato' existe.
        if (contato) {
            // Criamos uma mensagem amigável e personalizada com o nome do contato.
            const initialMessage = `Olá, ${contato.nome}! Preciso da sua ajuda com um dos meus 'pedidos'.`;
            // Atualizamos o estado 'message' com essa mensagem inicial.
            setMessage(initialMessage);
        }
    }, [contato]); // Este array [contato] diz ao useEffect para rodar apenas quando a prop 'contato' mudar.

    // Esta é a função que será chamada quando o usuário clicar no botão de enviar.
    function handleSend() {
        // Verificamos se temos um contato e se a mensagem não está vazia.
        if (!contato || !message) {
            // Se não tivermos, simplesmente não fazemos nada.
            return;
        }
        
        // Pegamos o número de celular do contato e limpamos ele, removendo tudo que não for número.
        // Por exemplo, (11) 98888-7777 vira 11988887777.
        const numeroLimpo = contato.celular.replace(/\D/g, '');

        // A URL do WhatsApp precisa que a mensagem seja "codificada".
        // Isso transforma caracteres especiais (como espaços e acentos) em um formato que a URL entende.
        const mensagemCodificada = encodeURIComponent(message);

        // Montamos a URL final do WhatsApp.
        // O formato é https://wa.me/CODIGOPAIS+DDD+NUMERO?text=SUA_MENSAGEM
        const url = `https://wa.me/55${numeroLimpo}?text=${mensagemCodificada}`;
        
        // Abrimos a URL do WhatsApp em uma nova aba do navegador.
        window.open(url, '_blank');

        // Depois de tentar enviar, chamamos a função onClose para fechar o modal.
        onClose();
    };

    // O JSX que descreve a aparência do nosso componente.
    return (
        <div className="bg-surface-container-high rounded-t-2xl p-6 pt-12 relative w-full max-w-md mx-auto">
            {/* Este é o "puxador" cinza no topo, para dar a ideia de que o modal pode ser arrastado. */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-outline-variant rounded-full" />
            
            <h2 className="text-2xl font-bold text-center mb-2 text-tertiary">Enviar Mensagem</h2>
            <p className="text-center text-on-surface-variant mb-4">
                Para: <span className="font-bold text-on-surface">{contato?.nome}</span>
            </p>
            
            {/* A caixa de texto (textarea) para o usuário editar a mensagem. */}
            <textarea
                value={message} // O valor do textarea é controlado pelo nosso estado 'message'.
                onChange={(e) => setMessage(e.target.value)} // Quando o usuário digita, atualizamos o estado.
                rows="4"
                className="w-full p-3 bg-surface border-2 border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-tertiary text-on-surface"
            ></textarea>

            {/* O botão para enviar a mensagem. */}
            <motion.button 
                whileTap={{ scale: 0.98 }} // Efeito de clique do Framer Motion.
                onClick={handleSend} // Chama nossa função de envio ao ser clicado.
                className="mt-4 w-full bg-tertiary text-on-tertiary font-bold py-3 rounded-lg"
            >
                Enviar via WhatsApp
            </motion.button>
        </div>
    );
};

export default WhatsappModal;
