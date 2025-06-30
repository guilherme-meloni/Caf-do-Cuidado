// src/components/FormPedido.jsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FormPedido = ({ onSave, onClose, editPedido, isSaving }) => {
  const [formData, setFormData] = useState({
    nome: '',
    quantidade: '',
    doses: '',
    horario: '',
    tipoImagem: 'coffee',
  });

  useEffect(() => {
    if (editPedido) {
      setFormData({
        nome: editPedido.nome || '',
        quantidade: editPedido.quantidade || '',
        doses: editPedido.doses || '',
        horario: editPedido.horario || '',
        tipoImagem: editPedido.tipoImagem || 'coffee',
      });
    }
  }, [editPedido]);

  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveClick = () => {
    // Validação simples
    const { nome, quantidade, doses } = formData;
    if (!nome.trim() || !quantidade || !doses) {
      alert('Por favor, preencha nome, quantidade e doses.');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="bg-milk rounded-t-2xl p-6 pt-12 relative w-full max-w-md mx-auto">
      {/* Puxador para indicar que é um bottom sheet arrastável */}
      <div
        onClick={onClose}
        className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-coffee/20 rounded-full cursor-pointer"
      />

      <h2 className="font-serif text-2xl font-bold text-center mb-4 text-caramel">
        {editPedido ? 'Editando Pedido' : 'Anotar Novo Pedido'}
      </h2>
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
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSaveClick}
          disabled={isSaving}
          className="w-full bg-caramel text-latte font-bold py-3 rounded-lg disabled:opacity-50 disabled:grayscale shadow-subtle"
        >
          {isSaving ? 'Salvando...' : 'Salvar Pedido'}
        </motion.button>
      </div>
    </div>
  );
};

export default FormPedido;