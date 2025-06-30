import React from 'react';
import { motion } from 'framer-motion';
import { LuPhone, LuMessageSquare, LuPencil, LuTrash2 } from "react-icons/lu";

// Reutilizando o ActionButton do PedidoCard para consistência
const ActionButton = ({ onClick, icon, label, className = '' }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.9 }}
    whileHover={{ scale: 1.1 }}
    className={`relative overflow-hidden p-2 rounded-full bg-latte/80 text-coffee/70 transition-colors hover:text-coffee ${className}`}
    aria-label={label}
  >
    <motion.span 
      className="absolute inset-0 bg-iridescent-sheen bg-[200%_0]"
      whileHover={{ backgroundPosition: '-200% 0' }}
      transition={{ duration: 1, ease: 'linear', repeat: Infinity }}
    />
    <span className="relative z-10">{icon}</span>
  </motion.button>
);

const ContatoCard = ({ contato, onEdit, onDelete, onWhatsappClick }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: 'spring', duration: 0.4 }}
            whileTap={{ scale: 0.98 }}
            className="bg-milk rounded-2xl p-4 shadow-subtle"
        >
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-serif text-lg font-bold text-coffee">{contato.nome}</h3>
                    <p className="text-coffee/70 flex items-center gap-2 text-sm"><LuPhone size={14} /> {contato.celular}</p>
                </div>
                <div className="flex items-center gap-1">
                    <ActionButton onClick={onWhatsappClick} icon={<LuMessageSquare size={18} />} label="Enviar WhatsApp" className="bg-mint/80 hover:text-mint"/>
                    <ActionButton onClick={onEdit} icon={<LuPencil size={18}/>} label="Editar" />
                    <ActionButton onClick={onDelete} icon={<LuTrash2 size={18}/>} label="Apagar" className="hover:text-rose"/>
                </div>
            </div>
        </motion.div>
    );
};

export default ContatoCard;