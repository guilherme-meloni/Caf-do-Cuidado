'use client';

import React, { useState, useEffect } from 'react';
import { getLocalData, setLocalData } from '../utils/localStorage';
import Modal from '../components/Modal';
import PedidoCard from '../components/PedidoCard';
import ContatoCard from '../components/ContatoCard';
import WhatsappModal from '../components/WhatsappModal';
import SkeletonCard from '../components/SkeletonCard';
import FormPedido from '../components/FormPedido';
import FormContato from '../components/FormContato';
import { AnimatePresence, motion } from 'framer-motion';
import { LuPlus, LuCoffee, LuUsers, LuArchive } from 'react-icons/lu';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// --- Ícones Personalizados para a nova estética ---
const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 5V19M5 12H19" stroke="#f4e8d8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HomePage = () => {
    // ... (toda a lógica de estados e funções permanece a mesma)
    const [pedidos, setPedidos] = useState(() => getLocalData('pedidos') || []);
    const [contatos, setContatos] = useState(() => getLocalData('contatos') || []);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => { setLocalData('pedidos', pedidos); }, [pedidos]);
    useEffect(() => { setLocalData('contatos', contatos); }, [contatos]);
    useEffect(() => { setIsLoading(false); }, []);

    const [modalPedidoOpen, setModalPedidoOpen] = useState(false);
    const [modalContatoOpen, setModalContatoOpen] = useState(false);
    const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);
    const [historyModalOpen, setHistoryModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const [editPedido, setEditPedido] = useState(null);
    const [editContato, setEditContato] = useState(null);
    const [selectedContact, setSelectedContact] = useState(null);
    const [viewingHistoryFor, setViewingHistoryFor] = useState(null);

    const triggerHapticFeedback = () => { if (navigator?.vibrate) navigator.vibrate(50); };
    const generateUniqueId = () => `id_${new Date().getTime()}`;

    const openModal = (setter, item = null, editSetter) => {
        triggerHapticFeedback();
        if (editSetter) editSetter(item);
        setter(true);
    };

    const closeModal = (setter, editSetter) => {
        triggerHapticFeedback();
        setter(false);
        if (editSetter) editSetter(null);
    };

    const handleSalvarPedido = (formData) => {
        setIsSaving(true);
        const pedidoData = {
            nome: formData.nome.trim(),
            quantidade: parseFloat(formData.quantidade),
            doses: parseFloat(formData.doses),
            horario: formData.horario || null,
            tipoImagem: formData.tipoImagem
        };

        if (editPedido) {
            setPedidos(pedidos.map(p => p.id === editPedido.id ? { ...editPedido, ...pedidoData } : p));
        } else {
            const novoPedido = { ...pedidoData, id: generateUniqueId(), created_at: new Date().toISOString(), historico: [] };
            setPedidos([novoPedido, ...pedidos]);
        }
        
        setTimeout(() => {
            setIsSaving(false);
            closeModal(setModalPedidoOpen, setEditPedido);
        }, 500);
    };

    const handleServirPedido = (pedido) => {
        triggerHapticFeedback();
        if (pedido && pedido.quantidade >= pedido.doses) {
            const novaQtd = parseFloat((pedido.quantidade - pedido.doses).toFixed(2));
            const novoRegistro = { data: new Date().toISOString() };
            const historicoAtual = pedido.historico || [];
            setPedidos(pedidos.map(p => p.id === pedido.id ? { ...p, quantidade: novaQtd, historico: [...historicoAtual, novoRegistro] } : p));
        }
    };

    const handleApagarPedido = (pedido) => {
        triggerHapticFeedback();
        if (!confirm(`Tem certeza que deseja apagar o pedido "${pedido.nome}"?`)) return;
        setPedidos(pedidos.filter(p => p.id !== pedido.id));
    };

    const handleSalvarContato = (formData) => {
        setIsSaving(true);
        const contatoData = { nome: formData.nome.trim(), celular: formData.celular.trim() };

        if (editContato) {
            setContatos(contatos.map(c => c.id === editContato.id ? { ...editContato, ...contatoData } : c));
        } else {
            const novoContato = { ...contatoData, id: generateUniqueId(), created_at: new Date().toISOString() };
            setContatos([novoContato, ...contatos]);
        }
        
        setTimeout(() => {
            setIsSaving(false);
            closeModal(setModalContatoOpen, setEditContato);
        }, 500);
    };

    const handleApagarContato = (contato) => {
        triggerHapticFeedback();
        if (!confirm(`Tem certeza que deseja apagar o contato "${contato.nome}"?`)) return;
        setContatos(contatos.filter(c => c.id !== contato.id));
    };

    return (
        <>
            <main className="p-5 pb-32 font-sans min-h-screen">
                {/* Cabeçalho com a nova fonte serifada */}
                <header className="text-center my-8">
                    <h1 className="font-serif text-4xl font-bold text-coffee">Café do Cuidado</h1>
                    <p className="text-coffee/70 mt-1">Seu refúgio diário de bem-estar.</p>
                </header>

                {/* Seção de Pedidos */}
                <section>
                    <h2 className="font-serif text-2xl font-bold text-coffee mb-4 flex items-center gap-2">
                        <LuCoffee /> Pedidos de Hoje
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                        {isLoading ? <><SkeletonCard /><SkeletonCard /></> : (
                            <AnimatePresence>
                                {pedidos.map((p) => (
                                    <PedidoCard key={p.id} pedido={p} onServe={() => handleServirPedido(p)} onEdit={() => openModal(setModalPedidoOpen, p, setEditPedido)} onDelete={() => handleApagarPedido(p)} onViewHistory={() => openModal(setHistoryModalOpen, p, setViewingHistoryFor)} />
                                ))}
                            </AnimatePresence>
                        )}
                        {!isLoading && pedidos.length === 0 && 
                            <div className="text-center py-10 px-4 border-2 border-dashed border-coffee/20 rounded-2xl">
                                <LuArchive size={32} className="mx-auto text-coffee/30"/>
                                <p className="text-coffee/60 mt-2">Nenhum pedido anotado ainda.</p>
                                <p className="text-coffee/50 text-sm">Use o botão <span className="font-bold">+</span> para adicionar seu primeiro pedido.</p>
                            </div>
                        }
                    </div>
                </section>

                {/* Seção de Baristas */}
                <section className="mt-12">
                    <h2 className="font-serif text-2xl font-bold text-coffee mb-4 flex items-center gap-2">
                        <LuUsers /> Baristas
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                        {isLoading ? <><SkeletonCard /></> : (
                            <AnimatePresence>
                                {contatos.map((c) => (
                                    <ContatoCard key={c.id} contato={c} onEdit={() => openModal(setModalContatoOpen, c, setEditContato)} onDelete={() => handleApagarContato(c)} onWhatsappClick={() => openModal(setWhatsappModalOpen, c, setSelectedContact)} />
                                ))}
                            </AnimatePresence>
                        )}
                        {!isLoading && contatos.length === 0 && 
                             <div className="text-center py-10 px-4 border-2 border-dashed border-coffee/20 rounded-2xl">
                                <LuUsers size={32} className="mx-auto text-coffee/30"/>
                                <p className="text-coffee/60 mt-2">Nenhum barista na equipe.</p>
                                <p className="text-coffee/50 text-sm">Adicione um contato de confiança.</p>
                            </div>
                        }
                    </div>
                </section>
            </main>

            {/* Botão de Ação Flutuante (FAB) redesenhado */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
                 <motion.button whileTap={{ scale: 0.9 }} onClick={() => openModal(setModalContatoOpen, null, setEditContato)} className="bg-milk text-caramel p-3 rounded-full shadow-medium flex items-center justify-center">
                    <LuUsers size={22}/>
                </motion.button>
                <motion.button 
                    whileTap={{ scale: 0.95 }} 
                    whileHover={{ scale: 1.05 }}
                    onClick={() => openModal(setModalPedidoOpen, null, setEditPedido)} 
                    className="bg-caramel text-latte w-16 h-16 rounded-2xl flex items-center justify-center shadow-medium"
                >
                    <PlusIcon />
                </motion.button>
            </div>
            
            {/* ... (Modais permanecem os mesmos, mas herdarão o novo estilo de fundo) ... */}
            <AnimatePresence mode="wait">
                {modalPedidoOpen && (
                    <Modal key="pedido-modal" onClose={() => closeModal(setModalPedidoOpen, setEditPedido)}>
                        <FormPedido onSave={handleSalvarPedido} onClose={() => closeModal(setModalPedidoOpen, setEditPedido)} editPedido={editPedido} isSaving={isSaving} />
                    </Modal>
                )}
                {modalContatoOpen && (
                     <Modal key="contato-modal" onClose={() => closeModal(setModalContatoOpen, setEditContato)}>
                        <FormContato onSave={handleSalvarContato} onClose={() => closeModal(setModalContatoOpen, setEditContato)} editContato={editContato} isSaving={isSaving} />
                    </Modal>
                )}
                {whatsappModalOpen && (
                    <Modal key="whatsapp-modal" onClose={() => closeModal(setWhatsappModalOpen, setSelectedContact)}>
                        <WhatsappModal contato={selectedContact} onClose={() => closeModal(setWhatsappModalOpen, setSelectedContact)} />
                    </Modal>
                )}
                {historyModalOpen && (
                    <Modal key="history-modal" onClose={() => closeModal(setHistoryModalOpen, setViewingHistoryFor)}>
                        <div className="bg-milk rounded-t-2xl p-6 pt-12 relative w-full max-w-md mx-auto">
                            <div onClick={() => closeModal(setHistoryModalOpen, setViewingHistoryFor)} className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-coffee/20 rounded-full cursor-pointer" />
                            <h2 className="font-serif text-2xl font-bold text-center mb-1 text-caramel">Histórico de Doses</h2>
                            <p className="text-center text-coffee/80 mb-4 text-lg">{viewingHistoryFor?.nome}</p>
                            <div className="max-h-[50vh] overflow-y-auto space-y-2 pr-2">
                                {viewingHistoryFor?.historico && viewingHistoryFor.historico.length > 0 ? (
                                    viewingHistoryFor.historico.slice().reverse().map((reg, idx) => (
                                        <div key={idx} className="bg-latte/80 p-3 rounded-lg text-coffee text-center text-sm">
                                            Servido em: <span className="font-semibold">{format(new Date(reg.data), "dd 'de' MMMM, HH:mm'h'", { locale: ptBR })}</span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-coffee/60 text-center p-4">Nenhum registro encontrado.</p>
                                )}
                            </div>
                        </div>
                    </Modal>
                )}
            </AnimatePresence>
        </>
    );
};

export default HomePage;

