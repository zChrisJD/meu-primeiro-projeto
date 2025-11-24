import React, { useState } from 'react';
import { CheckIcon } from '../icons/CheckIcon';
import { XIcon } from '../icons/XIcon';
import { Button } from '../Button';

interface EmployeeData {
    nome: string;
    cargo: string;
    tipoPagamento: 'diarista' | 'semanal' | 'mensalista';
    valorPagamento: number;
    jornadaTrabalhoHoras: number;
    valorSabado: number;
}

interface AddEmployeeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (employee: EmployeeData) => void;
}

export const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({ isOpen, onClose, onSave }) => {
    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState('');
    const [tipoPagamento, setTipoPagamento] = useState<'diarista' | 'semanal' | 'mensalista'>('diarista');
    const [valorPagamento, setValorPagamento] = useState('');
    const [jornadaTrabalhoHoras, setJornadaTrabalhoHoras] = useState('8');
    const [valorSabado, setValorSabado] = useState('');


    if (!isOpen) return null;

    const handleSave = () => {
        if (nome.trim() && cargo.trim() && valorPagamento && jornadaTrabalhoHoras && valorSabado) {
            onSave({
                nome: nome.trim(),
                cargo: cargo.trim(),
                tipoPagamento,
                valorPagamento: parseFloat(valorPagamento),
                jornadaTrabalhoHoras: parseInt(jornadaTrabalhoHoras, 10),
                valorSabado: parseFloat(valorSabado),
            });
            // Reset state
            setNome('');
            setCargo('');
            setTipoPagamento('diarista');
            setValorPagamento('');
            setJornadaTrabalhoHoras('8');
            setValorSabado('');
            onClose();
        } else {
            alert("Preencha todos os campos.");
        }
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

    const inputClasses = "bg-slate-800 border border-slate-700 p-2 text-slate-200 text-sm w-full h-9 outline-none focus:ring-1 focus:ring-indigo-500 rounded-none";
    const selectClasses = `${inputClasses} appearance-none`;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 font-sans" onClick={onClose}>
            <div
                className="bg-slate-900 border border-slate-700 w-[500px] flex flex-col shadow-2xl"
                onClick={e => e.stopPropagation()}
            >
                <header className="bg-gradient-to-b from-indigo-800 to-indigo-900 text-white p-3 flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Cadastrar Funcionário</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-indigo-700">
                        <XIcon className="h-5 w-5" />
                    </button>
                </header>

                <main className="p-6 overflow-y-auto text-sm space-y-4 flex-1">
                    <LabeledField label="Nome Completo">
                        <input type="text" value={nome} onChange={e => setNome(e.target.value)} className="bg-slate-800 border-2 border-indigo-500 p-2 text-white w-full h-9 outline-none" />
                    </LabeledField>

                    <div className="grid grid-cols-2 gap-4">
                        <LabeledField label="Cargo">
                            <input type="text" value={cargo} onChange={e => setCargo(e.target.value)} className={inputClasses} />
                        </LabeledField>
                        <LabeledField label="Jornada Padrão (horas)">
                            <input type="number" value={jornadaTrabalhoHoras} onChange={e => setJornadaTrabalhoHoras(e.target.value)} className={inputClasses} />
                        </LabeledField>
                    </div>

                     <div className="grid grid-cols-2 gap-4">
                        <LabeledField label="Tipo de Pagamento">
                            <select value={tipoPagamento} onChange={e => setTipoPagamento(e.target.value as any)} className={selectClasses}>
                                <option value="diarista">Diarista</option>
                                <option value="semanal">Semanal</option>
                                <option value="mensalista">Mensalista</option>
                            </select>
                        </LabeledField>
                        <LabeledField label="Valor do Pagamento (R$)">
                            <input type="number" value={valorPagamento} onChange={e => setValorPagamento(e.target.value)} className={inputClasses} />
                        </LabeledField>
                    </div>
                    <LabeledField label="Valor do Sábado (R$)">
                        <input type="number" value={valorSabado} onChange={e => setValorSabado(e.target.value)} className={inputClasses} />
                    </LabeledField>
                </main>

                <footer className="bg-slate-800 p-3 flex justify-end">
                    <Button onClick={handleSave} variant="primary" icon={<CheckIcon />}>
                        Salvar Funcionário
                    </Button>
                </footer>
            </div>
        </div>
    );
};