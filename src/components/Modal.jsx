// src/components/Modal.jsx

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Componente de Modal genérico.
 * Ele renderiza um fundo escuro e um painel que desliza de baixo para cima.
 * @param {object} props
 * @param {React.ReactNode} props.children - O conteúdo que será exibido dentro do modal.
 * @param {Function} props.onClose - A função que será chamada quando o usuário quiser fechar o modal (clicando no fundo).
 */
const Modal = ({ children, onClose }) => {
  // A estrutura do modal é dividida em duas partes:
  // 1. O 'backdrop': um fundo escuro que cobre a tela inteira para focar a atenção no modal.
  // 2. O 'panel': o container onde o conteúdo (children) realmente aparece.

  return (
    // O fundo escuro (backdrop)
    // Usamos motion.div para animar a aparição do fundo.
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-coffee/60 backdrop-blur-sm"
      initial={{ opacity: 0 }} // Começa invisível
      animate={{ opacity: 1 }} // Anima para visível
      exit={{ opacity: 0 }}    // Anima para invisível ao sair
      onClick={onClose} // Se o usuário clicar no fundo, a função onClose é chamada.
    >
      {/* O painel de conteúdo que desliza de baixo para cima */}
      <motion.div
        // Aqui, usamos e.stopPropagation() para evitar que um clique DENTRO do modal
        // se propague para o div de fundo. Sem isso, clicar no conteúdo fecharia o modal.
        onClick={(e) => e.stopPropagation()}
        className="w-full"
        // Animação de deslizamento
        initial={{ y: "100%" }} // Começa totalmente fora da tela, na parte de baixo
        animate={{ y: "0%" }}   // Anima para a posição inicial (sem deslizar)
        exit={{ y: "100%" }}     // Anima para baixo ao sair
        // A transição define a "física" da animação. 
        // 'spring' cria um efeito de mola, que é mais natural.
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      >
        {/* 'children' é uma propriedade especial no React. 
            Tudo que for colocado entre <Modal> e </Modal> será renderizado aqui. */}
        {children}
      </motion.div>
    </motion.div>
  );
};

export default Modal;
