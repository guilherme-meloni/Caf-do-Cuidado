// src/app/page.jsx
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
import { LuCoffee, LuUsers, LuArchive } from 'react-icons/lu';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// --- Ícone de Adicionar (Plus) Personalizado ---
// Um componente simples que retorna um SVG para o ícone de "+".
const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 5V19M5 12H19" stroke="#f4e8d8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// --- Componente Principal da Página ---
const HomePage = () => {
    // --- Estados da Aplicação ---
    // Usamos o Hook 'useState' para gerenciar os dados que mudam na nossa aplicação.

    // Estado para a lista de pedidos (medicamentos).
    // A função dentro do useState é a inicialização. Ela tenta carregar os dados do localStorage.
    const [pedidos, setPedidos] = useState(() => getLocalData('pedidos') || []);

    // Estado para a lista de contatos (baristas).
    const [contatos, setContatos] = useState(() => getLocalData('contatos') || []);

    // Estado para controlar se a página está carregando os dados iniciais.
    const [isLoading, setIsLoading] = useState(true);

    // Estados para controlar a abertura e fechamento dos modais (as janelinhas que sobem).
    const [modalPedidoOpen, setModalPedidoOpen] = useState(false);
    const [modalContatoOpen, setModalContatoOpen] = useState(false);
    const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);
    const [historyModalOpen, setHistoryModalOpen] = useState(false);

    // Estado para mostrar um feedback de "Salvando..." no botão do formulário.
    const [isSaving, setIsSaving] = useState(false);

    // Estados para saber qual item estamos editando ou visualizando.
    const [editPedido, setEditPedido] = useState(null); // Guarda o pedido que está sendo editado.
    const [editContato, setEditContato] = useState(null); // Guarda o contato que está sendo editado.
    const [selectedContact, setSelectedContact] = useState(null); // Guarda o contato para enviar WhatsApp.
    const [viewingHistoryFor, setViewingHistoryFor] = useState(null); // Guarda o pedido para ver o histórico.

    // --- Efeitos (useEffect) ---
    // useEffects são usados para executar "efeitos colaterais", como salvar dados ou buscar algo na internet.

    // Este efeito salva a lista de pedidos no localStorage sempre que ela for alterada.
    useEffect(() => {
        setLocalData('pedidos', pedidos);
    }, [pedidos]); // O array [pedidos] significa que o efeito só roda quando o estado 'pedidos' mudar.

    // Este efeito salva a lista de contatos no localStorage sempre que ela for alterada.
    useEffect(() => {
        setLocalData('contatos', contatos);
    }, [contatos]); // Roda quando o estado 'contatos' mudar.

    // Este efeito é para simular o fim do carregamento inicial da página.
    useEffect(() => {
        // Após o componente ser montado, definimos isLoading como false.
        setIsLoading(false);
    }, []); // O array vazio [] significa que este efeito roda apenas uma vez, quando o componente aparece na tela.

    // --- Funções Auxiliares ---

    /**
     * Função para gerar uma vibração tátil no celular, se o navegador suportar.
     * Isso melhora a experiência do usuário em dispositivos móveis.
     */
    function triggerHapticFeedback() {
        if (navigator?.vibrate) {
            navigator.vibrate(50); // Vibra por 50 milissegundos.
        }
    }

    /**
     * Função para gerar um ID único para novos itens (pedidos ou contatos).
     * Usa o tempo atual em milissegundos para garantir que o ID seja sempre diferente.
     */
    function generateUniqueId() {
        const timestamp = new Date().getTime();
        return `id_${timestamp}`;
    }

    /**
     * Função genérica para abrir um modal.
     * @param {Function} modalSetter - A função que altera o estado do modal (ex: setModalPedidoOpen).
     * @param {object | null} itemToEdit - O item a ser editado (se houver).
     * @param {Function} editSetter - A função que define qual item está em edição (ex: setEditPedido).
     */
    function openModal(modalSetter, itemToEdit, editSetter) {
        triggerHapticFeedback();
        // Se estamos abrindo para editar, guardamos o item no estado de edição.
        if (editSetter) {
            editSetter(itemToEdit);
        }
        // Abre o modal.
        modalSetter(true);
    }

    /**
     * Função genérica para fechar um modal.
     * @param {Function} modalSetter - A função que altera o estado do modal.
     * @param {Function} editSetter - A função que limpa o estado de edição.
     */
    function closeModal(modalSetter, editSetter) {
        triggerHapticFeedback();
        // Fecha o modal.
        modalSetter(false);
        // Se estávamos editando, limpamos o estado de edição para garantir que da próxima vez o formulário abra vazio.
        if (editSetter) {
            editSetter(null);
        }
    }

    // --- Funções de Manipulação de Dados ---

    /**
     * Salva um pedido (novo ou editado).
     * @param {object} formData - Os dados que vêm do formulário FormPedido.
     */
    function handleSalvarPedido(formData) {
        setIsSaving(true); // Ativa o estado de "salvando".

        // Monta o objeto do pedido com os dados do formulário.
        // .trim() remove espaços extras. parseFloat converte texto para número.
        const pedidoData = {
            nome: formData.nome.trim(),
            quantidade: parseFloat(formData.quantidade),
            doses: parseFloat(formData.doses),
            horario: formData.horario || null,
            tipoImagem: formData.tipoImagem
        };

        // Verificamos se estamos editando um pedido existente.
        if (editPedido) {
            // Se sim, percorremos a lista de pedidos.
            const pedidosAtualizados = pedidos.map(p => {
                // Se o pedido 'p' da lista for o mesmo que estamos editando...
                if (p.id === editPedido.id) {
                    // ...retornamos o pedido com os dados atualizados.
                    return { ...editPedido, ...pedidoData };
                } else {
                    // ...senão, retornamos o pedido como ele estava.
                    return p;
                }
            });
            setPedidos(pedidosAtualizados);
        } else {
            // Se for um novo pedido...
            // ...criamos um objeto completo para ele, com ID e data de criação.
            const novoPedido = {
                ...pedidoData,
                id: generateUniqueId(),
                created_at: new Date().toISOString(),
                historico: []
            };
            // Adicionamos o novo pedido no início da lista.
            setPedidos([novoPedido, ...pedidos]);
        }
        
        // Usamos setTimeout para simular o tempo de salvamento e dar um feedback visual.
        setTimeout(() => {
            setIsSaving(false); // Desativa o estado de "salvando".
            closeModal(setModalPedidoOpen, setEditPedido); // Fecha o modal.
        }, 500); // Meio segundo de espera.
    }

    /**
     * Registra que uma dose de um pedido foi "servida".
     * @param {object} pedido - O pedido que foi servido.
     */
    function handleServirPedido(pedido) {
        triggerHapticFeedback();
        // Verifica se o pedido existe e se a quantidade em estoque é suficiente.
        if (pedido && pedido.quantidade >= pedido.doses) {
            // Calcula a nova quantidade.
            const novaQuantidade = parseFloat((pedido.quantidade - pedido.doses).toFixed(2));
            // Cria um novo registro para o histórico.
            const novoRegistroHistorico = { data: new Date().toISOString() };
            // Pega o histórico antigo do pedido.
            const historicoAtual = pedido.historico || [];
            
            // Atualiza a lista de pedidos.
            const pedidosAtualizados = pedidos.map(p => {
                if (p.id === pedido.id) {
                    // Se for o pedido certo, atualiza a quantidade e o histórico.
                    return { ...p, quantidade: novaQuantidade, historico: [...historicoAtual, novoRegistroHistorico] };
                } else {
                    return p;
                }
            });
            setPedidos(pedidosAtualizados);
        }
    }

    /**
     * Apaga um pedido da lista.
     * @param {object} pedido - O pedido a ser apagado.
     */
    function handleApagarPedido(pedido) {
        triggerHapticFeedback();
        // Pede uma confirmação ao usuário antes de apagar.
        const confirmou = confirm(`Tem certeza que deseja apagar o pedido "${pedido.nome}"?`);
        if (confirmou) {
            // Se o usuário confirmou, filtramos a lista de pedidos, mantendo apenas os que têm ID diferente.
            const novaListaDePedidos = pedidos.filter(p => p.id !== pedido.id);
            setPedidos(novaListaDePedidos);
        }
    }

    /**
     * Salva um contato (novo ou editado).
     * @param {object} formData - Os dados que vêm do formulário FormContato.
     */
    function handleSalvarContato(formData) {
        setIsSaving(true);
        const contatoData = { 
            nome: formData.nome.trim(), 
            celular: formData.celular.trim() 
        };

        if (editContato) {
            // Se estiver editando, atualiza o contato na lista.
            const contatosAtualizados = contatos.map(c => 
                c.id === editContato.id ? { ...editContato, ...contatoData } : c
            );
            setContatos(contatosAtualizados);
        } else {
            // Se for novo, cria o objeto completo e adiciona no início da lista.
            const novoContato = { 
                ...contatoData, 
                id: generateUniqueId(), 
                created_at: new Date().toISOString() 
            };
            setContatos([novoContato, ...contatos]);
        }
        
        setTimeout(() => {
            setIsSaving(false);
            closeModal(setModalContatoOpen, setEditContato);
        }, 500);
    }

    /**
     * Apaga um contato da lista.
     * @param {object} contato - O contato a ser apagado.
     */
    function handleApagarContato(contato) {
        triggerHapticFeedback();
        if (confirm(`Tem certeza que deseja apagar o contato "${contato.nome}"?`)) {
            const novaListaDeContatos = contatos.filter(c => c.id !== contato.id);
            setContatos(novaListaDeContatos);
        }
    }

    // --- Renderização do Componente (JSX) ---
    return (
        <>
            <main className="p-5 pb-32 font-sans min-h-screen">
                {/* Cabeçalho da página */}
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
                        {/* Lógica de Exibição: ou mostra os skeletons de carregamento, ou os pedidos, ou a mensagem de lista vazia. */}
                        {isLoading ? (
                            <>
                                <SkeletonCard />
                                <SkeletonCard />
                            </>
                        ) : (
                            <AnimatePresence>
                                {pedidos.map((p) => (
                                    <PedidoCard 
                                        key={p.id} 
                                        pedido={p} 
                                        onServe={() => handleServirPedido(p)} 
                                        onEdit={() => openModal(setModalPedidoOpen, p, setEditPedido)} 
                                        onDelete={() => handleApagarPedido(p)} 
                                        onViewHistory={() => openModal(setHistoryModalOpen, p, setViewingHistoryFor)} 
                                    />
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

                {/* Seção de Baristas (Contatos) */}
                <section className="mt-12">
                    <h2 className="font-serif text-2xl font-bold text-coffee mb-4 flex items-center gap-2">
                        <LuUsers /> Baristas
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                        {isLoading ? (
                            <SkeletonCard />
                        ) : (
                            <AnimatePresence>
                                {contatos.map((c) => (
                                    <ContatoCard 
                                        key={c.id} 
                                        contato={c} 
                                        onEdit={() => openModal(setModalContatoOpen, c, setEditContato)} 
                                        onDelete={() => handleApagarContato(c)} 
                                        onWhatsappClick={() => openModal(setWhatsappModalOpen, c, setSelectedContact)} 
                                    />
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

            {/* Botões de Ação Flutuantes (FABs) */}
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
            
            {/* Seção de Modais */}
            {/* AnimatePresence garante que os modais tenham animação de saída. */}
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