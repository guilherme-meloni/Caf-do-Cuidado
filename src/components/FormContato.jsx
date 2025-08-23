// src/components/FormContato.jsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Componente de formulário para adicionar ou editar um "Barista" (contato de emergência).
 * @param {object} props
 * @param {Function} props.onSave - Função a ser chamada para salvar o contato.
 * @param {Function} props.onClose - Função para fechar o formulário/modal.
 * @param {object | null} props.editContato - O objeto do contato a ser editado. Se for null, é um novo contato.
 * @param {boolean} props.isSaving - Indica se o processo de salvamento está em andamento.
 */
const FormContato = ({ onSave, onClose, editContato, isSaving }) => {
  // Criamos um estado para guardar os dados do formulário (nome e celular).
  const [formData, setFormData] = useState({
    nome: '',
    celular: '',
  });

  // Usamos o useEffect para preencher o formulário com os dados do contato
  // quando estivermos no modo de edição.
  useEffect(() => {
    // Se a prop 'editContato' existir...
    if (editContato) {
      // ...nós atualizamos o estado 'formData' com os dados desse contato.
      setFormData({
        nome: editContato.nome || '',
        celular: editContato.celular || '',
      });
    }
  }, [editContato]); // Isso só vai rodar quando a prop 'editContato' mudar.

  // Função que lida com as mudanças nos campos do formulário.
  function handleFormChange(e) {
    // Pegamos o nome do campo (ex: "nome") e o valor digitado pelo usuário.
    const nomeDoCampo = e.target.name;
    const valorDoCampo = e.target.value;

    // Atualizamos o estado. Copiamos os dados antigos e sobrescrevemos o campo que mudou.
    setFormData((dadosAnteriores) => ({
      ...dadosAnteriores,
      [nomeDoCampo]: valorDoCampo,
    }));
  }

  // Função chamada quando o botão de salvar é clicado.
  function handleSaveClick() {
    // Pegamos os dados do estado.
    const { nome, celular } = formData;

    // Fazemos uma validação simples para ver se os campos não estão vazios.
    // .trim() remove espaços em branco do começo e do fim.
    if (!nome.trim() || !celular.trim()) {
      alert('Nome e celular são obrigatórios.');
      return; // Para a execução da função.
    }

    // Se tudo estiver certo, chamamos a função onSave (que veio das props)
    // e passamos os dados do formulário para ela.
    onSave(formData);
  }

  // Uma variável simples para verificar se estamos editando ou não.
  // Usamos um ternário aqui: se 'editContato' existe, isEditing é true, senão é false.
  const isEditing = editContato ? true : false;

  return (
    <div className="bg-milk rounded-t-2xl p-6 pt-12 relative w-full max-w-md mx-auto">
      {/* Puxador cinza no topo do modal */}
      <div
        onClick={onClose}
        className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-coffee/20 rounded-full cursor-pointer"
      />

      {/* Título do formulário, que muda se estivermos editando */}
      <h2 className="font-serif text-2xl font-bold text-center mb-4 text-caramel">
        {isEditing ? 'Editar Contato' : 'Adicionar Barista'}
      </h2>

      {/* Inputs do formulário */}
      <div className="space-y-4">
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleFormChange}
          placeholder="Nome do Contato"
          className="w-full p-3 bg-latte border-2 border-coffee/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-caramel text-coffee placeholder-coffee/60"
        />
        <input
          type="tel"
          name="celular"
          value={formData.celular}
          onChange={handleFormChange}
          placeholder="Celular (Ex: 11987654321)"
          className="w-full p-3 bg-latte border-2 border-coffee/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-caramel text-coffee placeholder-coffee/60"
        />

        {/* Botão de Salvar */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSaveClick}
          disabled={isSaving} // Desabilitado enquanto salva
          className="w-full bg-caramel text-latte font-bold py-3 rounded-lg disabled:opacity-50 disabled:grayscale shadow-subtle"
        >
          {isSaving ? 'Salvando...' : 'Salvar Contato'}
        </motion.button>
      </div>
    </div>
  );
};

export default FormContato;
