// src/components/FormContato.jsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FormContato = ({ onSave, onClose, editContato, isSaving }) => {
  const [formData, setFormData] = useState({
    nome: '',
    celular: '',
  });

  useEffect(() => {
    if (editContato) {
      setFormData({
        nome: editContato.nome || '',
        celular: editContato.celular || '',
      });
    }
  }, [editContato]);

  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveClick = () => {
    const { nome, celular } = formData;
    if (!nome.trim() || !celular.trim()) {
      alert('Nome e celular são obrigatórios.');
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
        {editContato ? 'Editar Contato' : 'Adicionar Barista'}
      </h2>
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
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSaveClick}
          disabled={isSaving}
          className="w-full bg-caramel text-latte font-bold py-3 rounded-lg disabled:opacity-50 disabled:grayscale shadow-subtle"
        >
          {isSaving ? 'Salvando...' : 'Salvar Contato'}
        </motion.button>
      </div>
    </div>
  );
};

export default FormContato;