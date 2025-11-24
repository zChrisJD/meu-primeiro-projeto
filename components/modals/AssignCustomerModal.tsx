import React, { useState } from 'react';
import { CheckIcon } from '../icons/CheckIcon';
import { PlusIcon } from '../icons/PlusIcon';
import { XIcon } from '../icons/XIcon';
import { Button } from '../Button';
import { Customer } from '../../screens/Dashboard';

interface AssignCustomerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAssign: (customerId: number) => void;
    onAddNew: () => void;
    customers: Customer[];
}

export const AssignCustomerModal: React.FC<AssignCustomerModalProps> = ({ isOpen, onClose, onAssign, onAddNew, customers }) => {
    const [search, setSearch] = useState('');
    const [selectedId, setSelectedId] = useState<number | null>(null);

    if (!isOpen) return null;

    const filteredCustomers = customers.filter(c =>
        c.nome.toLowerCase().includes(search.toLowerCase())
    );

    const handleAssign = () => {
        if (selectedId) {
            onAssign(selectedId);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 font-sans" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 w-[700px] h-[500px] flex flex-col shadow-2xl" onClick={e => e.stopPropagation()}>
                <header className="bg-gradient-to-b from-indigo-800 to-indigo-900 text-white p-3 flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Atribuir Cliente</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-indigo-700">
                        <XIcon className="h-5 w-5" />
                    </button>
                </header>

                <div className="p-4 flex items-end justify-between space-x-4 border-b border-slate-800">
                    <div className="flex-1">
                        <label className="text-sm text-slate-400">Consultar Cliente</label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-slate-800 border border-slate-600 p-2 w-full text-white h-10 outline-none focus:ring-1 focus:ring-indigo-500 rounded-none"
                            placeholder="Digite para buscar..."
                        />
                    </div>
                    <Button onClick={onAddNew} icon={<PlusIcon />}>Novo Cliente</Button>
                </div>

                <main className="flex-1 overflow-y-auto">
                    <div className="px-4 py-2 grid grid-cols-1 gap-4 bg-slate-800 font-bold border-b border-slate-700 text-sm sticky top-0">
                        <span>Nome</span>
                    </div>
                    <div>
                        {filteredCustomers.map(customer => (
                            <div
                                key={customer.id}
                                onClick={() => setSelectedId(customer.id)}
                                className={`px-4 py-3 grid grid-cols-1 gap-4 cursor-pointer border-b border-slate-800 text-sm ${selectedId === customer.id ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
                            >
                                <span>{customer.nome}</span>
                            </div>
                        ))}
                    </div>
                </main>

                <footer className="bg-slate-800 p-3 flex justify-end">
                    <Button onClick={handleAssign} disabled={!selectedId} variant="primary" icon={<CheckIcon />}>
                        Atribuir Cliente Selecionado
                    </Button>
                </footer>
            </div>
        </div>
    );
};