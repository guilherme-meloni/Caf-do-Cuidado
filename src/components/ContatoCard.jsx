// src/components/ContatoCard.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { LuPhone, LuMessageSquare, LuPencil, LuTrash2 } from "react-icons/lu";

/**
 * Componente para um botão de ação pequeno e reutilizável dentro dos cards.
 * @param {object} props
 * @param {Function} props.onClick - A função a ser chamada quando o botão é clicado.
 * @param {React.ReactNode} props.icon - O ícone a ser exibido no botão.
 * @param {string} props.label - Um texto de acessibilidade para descrever a ação do botão.
 * @param {string} props.className - Classes CSS adicionais para estilização.
 */
const ActionButton = ({ onClick, icon, label, className = '' }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.9 }}      // Efeito de diminuir ao clicar
    whileHover={{ scale: 1.1 }}    // Efeito de aumentar ao passar o mouse
    className={`relative overflow-hidden p-2 rounded-full bg-latte/80 text-coffee/70 transition-colors hover:text-coffee ${className}`}
    aria-label={label} // Importante para acessibilidade, descreve o botão para leitores de tela
  >
    {/* Este span é um truque visual para criar um efeito de brilho que se move no hover */}
    <motion.span 
      className="absolute inset-0 bg-iridescent-sheen bg-[200%_0]"
      whileHover={{ backgroundPosition: '-200% 0' }}
      transition={{ duration: 1, ease: 'linear', repeat: Infinity }}
    />
    {/* O ícone fica em um span com z-index para garantir que apareça sobre o efeito de brilho */}
    <span className="relative z-10">{icon}</span>
  </motion.button>
);

/**
 * Componente para exibir as informações de um "Barista" (contato).
 * @param {object} props
 * @param {object} props.contato - O objeto com os dados do contato (nome, celular).
 * @param {Function} props.onEdit - Função para editar o contato.
 * @param {Function} props.onDelete - Função para apagar o contato.
 * @param {Function} props.onWhatsappClick - Função para abrir o modal de envio de WhatsApp.
 */
const ContatoCard = ({ contato, onEdit, onDelete, onWhatsappClick }) => {
    // A animação do card ao aparecer e desaparecer da tela.
    const cardAnimation = {
        initial: { opacity: 0, y: 20 },       // Posição inicial: invisível e um pouco para baixo
        animate: { opacity: 1, y: 0 },       // Posição final: visível e na posição normal
        exit: { opacity: 0, x: -50 },      // Ao sair: desliza para a esquerda e some
        transition: { type: 'spring', duration: 0.4 } // Tipo de animação
    };

    return (
        <motion.div
            {...cardAnimation} // Aplicando as animações definidas acima
            whileTap={{ scale: 0.98 }} // Efeito de clique no card inteiro
            className="bg-milk rounded-2xl p-4 shadow-subtle"
        >
            <div className="flex items-center justify-between">
                {/* Lado esquerdo com as informações do contato */}
                <div>
                    <h3 className="font-serif text-lg font-bold text-coffee">{contato.nome}</h3>
                    <p className="text-coffee/70 flex items-center gap-2 text-sm">
                        <LuPhone size={14} /> {contato.celular}
                    </p>
                </div>

                {/* Lado direito com os botões de ação */}
                <div className="flex items-center gap-1">
                    <ActionButton 
                        onClick={onWhatsappClick} 
                        icon={<LuMessageSquare size={18} />} 
                        label="Enviar WhatsApp" 
                        className="bg-mint/80 hover:text-mint" // Classe especial para o botão de WhatsApp
                    />
                    <ActionButton 
                        onClick={onEdit} 
                        icon={<LuPencil size={18}/>} 
                        label="Editar"
                    />
                    <ActionButton 
                        onClick={onDelete} 
                        icon={<LuTrash2 size={18}/>} 
                        label="Apagar" 
                        className="hover:text-rose" // Classe especial para o botão de apagar
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default ContatoCard;
