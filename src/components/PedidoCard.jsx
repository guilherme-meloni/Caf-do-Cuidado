import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format, addDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { LuDroplet, LuCalendarClock, LuPackage, LuClipboardList, LuPencil, LuTrash2, LuLeaf } from 'react-icons/lu';

// --- Ícone de Ação com Efeito de Brilho ---
const ActionButton = ({ onClick, icon, label, className = '' }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.9 }}
    whileHover={{ scale: 1.1 }}
    className={`relative overflow-hidden p-2 rounded-full bg-latte/80 text-coffee/70 transition-colors hover:text-coffee ${className}`}
    aria-label={label}
  >
    {/* O gradiente que cria o brilho, animado no hover */}
    <motion.span 
      className="absolute inset-0 bg-iridescent-sheen bg-[200%_0]"
      whileHover={{ backgroundPosition: '-200% 0' }}
      transition={{ duration: 1, ease: 'linear', repeat: Infinity }}
    />
    <span className="relative z-10">{icon}</span>
  </motion.button>
);

const PedidoCard = ({ pedido, onServe, onEdit, onDelete, onViewHistory }) => {
    const [dataTermino, setDataTermino] = useState('');
    const diasRestantes = (pedido.doses > 0) ? Math.floor(pedido.quantidade / pedido.doses) : 0;
    const isLow = diasRestantes <= 3 && diasRestantes > 0;
    const isOutOfStock = pedido.quantidade <= 0;

    useEffect(() => {
        if (diasRestantes > 0) {
            const diasParaAdicionar = diasRestantes - 1;
            const dataCalculada = addDays(new Date(), diasParaAdicionar);
            setDataTermino(format(dataCalculada, "dd 'de' MMMM", { locale: ptBR }));
        }
    }, [diasRestantes]);

    const cardVariants = {
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', duration: 0.6, bounce: 0.4 } },
        exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
    };

    return (
        <motion.div variants={cardVariants} initial="hidden" animate="visible" exit="exit" className="relative">
            <div className={`bg-milk rounded-2xl p-4 flex flex-col shadow-subtle transition-all duration-300 ${isOutOfStock ? 'opacity-60' : ''}`}>
                
                {/* Ramo decorativo */}
                <LuLeaf className="absolute top-3 right-3 text-mint/30" size={24} />

                {/* Cabeçalho do Card */}
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 flex items-center justify-center bg-latte rounded-xl">
                        <LuDroplet size={24} className="text-caramel" />
                    </div>
                    <div>
                        <h2 className="font-serif text-xl font-bold text-coffee leading-tight">{pedido.nome}</h2>
                        {pedido.horario && <p className="text-sm text-coffee/70">Servir às: {pedido.horario}</p>}
                    </div>
                </div>

                {/* Informações de Estoque e Duração */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2">
                        <LuPackage size={16} className="text-coffee/50"/>
                        <div>
                            <span className="font-semibold text-coffee">{isOutOfStock ? "Esgotado" : `${pedido.quantidade} un.`}</span>
                            <span className="text-coffee/60"> / Estoque</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <LuCalendarClock size={16} className="text-coffee/50"/>
                        <div>
                            <span className={`font-semibold ${isLow ? 'text-rose' : 'text-coffee'}`}>{diasRestantes} dias</span>
                            <span className="text-coffee/60"> / Duração</span>
                        </div>
                    </div>
                </div>

                {/* Barra de Progresso */}
                <div className="w-full bg-latte rounded-full h-2 mb-4 overflow-hidden">
                    <motion.div 
                        className={`h-full rounded-full ${isLow ? 'bg-rose' : 'bg-mint'}`}
                        initial={{ width: '0%' }}
                        animate={{ width: `${isOutOfStock ? 0 : (pedido.quantidade / (pedido.doses * 10)) * 100}%` }} // Exemplo de cálculo
                        transition={{ type: 'spring', stiffness: 50, damping: 15 }}
                    />
                </div>

                {/* Ações do Card */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <ActionButton onClick={onViewHistory} icon={<LuClipboardList size={18}/>} label="Ver Histórico" />
                        <ActionButton onClick={onEdit} icon={<LuPencil size={18}/>} label="Editar" />
                        <ActionButton onClick={onDelete} icon={<LuTrash2 size={18}/>} label="Apagar" className="hover:text-rose"/>
                    </div>
                    <motion.button 
                        whileTap={{ scale: 0.95 }} 
                        onClick={onServe} 
                        disabled={isOutOfStock}
                        className="px-5 py-2.5 bg-caramel text-white font-bold rounded-xl text-sm shadow-sm transition-all duration-200 disabled:opacity-50 disabled:grayscale hover:bg-coffee"
                    >
                        Servir Dose
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default PedidoCard;