// src/components/FormPedido.jsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Componente de formulário para criar ou editar um "Pedido" (medicamento).
 * @param {object} props
 * @param {Function} props.onSave - Função a ser chamada para salvar o pedido.
 * @param {Function} props.onClose - Função para fechar o formulário/modal.
 * @param {object | null} props.editPedido - O objeto do pedido a ser editado. Se for null, é um novo pedido.
 * @param {boolean} props.isSaving - Indica se o processo de salvamento está em andamento.
 */
const FormPedido = ({ onSave, onClose, editPedido, isSaving }) => {
  // 'useState' é um Hook do React para criar variáveis de estado.
  // O estado 'formData' vai guardar todas as informações do formulário.
  const [formData, setFormData] = useState({
    nome: '',
    quantidade: '',
    doses: '',
    horario: '',
    tipoImagem: 'coffee',
  });

  // 'useEffect' é um Hook que executa código quando algo muda.
  // Aqui, usamos para preencher o formulário se estivermos no modo de edição.
  useEffect(() => {
    // Verificamos se a prop 'editPedido' foi passada.
    if (editPedido) {
      // Se sim, atualizamos o estado 'formData' com os dados do pedido a ser editado.
      setFormData({
        nome: editPedido.nome || '',
        quantidade: editPedido.quantidade || '',
        doses: editPedido.doses || '',
        horario: editPedido.horario || '',
        tipoImagem: editPedido.tipoImagem || 'coffee',
      });
    }
  }, [editPedido]); // O código dentro do useEffect só roda quando 'editPedido' muda.

  // Função para atualizar o estado quando o usuário digita em algum campo.
  function handleFormChange(event) {
    const fieldName = event.target.name; // Qual campo foi alterado? (ex: "nome")
    const fieldValue = event.target.value; // Qual o novo valor digitado?

    // Atualizamos o estado 'formData'.
    // Usamos o "spread operator" (...) para copiar os valores antigos
    // e depois sobrescrevemos apenas o campo que foi alterado.
    setFormData((dadosAnteriores) => ({
      ...dadosAnteriores,
      [fieldName]: fieldValue,
    }));
  }

  // Função chamada quando o usuário clica no botão de salvar.
  function handleSaveClick() {
    // Uma verificação simples para garantir que os campos principais não estão vazios.
    const nomeDoPedido = formData.nome;
    const quantidadeDoPedido = formData.quantidade;
    const dosesDoPedido = formData.doses;

    // Usamos .trim() para remover espaços em branco do início e do fim do nome.
    if (!nomeDoPedido.trim() || !quantidadeDoPedido || !dosesDoPedido) {
      // Se algum campo estiver faltando, mostramos um alerta para o usuário.
      alert('Por favor, preencha nome, quantidade e doses.');
      // E paramos a execução da função aqui.
      return;
    }

    // Adicionando um console.log para "debugar". É muito comum ver isso em código de iniciante.
    console.log("Dados que serão salvos:", formData);

    // Se a validação passou, chamamos a função 'onSave' que foi passada por props,
    // enviando os dados do formulário para o componente pai (a página principal).
    onSave(formData);
  }

  // Verificamos se estamos no modo de edição para mudar o título do formulário.
  const isEditing = editPedido ? true : false;

  return (
    <div className="bg-milk rounded-t-2xl p-6 pt-12 relative w-full max-w-md mx-auto">
      {/* Puxador para indicar que o modal pode ser fechado arrastando */}
      <div
        onClick={onClose}
        className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-coffee/20 rounded-full cursor-pointer"
      />

      {/* O título muda dependendo se estamos editando ou criando um novo pedido */}
      <h2 className="font-serif text-2xl font-bold text-center mb-4 text-caramel">
        {isEditing ? 'Editando Pedido' : 'Anotar Novo Pedido'}
      </h2>

      {/* O formulário em si */}
      <div className="space-y-4">
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleFormChange}
          placeholder="Nome (Ex: Expresso Duplo)"
          className="w-full p-3 bg-latte border-2 border-coffee/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-caramel text-coffee placeholder-coffee/60"
        />
        <input
          type="number"
          name="quantidade"
          value={formData.quantidade}
          onChange={handleFormChange}
          placeholder="Quantidade em estoque"
          className="w-full p-3 bg-latte border-2 border-coffee/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-caramel text-coffee placeholder-coffee/60"
        />
        <input
          type="number"
          name="doses"
          value={formData.doses}
          onChange={handleFormChange}
          placeholder="Doses por dia"
          className="w-full p-3 bg-latte border-2 border-coffee/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-caramel text-coffee placeholder-coffee/60"
        />
        <input
          type="time"
          name="horario"
          value={formData.horario}
          onChange={handleFormChange}
          className="w-full p-3 bg-latte border-2 border-coffee/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-caramel text-coffee placeholder-coffee/60"
        />
        <select
          name="tipoImagem"
          value={formData.tipoImagem}
          onChange={handleFormChange}
          className="w-full p-3 bg-latte border-2 border-coffee/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-caramel text-coffee"
        >
          <option value="coffee">Café</option>
          <option value="cup">Copo</option>
          <option value="bean">Grão</option>
        </select>
        
        {/* Botão de Salvar */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSaveClick}
          disabled={isSaving} // O botão fica desabilitado enquanto estiver salvando
          className="w-full bg-caramel text-latte font-bold py-3 rounded-lg disabled:opacity-50 disabled:grayscale shadow-subtle"
        >
          {/* O texto do botão muda se estiver salvando */}
          {isSaving ? 'Salvando...' : 'Salvar Pedido'}
        </motion.button>
      </div>
    </div>
  );
};

export default FormPedido;
