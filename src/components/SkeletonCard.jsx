// src/components/SkeletonCard.jsx

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Componente SkeletonCard.
 * Ele mostra um "esqueleto" ou "placeholder" de um card enquanto os dados reais
 * ainda estão sendo carregados. Isso melhora a experiência do usuário, pois ele vê
 * que algo está acontecendo, em vez de uma tela vazia.
 */
const SkeletonCard = () => {
  // A animação de "pulso" faz os elementos do esqueleto mudarem de opacidade,
  // criando um efeito visual que indica carregamento.
  const pulseAnimation = {
    opacity: [0.6, 1, 0.6], // A opacidade vai de 0.6 para 1 e de volta para 0.6
  };

  // A transição define como a animação se comporta.
  const pulseTransition = {
    duration: 1.5,       // A animação completa dura 1.5 segundos
    repeat: Infinity,    // Repete para sempre
    ease: "easeInOut", // Acelera e desacelera suavemente
  };

  return (
    // O container principal do card esqueleto.
    // Aplicamos a animação a cada elemento filho para que eles "pulsem" juntos.
    <div className="bg-surface rounded-2xl p-4 w-full h-[170px] border-l-4 border-surface-container">
      <div className="flex flex-row items-start justify-between">
        <div>
          {/* Linha que representa o título do card */}
          <motion.div 
            className="h-6 w-32 bg-surface-container rounded-md mb-4"
            animate={pulseAnimation}
            transition={pulseTransition}
          />
          {/* Container para as linhas de texto */}
          <div className="space-y-2">
            {/* Linha de texto 1 */}
            <motion.div 
              className="h-4 w-40 bg-surface-container rounded-md"
              animate={pulseAnimation}
              transition={pulseTransition}
            />
            {/* Linha de texto 2 */}
            <motion.div 
              className="h-4 w-48 bg-surface-container rounded-md"
              animate={pulseAnimation}
              transition={pulseTransition}
            />
            {/* Linha de texto 3 */}
            <motion.div 
              className="h-4 w-44 bg-surface-container rounded-md"
              animate={pulseAnimation}
              transition={pulseTransition}
            />
          </div>
        </div>
        {/* Círculo que representa um ícone ou avatar */}
        <motion.div 
          className="h-8 w-8 bg-surface-container rounded-full"
          animate={pulseAnimation}
          transition={pulseTransition}
        />
      </div>
      {/* Retângulo que representa um botão */}
      <motion.div 
        className="h-10 w-full bg-surface-container rounded-lg mt-4"
        animate={pulseAnimation}
        transition={pulseTransition}
      />
    </div>
  );
};

export default SkeletonCard;
