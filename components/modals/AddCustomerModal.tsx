import React, { useState } from 'react';
import { CheckIcon } from '../icons/CheckIcon';
import { XIcon } from '../icons/XIcon';
import { Button } from '../Button';

interface AddCustomerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (customerName: string) => void;
}

const initialFormData = {
    nome: '',
    tabelaPreco: 'Tabela Padrão',
    apelido: '',
    tipo: 'Física',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: '',
    telefone: '',
    telefone2: '',
    referencia: '',
    pix: '',
    banco: '',
    tipoConta: '',
    agencia: '',
    conta: '',
    cpf: '',
    cnpj: '',
    obs: '',
};

type LabeledFieldProps = React.PropsWithChildren<{
    label: string;
    className?: string;
}>;

const LabeledField = ({ label, className = '', children }: LabeledFieldProps) => (
    <div className={className}>
        <label className="block text-slate-400 text-sm mb-1">{label}</label>
        {children}
    </div>
);

export const AddCustomerModal: React.FC<AddCustomerModalProps> = ({ isOpen, onClose, onSave }) => {
    const [formData, setFormData] = useState(initialFormData);

    if (!isOpen) return null;

    const handleSave = () => {
        if (formData.nome.trim()) {
            onSave(formData.nome.trim());
            setFormData(initialFormData); // Reset form
            onClose();
        } else {
            alert("O campo Nome é obrigatório.");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const inputClasses = "bg-slate-800 border border-slate-700 p-2 text-slate-200 text-sm w-full h-9 outline-none focus:ring-1 focus:ring-indigo-500 rounded-none";
    const selectClasses = `${inputClasses} appearance-none`;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 font-sans" onClick={onClose}>
            <div
                className="bg-slate-900 border border-slate-700 w-[900px] max-w-[95vw] max-h-[95vh] flex flex-col shadow-2xl"
                onClick={e => e.stopPropagation()}
            >
                <header className="bg-gradient-to-b from-indigo-800 to-indigo-900 text-white p-3 flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Cadastrar Cliente / Fornecedor</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-indigo-700">
                        <XIcon className="h-5 w-5" />
                    </button>
                </header>

                <main className="p-6 overflow-y-auto text-sm space-y-4 flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-8 gap-x-4 gap-y-3">
                        <LabeledField label="Nome" className="md:col-span-3">
                            <input type="text" name="nome" value={formData.nome} onChange={handleChange} className="bg-slate-800 border-2 border-indigo-500 p-2 text-white w-full h-9 outline-none" />
                        </LabeledField>
                        <LabeledField label="Tabela de Preço" className="md:col-span-2">
                             <select name="tabelaPreco" value={formData.tabelaPreco} onChange={handleChange} className={selectClasses}>
                                <option>Tabela Padrão</option>
                             </select>
                        </LabeledField>
                        <LabeledField label="Apelido" className="md:col-span-2">
                            <input type="text" name="apelido" value={formData.apelido} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Tipo" className="md:col-span-1">
                            <select name="tipo" value={formData.tipo} onChange={handleChange} className={selectClasses}>
                                <option>Física</option>
                                <option>Jurídica</option>
                            </select>
                        </LabeledField>

                        <LabeledField label="CEP" className="md:col-span-2">
                            <input type="text" name="cep" value={formData.cep} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Logradouro" className="md:col-span-4">
                            <input type="text" name="logradouro" value={formData.logradouro} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Número" className="md:col-span-2">
                            <input type="text" name="numero" value={formData.numero} onChange={handleChange} className={inputClasses} />
                        </LabeledField>

                        <LabeledField label="Complemento" className="md:col-span-2">
                            <input type="text" name="complemento" value={formData.complemento} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Bairro" className="md:col-span-2">
                            <input type="text" name="bairro" value={formData.bairro} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Cidade" className="md:col-span-3">
                            <input type="text" name="cidade" value={formData.cidade} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="UF" className="md:col-span-1">
                            <input type="text" name="uf" value={formData.uf} onChange={handleChange} className={inputClasses} />
                        </LabeledField>

                        <LabeledField label="Telefone" className="md:col-span-2">
                            <input type="text" name="telefone" value={formData.telefone} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Telefone 2" className="md:col-span-2">
                            <input type="text" name="telefone2" value={formData.telefone2} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Referência" className="md:col-span-2">
                            <input type="text" name="referencia" value={formData.referencia} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="PIX" className="md:col-span-2">
                            <input type="text" name="pix" value={formData.pix} onChange={handleChange} className={inputClasses} />
                        </LabeledField>

                        <LabeledField label="Banco" className="md:col-span-2">
                            <input type="text" name="banco" value={formData.banco} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Tipo de conta" className="md:col-span-2">
                            <input type="text" name="tipoConta" value={formData.tipoConta} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Agência" className="md:col-span-2">
                            <input type="text" name="agencia" value={formData.agencia} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Conta" className="md:col-span-2">
                            <input type="text" name="conta" value={formData.conta} onChange={handleChange} className={inputClasses} />
                        </LabeledField>

                        <LabeledField label="CPF" className="md:col-span-4">
                            <input type="text" name="cpf" value={formData.cpf} onChange={handleChange} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="CNPJ" className="md:col-span-4">
                            <input type="text" name="cnpj" value={formData.cnpj} onChange={handleChange} className={inputClasses} />
                        </LabeledField>

                        <LabeledField label="OBS." className="md:col-span-8">
                             <textarea name="obs" value={formData.obs} onChange={handleChange} rows={3} className={`w-full ${inputClasses} h-auto`} />
                        </LabeledField>
                    </div>
                </main>

                <footer className="bg-slate-800 p-3 flex justify-end">
                    <Button onClick={handleSave} variant="primary" icon={<CheckIcon />}>
                        Salvar Cliente
                    </Button>
                </footer>
            </div>
        </div>
    );
};