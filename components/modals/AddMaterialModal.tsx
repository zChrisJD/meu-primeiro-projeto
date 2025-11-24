import React, { useState, useEffect } from 'react';
import { CheckIcon } from '../icons/CheckIcon';
import { XIcon } from '../icons/XIcon';
import { Material } from '../../screens/Dashboard';
import { Button } from '../Button'; // Import Button component

interface AddMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (material: Omit<Material, 'kgEmEstoque'>) => void;
  materialToEdit?: Material | null;
}

export const AddMaterialModal: React.FC<AddMaterialModalProps> = ({ isOpen, onClose, onSave, materialToEdit }) => {
  const [descricao, setDescricao] = useState('');
  const [codigo, setCodigo] = useState('');
  const [valorCompra, setValorCompra] = useState('');
  const [valorVenda, setValorVenda] = useState('');
  const [codigoAutomatico, setCodigoAutomatico] = useState(true);

  const isEditing = !!materialToEdit;

  useEffect(() => {
    if (isEditing && materialToEdit) {
      setDescricao(materialToEdit.descricao);
      setCodigo(materialToEdit.codigo);
      setValorCompra(materialToEdit.valorCompra.toString());
      setValorVenda(materialToEdit.valorVenda.toString());
      setCodigoAutomatico(false);
    } else {
      setDescricao('');
      setCodigo('');
      setValorCompra('');
      setValorVenda('');
      setCodigoAutomatico(true);
    }
  }, [isOpen, isEditing, materialToEdit]);

  if (!isOpen) {
    return null;
  }

  const handleSave = () => {
    if (descricao && valorCompra && valorVenda) {
      const finalCodigo = isEditing ? codigo : (codigoAutomatico ? Math.floor(100 + Math.random() * 900).toString() : codigo);
      onSave({
        descricao,
        codigo: finalCodigo,
        valorCompra: parseFloat(valorCompra),
        valorVenda: parseFloat(valorVenda),
      });
      onClose();
    } else {
      alert('Preencha todos os campos obrigatórios.');
    }
  };

  const LabeledField = ({ label, children }: React.PropsWithChildren<{ label: string }>) => (
    <div>
        <label className="block text-slate-300 text-sm mb-1">{label}</label>
        {children}
    </div>
  );

  const inputClasses = "bg-slate-700 border border-slate-600 p-2 text-white w-full h-8 outline-none focus:ring-1 focus:ring-indigo-500 rounded-none";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 font-sans" onClick={onClose}>
      <div
        className="bg-slate-900 border border-slate-700 w-[500px] flex flex-col shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <header className="bg-gradient-to-b from-indigo-800 to-indigo-900 text-white p-3 flex justify-between items-center">
            <h2 className="text-lg font-semibold">{isEditing ? 'Editar Material' : 'Adicionar Novo Material'}</h2>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-indigo-700">
                <XIcon className="h-5 w-5" />
            </button>
        </header>

        <main className="p-6 text-white flex-1">
            <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                    <LabeledField label="Descrição">
                        <input type="text" value={descricao} onChange={e => setDescricao(e.target.value)} className="bg-slate-800 border-2 border-indigo-500 p-2 text-white w-full h-8 outline-none" />
                    </LabeledField>
                </div>
                <div className="col-span-1">
                    <LabeledField label="Código">
                        <input type="text" value={codigo} onChange={e => setCodigo(e.target.value)} disabled={isEditing || codigoAutomatico} className={`${inputClasses} disabled:bg-slate-800`} />
                    </LabeledField>
                </div>
            </div>

            {!isEditing && (
              <div className="mt-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" checked={codigoAutomatico} onChange={e => setCodigoAutomatico(e.target.checked)} className="form-checkbox h-4 w-4 text-indigo-500 bg-slate-700 border-slate-600 focus:ring-indigo-500" />
                      <span className="text-sm">Código Automático</span>
                  </label>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-4">
                 <div>
                    <LabeledField label="Valor de Compra">
                        <input type="number" value={valorCompra} onChange={e => setValorCompra(e.target.value)} className={inputClasses} />
                    </LabeledField>
                </div>
                 <div>
                    <LabeledField label="Valor de Venda">
                        <input type="number" value={valorVenda} onChange={e => setValorVenda(e.target.value)} className={inputClasses} />
                    </LabeledField>
                </div>
            </div>
        </main>
        <footer className="bg-slate-800 p-3 flex justify-end">
            <Button onClick={handleSave} variant="primary" icon={<CheckIcon />}>
                {isEditing ? 'Salvar Alterações' : 'Salvar Material'}
            </Button>
        </footer>
      </div>
    </div>
  );
};