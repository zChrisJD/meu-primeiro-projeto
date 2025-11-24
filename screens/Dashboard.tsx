import React, { useState, useRef, KeyboardEvent } from 'react';

// --- MODALS ---
import { AssignCustomerModal } from '../components/modals/AssignCustomerModal';
import { AddCustomerModal } from '../components/modals/AddCustomerModal';
import { AddMaterialModal } from '../components/modals/AddMaterialModal';
import { AddEmployeeModal } from '../components/modals/AddEmployeeModal';

import { Button } from '../components/Button';

// --- ICONS ---
import { BellIcon } from '../components/icons/BellIcon';
import { LockIcon } from '../components/icons/LockIcon';
import { XIcon } from '../components/icons/XIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import { CheckIcon } from '../components/icons/CheckIcon';
import { PencilIcon } from '../components/icons/PencilIcon';
import { ShoppingCartIcon } from '../components/icons/ShoppingCartIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { TrashIcon } from '../components/icons/TrashIcon';
import { TruckIcon } from '../components/icons/TruckIcon';
import { ScaleIcon } from '../components/icons/ScaleIcon';
import { CashHandIcon } from '../components/icons/CashHandIcon';
import { DocumentDownloadIcon } from '../components/icons/DocumentDownloadIcon';
import { BoxIcon } from '../components/icons/BoxIcon';
import { TableIcon } from '../components/icons/TableIcon';
import { OfficeBuildingIcon } from '../components/icons/OfficeBuildingIcon';
import { PrinterIcon } from '../components/icons/PrinterIcon';
import { DocumentReportIcon } from '../components/icons/DocumentReportIcon';
import { UserGroupIcon } from '../components/icons/UserGroupIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { UserDocumentIcon } from '../components/icons/UserDocumentIcon';
import { ClockDollarIcon } from '../components/icons/ClockDollarIcon';
import { CashRegisterIcon } from '../components/icons/CashRegisterIcon';
import { UserCheckIcon } from '../components/icons/UserCheckIcon';
import { ChartPieIcon } from '../components/icons/ChartPieIcon';
import { ClipboardListCheckIcon } from '../components/icons/ClipboardListCheckIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';

// --- TYPES ---
interface Item { material: string; valorKg: number; peso: number; }
interface Pedido { id: number; clienteId: number | null; itens: Item[]; valorTotal: number; data: string; }
export interface Material { codigo: string; descricao: string; kgEmEstoque: number; valorCompra: number; valorVenda: number; }
export interface Customer { id: number; nome: string; }
interface SpecialPrice { id: number; customerId: number; materialCodigo: string; price: number; }
interface Employee { id: number; nome: string; cargo: string; tipoPagamento: 'diarista' | 'semanal' | 'mensalista'; valorPagamento: number; jornadaTrabalhoHoras: number; valorSabado: number; }
interface PontoRegistro { id: string; data: string; entrada: string; saida: string; }
interface PontoRecord { employeeId: number; registros: PontoRegistro[]; }
interface Deduction { id: number; employeeId: number; weekStartDate: string; description: string; amount: number; }
interface Payment {
    id: number;
    employeeId: number;
    weekStartDate: string;
    totalAmount: number;
    deductions: Deduction[];
    finalAmount: number;
    paymentDate: string;
}

// --- PROPS INTERFACES ---
interface PedidosScreenProps { activeSubMenu: string; pedidos: Pedido[]; customers: Customer[]; deletedPedidos: Pedido[]; handleDeletePedido: (id: number) => void; currentPedidoItems: Item[]; formState: { material: string; valorKg: string; peso: string; }; handleMaterialChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; handleFormChange: (e: React.ChangeEvent<HTMLInputElement>) => void; materiais: Material[]; handleAddItem: () => void; handleFinalizarCompra: () => void; nextPedidoId: number; currentPedidoClienteId: number | null; }
interface ClientesScreenProps { customers: Customer[]; materials: Material[]; specialPrices: SpecialPrice[]; selectedCustomerId: number | null; setSelectedCustomerId: (id: number | null) => void; handleSaveCustomer: (name: string) => void; handleSaveSpecialPrice: (price: Omit<SpecialPrice, 'id'>) => void; handleDeleteSpecialPrice: (id: number) => void; setAddCustomerModalOpen: (isOpen: boolean) => void; }
interface RhScreenProps { employees: Employee[]; selectedEmployeeId: number | null; setSelectedEmployeeId: (id: number | null) => void; setAddEmployeeModalOpen: (isOpen: boolean) => void; pontoRecords: PontoRecord[]; activeClockIns: Record<number, { entrada: Date }>; handleSavePonto: (ponto: { employeeId: number; registro: PontoRegistro }) => void; handleClockIn: (employeeId: number) => void; handleClockOut: (employeeId: number) => void; deductions: Deduction[]; payments: Payment[]; handleSaveDeduction: (deduction: Omit<Deduction, 'id'>) => void; handleMakePayment: (payment: Omit<Payment, 'id'>) => void; handleDeletePonto: (employeeId: number, registroId: string) => void; }
interface MaterialScreenProps { materiais: Material[]; selectedMaterialCodigo: string | null; setSelectedMaterialCodigo: (codigo: string | null) => void; setAddMaterialModalOpen: (isOpen: boolean) => void; handleDeleteMaterial: () => void; setEditingMaterial: (material: Material | null) => void; }
interface HeaderProps { activeMenu: string; setActiveMenu: (menu: string) => void; onLogout: () => void; activeSubMenu: string; setActiveSubMenu: (subMenu: string) => void; }
interface FooterProps { setAssignCustomerModalOpen: (isOpen: boolean) => void; }

// --- CHILD COMPONENTS ---

const PedidosScreen: React.FC<PedidosScreenProps> = React.memo(({
    activeSubMenu, pedidos, customers, deletedPedidos, handleDeletePedido, currentPedidoItems, formState, handleMaterialChange, handleFormChange, materiais, handleAddItem, handleFinalizarCompra, nextPedidoId, currentPedidoClienteId
}) => {
    const valorTotalPedido = currentPedidoItems.reduce((acc, item) => acc + (item.valorKg * item.peso), 0);
    const pesoTotalPedido = currentPedidoItems.reduce((acc, item) => acc + item.peso, 0);
    const materialSelectRef = useRef<HTMLSelectElement>(null);
    const valorKgInputRef = useRef<HTMLInputElement>(null);
    const pesoInputRef = useRef<HTMLInputElement>(null);

    const addItemAndFocus = () => {
        handleAddItem();
        setTimeout(() => materialSelectRef.current?.focus(), 0);
    };

    const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const target = e.target as HTMLElement;
            const inputName = target.getAttribute('name');
            if (inputName === 'material') { valorKgInputRef.current?.focus(); }
            else if (inputName === 'valorKg') { pesoInputRef.current?.focus(); }
            else if (inputName === 'peso') { addItemAndFocus(); }
        }
    };

    if (activeSubMenu === 'consultar') {
        return (
            <div className="p-4 bg-slate-800 flex-1 text-white">
                <h2 className="text-lg font-bold text-slate-300 mb-4">Pedidos Finalizados</h2>
                <div className="bg-slate-900 shadow-lg rounded-lg p-4">
                    <table className="w-full text-sm text-left text-slate-400">
                        <thead className="text-xs text-slate-300 uppercase bg-slate-800">
                            <tr>
                                <th scope="col" className="px-6 py-3">Pedido ID</th>
                                <th scope="col" className="px-6 py-3">Cliente</th>
                                <th scope="col" className="px-6 py-3">Data</th>
                                <th scope="col" className="px-6 py-3">Valor Total</th>
                                <th scope="col" className="px-6 py-3">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pedidos.map(pedido => {
                                const customer = customers.find(c => c.id === pedido.clienteId);
                                return (
                                    <tr key={pedido.id} className="bg-slate-900 border-b border-slate-800 hover:bg-slate-700">
                                        <td className="px-6 py-4 font-medium text-white">#{pedido.id}</td>
                                        <td className="px-6 py-4">{customer ? customer.nome : 'N/A'}</td>
                                        <td className="px-6 py-4">{new Date(pedido.data).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 font-bold text-emerald-400">R$ {pedido.valorTotal.toFixed(2)}</td>
                                        <td className="px-6 py-4 flex space-x-2">
                                            <Button variant="secondary" className="py-1 px-2 text-xs">
                                                Ver Detalhes
                                            </Button>
                                            <Button onClick={() => handleDeletePedido(pedido.id)} variant="danger" className="py-1 px-2 text-xs">
                                                Deletar
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {pedidos.length === 0 && (
                        <p className="text-center py-8 text-slate-500">Nenhum pedido finalizado ainda.</p>
                    )}
                </div>
            </div>
        );
    }
    if (activeSubMenu === 'deletados') {
        return (
            <div className="p-4 bg-slate-800 flex-1 text-white">
                <h2 className="text-lg font-bold text-slate-300 mb-4">Pedidos Deletados</h2>
                <div className="bg-slate-900 shadow-lg rounded-lg p-4">
                    <table className="w-full text-sm text-left text-slate-400">
                        <thead className="text-xs text-slate-300 uppercase bg-slate-800">
                            <tr>
                                <th scope="col" className="px-6 py-3">Pedido ID</th>
                                <th scope="col" className="px-6 py-3">Cliente</th>
                                <th scope="col" className="px-6 py-3">Data</th>
                                <th scope="col" className="px-6 py-3">Valor Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {deletedPedidos.map(pedido => {
                                const customer = customers.find(c => c.id === pedido.clienteId);
                                return (
                                    <tr key={pedido.id} className="bg-slate-900 border-b border-slate-800">
                                        <td className="px-6 py-4 font-medium text-white">#{pedido.id}</td>
                                        <td className="px-6 py-4">{customer ? customer.nome : 'N/A'}</td>
                                        <td className="px-6 py-4">{new Date(pedido.data).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 font-bold text-red-500">R$ {pedido.valorTotal.toFixed(2)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {deletedPedidos.length === 0 && (
                        <p className="text-center py-8 text-slate-500">Nenhum pedido na lixeira.</p>
                    )}
                </div>
            </div>
        );
    }

    const currentCustomerName = customers.find(c => c.id === currentPedidoClienteId)?.nome || 'Não Atribuído';

    return (
        <div className="flex-1 flex flex-row gap-px bg-slate-700 font-sans">
            {/* Coluna da Esquerda - Formulário de Itens */}
            <div className="flex-1 flex flex-col bg-slate-800 p-4">
                <h2 className="text-lg font-bold text-slate-300 mb-4">Lançar Item</h2>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="material" className="block text-sm font-medium text-slate-400">Material</label>
                        <select
                            ref={materialSelectRef}
                            name="material"
                            id="material"
                            value={formState.material}
                            onChange={handleMaterialChange}
                            onKeyDown={handleInputKeyDown}
                            className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        >
                            <option value="">Selecione um material</option>
                            {materiais.map(m => (
                                <option key={m.codigo} value={m.descricao}>{m.descricao}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="valorKg" className="block text-sm font-medium text-slate-400">Valor (R$/Kg)</label>
                        <input
                            ref={valorKgInputRef}
                            type="number"
                            name="valorKg"
                            id="valorKg"
                            value={formState.valorKg}
                            onChange={handleFormChange}
                            onKeyDown={handleInputKeyDown}
                            className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="peso" className="block text-sm font-medium text-slate-400">Peso (Kg)</label>
                        <input
                            ref={pesoInputRef}
                            type="number"
                            name="peso"
                            id="peso"
                            value={formState.peso}
                            onChange={handleFormChange}
                            onKeyDown={handleInputKeyDown}
                            className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>
                    <Button onClick={addItemAndFocus} icon={<PlusIcon />} className="w-full">
                        Adicionar Item
                    </Button>
                </div>
            </div>

            {/* Coluna da Direita - Detalhes do Pedido */}
            <div className="w-2/5 flex flex-col bg-slate-900">
                <div className="p-4 border-b border-slate-800">
                    <h2 className="text-lg font-bold">Pedido #{nextPedidoId}</h2>
                    <p className="text-sm text-slate-400">Cliente: <span className="font-semibold text-indigo-400">{currentCustomerName}</span></p>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                    <h3 className="font-bold mb-2">Itens do Pedido</h3>
                    <div className="space-y-2">
                        {currentPedidoItems.map((item, index) => (
                            <div key={index} className="bg-slate-800 p-2 rounded-md flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">{item.material}</p>
                                    <p className="text-sm text-slate-400">{item.peso.toFixed(2)} kg @ R$ {item.valorKg.toFixed(2)}/kg</p>
                                </div>
                                <p className="font-semibold text-lg">R$ {(item.peso * item.valorKg).toFixed(2)}</p>
                            </div>
                        ))}
                        {currentPedidoItems.length === 0 && (
                            <p className="text-slate-500 text-center py-8">Nenhum item adicionado.</p>
                        )}
                    </div>
                </div>
                <div className="p-4 border-t border-slate-800 bg-slate-900">
                    <div className="space-y-2">
                        <div className="flex justify-between text-lg">
                            <span className="font-semibold text-slate-400">Peso Total:</span>
                            <span className="font-bold">{pesoTotalPedido.toFixed(2)} kg</span>
                        </div>
                        <div className="flex justify-between text-2xl">
                            <span className="font-semibold text-slate-300">Valor Total:</span>
                            <span className="font-bold text-emerald-400">R$ {valorTotalPedido.toFixed(2)}</span>
                        </div>
                    </div>
                    <Button onClick={handleFinalizarCompra} icon={<CheckIcon />} variant="primary" className="w-full mt-4">
                        Finalizar Compra
                    </Button>
                </div>
            </div>
        </div>
    );
});

const ClientesScreen: React.FC<ClientesScreenProps> = React.memo(({
    customers, materials, specialPrices, selectedCustomerId, setSelectedCustomerId, setAddCustomerModalOpen, handleSaveSpecialPrice, handleDeleteSpecialPrice
}) => {
    const [newSpecialPrice, setNewSpecialPrice] = useState({ materialCodigo: '', price: '' });
    const selectedCustomer = customers.find(c => c.id === selectedCustomerId);
    const customerSpecialPrices = specialPrices.filter(p => p.customerId === selectedCustomerId);

    const handleSaveClick = () => {
        if (selectedCustomerId && newSpecialPrice.materialCodigo && newSpecialPrice.price) {
            handleSaveSpecialPrice({ customerId: selectedCustomerId, materialCodigo: newSpecialPrice.materialCodigo, price: parseFloat(newSpecialPrice.price) });
            setNewSpecialPrice({ materialCodigo: '', price: '' });
        }
    }

    return (
        <div className="flex-1 flex flex-row gap-px bg-slate-700 font-sans">
            {/* Coluna da Esquerda - Lista de Clientes */}
            <div className="w-1/3 flex flex-col bg-slate-800">
                <div className="p-4 border-b border-slate-700">
                    <h2 className="text-lg font-bold text-slate-300">Clientes</h2>
                    <Button onClick={() => setAddCustomerModalOpen(true)} icon={<PlusIcon />} className="w-full mt-4">
                        Adicionar Cliente
                    </Button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {customers.map(customer => (
                        <div
                            key={customer.id}
                            onClick={() => setSelectedCustomerId(customer.id)}
                            className={`px-4 py-3 cursor-pointer border-b border-slate-700 ${selectedCustomerId === customer.id ? 'bg-indigo-600 text-white' : 'hover:bg-slate-700'}`}
                        >
                            <p className="font-semibold">{customer.nome}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Coluna da Direita - Detalhes do Cliente */}
            <div className="flex-1 flex flex-col bg-slate-900 p-6">
                {selectedCustomer ? (
                    <>
                        <h2 className="text-2xl font-bold text-white mb-6">{selectedCustomer.nome}</h2>

                        <div className="bg-slate-800 p-4 rounded-lg">
                            <h3 className="text-slate-300 text-lg font-bold mb-4">Tabela de Preços Especiais</h3>
                            {/* Formulário para adicionar novo preço */}
                            <div className="flex items-center space-x-2 mb-4">
                                <select
                                    value={newSpecialPrice.materialCodigo}
                                    onChange={e => setNewSpecialPrice({ ...newSpecialPrice, materialCodigo: e.target.value })}
                                    className="bg-slate-700 border border-slate-600 p-2 rounded-none text-white w-full outline-none"
                                >
                                    <option value="">Selecione um material</option>
                                    {materials.map(m => <option key={m.codigo} value={m.codigo}>{m.descricao}</option>)}
                                </select>
                                <input
                                    type="number"
                                    placeholder="Preço"
                                    value={newSpecialPrice.price}
                                    onChange={e => setNewSpecialPrice({ ...newSpecialPrice, price: e.target.value })}
                                    className="bg-slate-700 border border-slate-600 p-2 rounded-none text-white w-48 outline-none"
                                />
                                <Button onClick={handleSaveClick} icon={<PlusIcon />}>Adicionar</Button>
                            </div>

                            {/* Lista de preços especiais */}
                            <div className="space-y-2">
                                {customerSpecialPrices.map(sp => {
                                    const material = materials.find(m => m.codigo === sp.materialCodigo);
                                    return (
                                        <div key={sp.id} className="flex justify-between items-center bg-slate-700 p-2 rounded-md">
                                            <div>
                                                <p className="font-semibold">{material ? material.descricao : 'Material não encontrado'}</p>
                                                <p className="text-sm text-slate-400">Código: {sp.materialCodigo}</p>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <p className="font-bold text-lg text-emerald-400">R$ {sp.price.toFixed(2)}</p>
                                                <Button onClick={() => handleDeleteSpecialPrice(sp.id)} variant="danger" className="py-1 px-2 text-xs">
                                                    <TrashIcon className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                })}
                                {customerSpecialPrices.length === 0 && <p className="text-slate-500 text-center py-4">Nenhum preço especial definido.</p>}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-slate-500">Selecione um cliente para ver os detalhes.</p>
                    </div>
                )}
            </div>
        </div>
    );
});

const RhScreen: React.FC<RhScreenProps> = React.memo(({
    employees, selectedEmployeeId, setSelectedEmployeeId, setAddEmployeeModalOpen, pontoRecords, activeClockIns, handleClockIn, handleClockOut, handleSavePonto, deductions, payments, handleSaveDeduction, handleMakePayment, handleDeletePonto
}) => {
    const [activeRhDetailTab, setActiveRhDetailTab] = useState('info');
    const [newDeduction, setNewDeduction] = useState({ description: '', amount: '' });
    const [newPonto, setNewPonto] = useState({ data: new Date().toISOString().split('T')[0], entrada: '07:00', saida: '17:00' });
    const selectedEmployee = employees.find(e => e.id === selectedEmployeeId);

    const handleSavePontoClick = () => {
        if (selectedEmployee && newPonto.data) {
            handleSavePonto({ employeeId: selectedEmployee.id, registro: { ...newPonto, id: Date.now().toString() } });
            setNewPonto({ data: new Date().toISOString().split('T')[0], entrada: '07:00', saida: '17:00' }); // Reset form
        }
    };

    const TabButton = ({ tabId, label }: { tabId: string; label: string }) => (
        <button
            onClick={() => setActiveRhDetailTab(tabId)}
            className={`px-4 py-2 text-sm font-medium ${activeRhDetailTab === tabId ? 'border-b-2 border-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}
        >
            {label}
        </button>
    );

    const employeePonto = pontoRecords.find(r => r.employeeId === selectedEmployee?.id);

    const getWeekStartDate = () => {
        const today = new Date();
        const dayOfWeek = today.getDay();
        const startDate = new Date(today);
        startDate.setDate(today.getDate() - dayOfWeek);
        return startDate.toISOString().split('T')[0];
    };

    const weekStartDate = getWeekStartDate();

    const getWeekRecords = (records: PontoRegistro[]) => {
        const today = new Date();
        const dayOfWeek = today.getDay();
        const startDate = new Date(today);
        startDate.setDate(today.getDate() - dayOfWeek);
        startDate.setHours(0, 0, 0, 0);
        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 6);
        endDate.setHours(23, 59, 59, 999);

        return records.filter(r => {
            const recordDate = new Date(r.data + 'T00:00:00');
            return recordDate >= startDate && recordDate <= endDate;
        });
    };

    const weeklyRecords = employeePonto ? getWeekRecords(employeePonto.registros) : [];
    let weeklyPayment = 0;
    if (selectedEmployee) {
        weeklyPayment = weeklyRecords.reduce((acc, r) => {
            const recordDate = new Date(r.data + 'T00:00:00');
            if (recordDate.getDay() === 6) { // Saturday
                return acc + selectedEmployee.valorSabado;
            } else {
                const hoursWorked = ((+new Date(`1970-01-01T${r.saida}:00`) - +new Date(`1970-01-01T${r.entrada}:00`)) / 3600000);
                if (selectedEmployee.tipoPagamento === 'diarista') {
                    const paymentForDay = (hoursWorked / selectedEmployee.jornadaTrabalhoHoras) * selectedEmployee.valorPagamento;
                    return acc + paymentForDay;
                }
                return acc;
            }
        }, 0);
    }

    const weeklyDeductions = deductions.filter(d => d.employeeId === selectedEmployee?.id && d.weekStartDate === weekStartDate);
    const totalDeductions = weeklyDeductions.reduce((acc, d) => acc + d.amount, 0);
    const finalPayment = weeklyPayment - totalDeductions;

    const handleAddDeduction = () => {
        if (selectedEmployee && newDeduction.description && newDeduction.amount) {
            handleSaveDeduction({
                employeeId: selectedEmployee.id,
                weekStartDate,
                description: newDeduction.description,
                amount: parseFloat(newDeduction.amount),
            });
            setNewDeduction({ description: '', amount: '' });
        }
    };

    const handleFinalizePayment = () => {
        if (selectedEmployee) {
            handleMakePayment({
                employeeId: selectedEmployee.id,
                weekStartDate,
                totalAmount: weeklyPayment,
                deductions: weeklyDeductions,
                finalAmount: finalPayment,
                paymentDate: new Date().toISOString().split('T')[0],
            });
        }
    };

    return (
        <div className="flex-1 flex flex-row gap-px bg-slate-700 font-sans">
            <div className="w-1/3 flex flex-col bg-slate-800">
                <div className="p-4 border-b border-slate-700">
                    <h2 className="text-lg font-bold text-slate-300">Funcionários</h2>
                    <Button onClick={() => setAddEmployeeModalOpen(true)} icon={<PlusIcon />} className="w-full mt-4">
                        Adicionar Funcionário
                    </Button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {employees.map(employee => (
                        <div
                            key={employee.id}
                            onClick={() => setSelectedEmployeeId(employee.id)}
                            className={`px-4 py-3 cursor-pointer border-b border-slate-700 ${selectedEmployeeId === employee.id ? 'bg-indigo-600 text-white' : 'hover:bg-slate-700'}`}
                        >
                            <p className="font-semibold">{employee.nome}</p>
                            <p className="text-sm text-slate-400">{employee.cargo}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1 flex flex-col bg-slate-900">
                {selectedEmployee ? (
                    <>
                        <div className="p-6 border-b border-slate-800">
                            <h2 className="text-2xl font-bold text-white mb-1">{selectedEmployee.nome}</h2>
                            <p className="text-md text-indigo-400">{selectedEmployee.cargo}</p>
                        </div>
                        <div className="border-b border-slate-800">
                            <nav className="flex space-x-4 px-6">
                                <TabButton tabId="info" label="Informações" />
                                <TabButton tabId="ponto" label="Ponto" />
                                <TabButton tabId="fechamento" label="Fechamento da Semana" />
                            </nav>
                        </div>
                        <div className="flex-1 p-6 overflow-y-auto">
                            {activeRhDetailTab === 'info' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-slate-800 p-4 rounded-lg">
                                        <h3 className="text-slate-400 text-sm font-bold">TIPO DE PAGAMENTO</h3>
                                        <p className="text-xl font-semibold text-white capitalize">{selectedEmployee.tipoPagamento}</p>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-lg">
                                        <h3 className="text-slate-400 text-sm font-bold">VALOR DO PAGAMENTO</h3>
                                        <p className="text-xl font-semibold text-emerald-400">R$ {selectedEmployee.valorPagamento.toFixed(2)}</p>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-lg col-span-2">
                                        <h3 className="text-slate-400 text-sm font-bold">JORNADA DE TRABALHO PADRÃO</h3>
                                        <p className="text-xl font-semibold text-white">{selectedEmployee.jornadaTrabalhoHoras} horas/dia</p>
                                    </div>
                                </div>
                            )}
                            {activeRhDetailTab === 'ponto' && (
                                <div>
                                    <div className="bg-slate-800 p-4 rounded-lg mb-6">
                                        <h3 className="text-slate-300 text-lg font-bold mb-4">Ponto Rápido</h3>
                                        <div className="flex items-center space-x-4">
                                            <Button
                                                onClick={() => activeClockIns[selectedEmployee.id] ? handleClockOut(selectedEmployee.id) : handleClockIn(selectedEmployee.id)}
                                                variant={activeClockIns[selectedEmployee.id] ? 'danger' : 'primary'}
                                                className="w-48"
                                            >
                                                {activeClockIns[selectedEmployee.id] ? 'Registrar Saída' : 'Registrar Entrada'}
                                            </Button>
                                            {activeClockIns[selectedEmployee.id] && (
                                                <div className="text-right">
                                                    <p className="text-sm text-slate-400">Entrada às</p>
                                                    <p className="font-mono text-lg text-emerald-400">{activeClockIns[selectedEmployee.id].entrada.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-lg mt-6">
                                        <h3 className="text-slate-300 text-lg font-bold mb-4">Adicionar Ponto Manualmente</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                            <div className="md:col-span-1">
                                                <label className="block text-sm font-medium text-slate-400 mb-1">Data</label>
                                                <input type="date" value={newPonto.data} onChange={e => setNewPonto({...newPonto, data: e.target.value})} className="bg-slate-700 border border-slate-600 p-2 rounded-none text-white w-full outline-none" />
                                            </div>
                                            <div className="md:col-span-1">
                                                <label className="block text-sm font-medium text-slate-400 mb-1">Entrada</label>
                                                <input type="time" value={newPonto.entrada} onChange={e => setNewPonto({...newPonto, entrada: e.target.value})} className="bg-slate-700 border border-slate-600 p-2 rounded-none text-white w-full outline-none" />
                                            </div>
                                            <div className="md:col-span-1">
                                                <label className="block text-sm font-medium text-slate-400 mb-1">Saída</label>
                                                <input type="time" value={newPonto.saida} onChange={e => setNewPonto({...newPonto, saida: e.target.value})} className="bg-slate-700 border border-slate-600 p-2 rounded-none text-white w-full outline-none" />
                                            </div>
                                            <div className="md:col-span-1 flex items-end">
                                                <Button onClick={handleSavePontoClick} icon={<PlusIcon />}>Adicionar</Button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-lg mt-6">
                                        <h3 className="text-slate-300 text-lg font-bold mb-4">Histórico de Ponto</h3>
                                        <table className="w-full text-sm text-left text-slate-400">
                                            <thead className="text-xs text-slate-300 uppercase bg-slate-700">
                                                <tr>
                                                    <th scope="col" className="px-6 py-3">Data</th>
                                                    <th scope="col" className="px-6 py-3">Entrada</th>
                                                    <th scope="col" className="px-6 py-3">Saída</th>
                                                    <th scope="col" className="px-6 py-3">Ações</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {employeePonto?.registros.map((p) => (
                                                    <tr key={p.id} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-600">
                                                        <td className="px-6 py-4">{new Date(p.data + 'T00:00:00').toLocaleDateString()}</td>
                                                        <td className="px-6 py-4">{p.entrada}</td>
                                                        <td className="px-6 py-4">{p.saida}</td>
                                                        <td className="px-6 py-4">
                                                            <Button onClick={() => handleDeletePonto(selectedEmployee.id, p.id)} variant="danger" className="py-1 px-2 text-xs">
                                                                <TrashIcon className="h-4 w-4" />
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                            {activeRhDetailTab === 'fechamento' && (
                                <div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-slate-800 p-4 rounded-lg">
                                            <h3 className="text-slate-300 text-lg font-bold mb-4">Cálculo da Semana</h3>
                                            <div className="space-y-2 text-lg">
                                                <div className="flex justify-between">
                                                    <span className="font-semibold text-slate-400">Pagamento Bruto:</span>
                                                    <span className="font-bold text-emerald-400">R$ {weeklyPayment.toFixed(2)}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="font-semibold text-slate-400">Total de Descontos:</span>
                                                    <span className="font-bold text-red-500">- R$ {totalDeductions.toFixed(2)}</span>
                                                </div>
                                                <div className="flex justify-between border-t border-slate-700 pt-2 mt-2">
                                                    <span className="font-semibold text-white">Valor Final a Pagar:</span>
                                                    <span className="font-bold text-2xl text-emerald-400">R$ {finalPayment.toFixed(2)}</span>
                                                </div>
                                            </div>
                                            <Button onClick={handleFinalizePayment} variant="primary" className="w-full mt-6">Finalizar Pagamento da Semana</Button>
                                        </div>
                                        <div className="bg-slate-800 p-4 rounded-lg">
                                            <h3 className="text-slate-300 text-lg font-bold mb-4">Lançar Desconto</h3>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-slate-400">Descrição</label>
                                                    <input type="text" value={newDeduction.description} onChange={e => setNewDeduction({...newDeduction, description: e.target.value})} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-slate-400">Valor (R$)</label>
                                                    <input type="number" value={newDeduction.amount} onChange={e => setNewDeduction({...newDeduction, amount: e.target.value})} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white" />
                                                </div>
                                                <Button onClick={handleAddDeduction} icon={<PlusIcon />}>Adicionar Desconto</Button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-lg mt-6 col-span-2">
                                        <h3 className="text-slate-300 text-lg font-bold mb-4">Descontos da Semana</h3>
                                        <table className="w-full text-sm text-left text-slate-400">
                                            <thead className="text-xs text-slate-300 uppercase bg-slate-700">
                                                <tr>
                                                    <th scope="col" className="px-6 py-3">Descrição</th>
                                                    <th scope="col" className="px-6 py-3">Valor</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {weeklyDeductions.map(d => (
                                                    <tr key={d.id} className="bg-slate-800 border-b border-slate-700">
                                                        <td className="px-6 py-4">{d.description}</td>
                                                        <td className="px-6 py-4">R$ {d.amount.toFixed(2)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-slate-500">Selecione um funcionário para ver os detalhes.</p>
                    </div>
                )}
            </div>
        </div>
    );
});


const MaterialScreen: React.FC<MaterialScreenProps> = React.memo(({
    materiais, selectedMaterialCodigo, setSelectedMaterialCodigo, setAddMaterialModalOpen, handleDeleteMaterial, setEditingMaterial
}) => {
    const selectedMaterial = materiais.find(m => m.codigo === selectedMaterialCodigo);

    return (
        <div className="flex-1 flex flex-row gap-px bg-slate-700 font-sans">
            {/* Coluna da Esquerda - Lista de Materiais */}
            <div className="w-1/3 flex flex-col bg-slate-800">
                <div className="p-4 border-b border-slate-700">
                    <h2 className="text-lg font-bold text-slate-300">Materiais</h2>
                    <Button onClick={() => setAddMaterialModalOpen(true)} icon={<PlusIcon />} className="w-full mt-4">
                        Adicionar Material
                    </Button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {materiais.map(material => (
                        <div
                            key={material.codigo}
                            onClick={() => setSelectedMaterialCodigo(material.codigo)}
                            className={`px-4 py-3 cursor-pointer border-b border-slate-700 ${selectedMaterialCodigo === material.codigo ? 'bg-indigo-600 text-white' : 'hover:bg-slate-700'}`}
                        >
                            <p className="font-semibold">{material.descricao}</p>
                            <p className="text-sm text-slate-400">Código: {material.codigo}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Coluna da Direita - Detalhes do Material */}
            <div className="flex-1 flex flex-col bg-slate-900 p-6">
                {selectedMaterial ? (
                    <>
                        <h2 className="text-2xl font-bold text-white mb-2">{selectedMaterial.descricao}</h2>
                        <p className="text-sm text-slate-400 mb-6">Código: {selectedMaterial.codigo}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-slate-800 p-4 rounded-lg">
                                <h3 className="text-slate-400 text-sm font-bold">ESTOQUE</h3>
                                <p className="text-3xl font-bold text-white">{selectedMaterial.kgEmEstoque.toFixed(2)} <span className="text-lg font-normal">kg</span></p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg">
                                <h3 className="text-slate-400 text-sm font-bold">PREÇO DE COMPRA</h3>
                                <p className="text-3xl font-bold text-emerald-400">R$ {selectedMaterial.valorCompra.toFixed(2)}</p>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-lg">
                                <h3 className="text-slate-400 text-sm font-bold">PREÇO DE VENDA</h3>
                                <p className="text-3xl font-bold text-sky-400">R$ {selectedMaterial.valorVenda.toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="mt-8 flex space-x-4">
                            <Button onClick={() => setEditingMaterial(selectedMaterial)} variant="secondary" icon={<PencilIcon className="h-5 w-5" />}>Editar Material</Button>
                            <Button onClick={handleDeleteMaterial} variant="danger" icon={<TrashIcon className="h-5 w-5" />}>Deletar Material</Button>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-slate-500">Selecione um material para ver os detalhes.</p>
                    </div>
                )}
            </div>
        </div>
    );
});

interface NavButtonProps {
    id: string;
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ id, label, icon, isActive, onClick }) => (
    <button onClick={onClick} className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-t-md ${isActive ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
        {icon}
        <span>{label}</span>
    </button>
);

interface SubNavButtonProps {
    id: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
}

const SubNavButton: React.FC<SubNavButtonProps> = ({ id, label, isActive, onClick }) => (
    <button onClick={onClick} className={`px-3 py-1 text-xs font-medium rounded-md ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
        {label}
    </button>
);

const Header: React.FC<HeaderProps> = React.memo(({
    activeMenu, setActiveMenu, onLogout, activeSubMenu, setActiveSubMenu
}) => {
    const menuItems = [
        { id: 'pedidos', label: 'Pedidos', icon: <ShoppingCartIcon className="h-5 w-5" /> },
        { id: 'material', label: 'Material', icon: <BoxIcon className="h-5 w-5" /> },
        { id: 'clientes', label: 'Clientes', icon: <UsersIcon className="h-5 w-5" /> },
        { id: 'rh', label: 'RH', icon: <UserGroupIcon className="h-5 w-5" /> },
        { id: 'relatorios', label: 'Relatórios', icon: <DocumentReportIcon className="h-5 w-5" /> },
    ];

    const subMenus: { [key: string]: { id: string; label: string }[] } = {
        pedidos: [
            { id: 'comprar', label: 'Comprar' },
            { id: 'consultar', label: 'Consultar' },
            { id: 'deletados', label: 'Deletados' },
        ],
        rh: [
            { id: 'funcionarios', label: 'Funcionários' },
        ],
    };

    return (
        <header className="bg-slate-900 text-white font-sans shadow-md">
            <div className="px-4 flex justify-between items-center border-b border-slate-800">
                <div className="flex items-center space-x-2">
                    <h1 className="text-lg font-bold text-slate-300">Sistema Ferro Velho</h1>
                </div>
                <div className="flex items-center">
                    {menuItems.map(item => (
                        <NavButton
                            key={item.id}
                            id={item.id}
                            label={item.label}
                            icon={item.icon}
                            isActive={activeMenu === item.id}
                            onClick={() => setActiveMenu(item.id)}
                        />
                    ))}
                    <div className="flex-grow"></div>
                    <div className="flex items-center space-x-4">
                        <button className="p-2 rounded-full hover:bg-slate-700"><BellIcon className="h-5 w-5" /></button>
                        <button onClick={onLogout} className="flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md bg-red-600 hover:bg-red-700">
                            <LockIcon />
                            <span>Sair</span>
                        </button>
                    </div>
                </div>
            </div>
            {subMenus[activeMenu] && (
                <div className="px-4 py-2 bg-slate-800 flex items-center space-x-2">
                    {subMenus[activeMenu].map(item => (
                        <SubNavButton
                            key={item.id}
                            id={item.id}
                            label={item.label}
                            isActive={activeSubMenu === item.id}
                            onClick={() => setActiveSubMenu(item.id)}
                        />
                    ))}
                </div>
            )}
        </header>
    );
});

const Footer: React.FC<FooterProps> = React.memo(({ setAssignCustomerModalOpen }) => {
    const FooterButton = ({ label, shortcut, onClick, icon, className }: { label: string, shortcut: string, onClick?: () => void, icon?: React.ReactNode, className?: string }) => (
        <button onClick={onClick} className={`flex items-center space-x-2 px-3 py-1 rounded-md text-sm ${className}`}>
            {icon}
            <span className="font-semibold">{label}</span>
            <span className="text-xs text-slate-400">{shortcut}</span>
        </button>
    );

    return (
        <footer className="bg-slate-900 text-white flex items-center justify-between px-4 py-2 border-t border-slate-800">
            <div className="flex items-center space-x-4">
                <FooterButton label="Atribuir Cliente" shortcut="F1" onClick={() => setAssignCustomerModalOpen(true)} icon={<UserCheckIcon className="h-5 w-5" />} className="bg-slate-700 hover:bg-slate-600" />
                <FooterButton label="Novo Pedido" shortcut="F2" icon={<PlusIcon />} className="bg-slate-700 hover:bg-slate-600" />
            </div>
            <div className="text-sm text-slate-400">
                <span>Usuário: Chefe</span>
            </div>
        </footer>
    );
});


// --- MAIN COMPONENT ---
export const Dashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    // --- STATE MANAGEMENT ---
    const [activeMenu, setActiveMenu] = useState('pedidos');
    const [activeSubMenu, setActiveSubMenu] = useState('comprar');

    // All other state declarations remain the same...
    const [isAssignCustomerModalOpen, setAssignCustomerModalOpen] = useState(false);
    const [isAddCustomerModalOpen, setAddCustomerModalOpen] = useState(false);
    const [isAddMaterialModalOpen, setAddMaterialModalOpen] = useState(false);
    const [isAddEmployeeModalOpen, setAddEmployeeModalOpen] = useState(false);
    const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);

    const [currentPedidoItems, setCurrentPedidoItems] = useState<Item[]>([]);
    const [currentPedidoClienteId, setCurrentPedidoClienteId] = useState<number | null>(null);
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [deletedPedidos, setDeletedPedidos] = useState<Pedido[]>([]);
    const [nextPedidoId, setNextPedidoId] = useState(1);
    const [formState, setFormState] = useState({ material: '', valorKg: '', peso: '' });
    const [customers, setCustomers] = useState<Customer[]>([{ id: 1, nome: 'Cliente Padrão' }, { id: 2, nome: 'Revendedor A' },{ id: 3, nome: 'Oficina B' },]);
    const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
    const [specialPrices, setSpecialPrices] = useState<SpecialPrice[]>([{ id: 1, customerId: 2, materialCodigo: '08', price: 7.50 },{ id: 2, customerId: 3, materialCodigo: '07', price: 8.75 },]);
    const [nextSpecialPriceId, setNextSpecialPriceId] = useState(3);
    const [nextCustomerId, setNextCustomerId] = useState(4);
    const [nextEmployeeId, setNextEmployeeId] = useState(3);
    const [materiais, setMateriais] = useState<Material[]>([{ codigo: '08', descricao: 'ALUMINIO BLOCO', kgEmEstoque: 416.95, valorCompra: 3.00, valorVenda: 7.80 },{ codigo: '07', descricao: 'ALUMINIO CHAPARIA', kgEmEstoque: 1245.3, valorCompra: 5.00, valorVenda: 9.00 },{ codigo: '21', descricao: 'APARAS', kgEmEstoque: 1639.65, valorCompra: 0.30, valorVenda: 0.90 },]);
    const [selectedMaterialCodigo, setSelectedMaterialCodigo] = useState<string | null>('08');
    const [employees, setEmployees] = useState<Employee[]>([{ id: 1, nome: 'Christian Hipolito da Silva', cargo: 'Operador', tipoPagamento: 'diarista', valorPagamento: 100, jornadaTrabalhoHoras: 8, valorSabado: 100 },{ id: 2, nome: 'Elizabet Oliveira Pereira', cargo: 'Financeiro', tipoPagamento: 'mensalista', valorPagamento: 4000, jornadaTrabalhoHoras: 8, valorSabado: 150 },]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);
    const [pontoRecords, setPontoRecords] = useState<PontoRecord[]>([{employeeId: 1, registros: [{ id: '1', data: '2025-10-27', entrada: '07:00', saida: '17:00' },{ id: '2', data: '2025-10-28', entrada: '07:00', saida: '12:00' }]}]);
    const [activeClockIns, setActiveClockIns] = useState<Record<number, { entrada: Date }>>({});
    const [deductions, setDeductions] = useState<Deduction[]>([]);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [nextDeductionId, setNextDeductionId] = useState(1);
    const [nextPaymentId, setNextPaymentId] = useState(1);

    const handleAddItem = React.useCallback(() => {
        const { material, valorKg, peso } = formState;
        if (material && valorKg && peso) {
            const newItem: Item = {
                material,
                valorKg: parseFloat(valorKg),
                peso: parseFloat(peso)
            };
            setCurrentPedidoItems(prevItems => [...prevItems, newItem]);
            setFormState({ material: '', valorKg: '', peso: '' }); // Reset form
        } else {
            alert("Por favor, preencha todos os campos do item.");
        }
    }, [formState]);

    const handleFinalizarCompra = React.useCallback(() => {
        if (currentPedidoItems.length > 0) {
            const valorTotal = currentPedidoItems.reduce((acc, item) => acc + (item.valorKg * item.peso), 0);
            const newPedido: Pedido = {
                id: nextPedidoId,
                clienteId: currentPedidoClienteId,
                itens: currentPedidoItems,
                valorTotal: valorTotal,
                data: new Date().toISOString().split('T')[0] // Format as YYYY-MM-DD
            };
            setPedidos(prevPedidos => [...prevPedidos, newPedido]);
            setNextPedidoId(prevId => prevId + 1);
            setCurrentPedidoItems([]);
            setCurrentPedidoClienteId(null);
            alert(`Pedido #${nextPedidoId} finalizado com sucesso!`);
        } else {
            alert("Não há itens no pedido para finalizar.");
        }
    }, [currentPedidoItems, nextPedidoId, currentPedidoClienteId]);

    const handleDeletePedido = React.useCallback((id: number) => {
        const pedidoToDelete = pedidos.find(p => p.id === id);
        if (pedidoToDelete) {
            setDeletedPedidos(prevDeleted => [...prevDeleted, pedidoToDelete]);
            setPedidos(prevPedidos => prevPedidos.filter(p => p.id !== id));
            alert(`Pedido #${id} movido para a lixeira.`);
        }
    }, [pedidos]);

    const handleAssignCustomer = React.useCallback((customerId: number) => {
        setCurrentPedidoClienteId(customerId);
        setAssignCustomerModalOpen(false);
    }, []);

    const handleMaterialChange = React.useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedMaterialDesc = e.target.value;
        const material = materiais.find(m => m.descricao === selectedMaterialDesc);
        if (material) {
            let price = material.valorVenda;
            if (currentPedidoClienteId) {
                const specialPrice = specialPrices.find(sp => sp.customerId === currentPedidoClienteId && sp.materialCodigo === material.codigo);
                if (specialPrice) {
                    price = specialPrice.price;
                }
            }
            setFormState({
                material: selectedMaterialDesc,
                valorKg: price.toString(),
                peso: ''
            });
        } else {
            setFormState({
                material: '',
                valorKg: '',
                peso: ''
            });
        }
    }, [materiais, currentPedidoClienteId, specialPrices]);

    const handleFormChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState(prevState => ({
            ...prevState,
            [name]: value
        }));
    }, []);

    const handleSaveCustomer = React.useCallback((nome: string) => {
        const newCustomer: Customer = {
            id: nextCustomerId,
            nome,
        };
        setCustomers(prev => [...prev, newCustomer]);
        setNextCustomerId(prev => prev + 1);
    }, [nextCustomerId]);

    const handleSaveSpecialPrice = React.useCallback((priceData: Omit<SpecialPrice, 'id'>) => {
        const newSpecialPrice: SpecialPrice = {
            ...priceData,
            id: nextSpecialPriceId,
        };
        setSpecialPrices(prev => [...prev, newSpecialPrice]);
        setNextSpecialPriceId(prev => prev + 1);
    }, [nextSpecialPriceId]);

    const handleDeleteSpecialPrice = React.useCallback((id: number) => {
        setSpecialPrices(prev => prev.filter(sp => sp.id !== id));
    }, []);

    const handleSaveMaterial = React.useCallback((material: Omit<Material, 'kgEmEstoque'>) => {
        if (editingMaterial) {
            setMateriais(prev => prev.map(m => m.codigo === editingMaterial.codigo ? { ...m, ...material } : m));
            setEditingMaterial(null);
        } else {
            const newMaterial: Material = {
                ...material,
                kgEmEstoque: 0
            };
            setMateriais(prev => [...prev, newMaterial]);
        }
        setAddMaterialModalOpen(false);
    }, [editingMaterial]);

    const handleDeleteMaterial = React.useCallback(() => {
        if (selectedMaterialCodigo) {
            if (confirm(`Tem certeza que deseja deletar o material com código ${selectedMaterialCodigo}?`)) {
                setMateriais(prev => prev.filter(m => m.codigo !== selectedMaterialCodigo));
                setSelectedMaterialCodigo(null);
            }
        } else {
            alert("Nenhum material selecionado.");
        }
    }, [selectedMaterialCodigo]);

    const handleSaveEmployee = React.useCallback((employeeData: Omit<Employee, 'id'>) => {
        const newEmployee: Employee = {
            ...employeeData,
            id: nextEmployeeId,
        };
        setEmployees(prev => [...prev, newEmployee]);
        setNextEmployeeId(prev => prev + 1);
    }, [nextEmployeeId]);

    const handleSavePonto = React.useCallback((ponto: { employeeId: number; registro: PontoRegistro }) => {
        setPontoRecords(prev => {
            const updatedRecords = [...prev];
            const employeeRecordIndex = updatedRecords.findIndex(r => r.employeeId === ponto.employeeId);
            if (employeeRecordIndex > -1) {
                const employeeRecord = updatedRecords[employeeRecordIndex];
                const recordExists = employeeRecord.registros.some(r => 
                    r.data === ponto.registro.data && 
                    r.entrada === ponto.registro.entrada && 
                    r.saida === ponto.registro.saida
                );
                if (!recordExists) {
                    employeeRecord.registros.push(ponto.registro);
                }
            } else {
                return [...prev, { employeeId: ponto.employeeId, registros: [ponto.registro] }];
            }
            return updatedRecords;
        });
    }, []);

    const handleClockIn = React.useCallback((employeeId: number) => {
        setActiveClockIns(prev => ({
            ...prev,
            [employeeId]: { entrada: new Date() }
        }));
    }, []);

    const handleClockOut = React.useCallback((employeeId: number) => {
        const clockInData = activeClockIns[employeeId];
        if (clockInData) {
            const entrada = clockInData.entrada;
            const saida = new Date();
            const newPonto: PontoRegistro = {
                id: Date.now().toString(),
                data: entrada.toISOString().split('T')[0],
                entrada: entrada.toTimeString().split(' ')[0].substring(0, 5),
                saida: saida.toTimeString().split(' ')[0].substring(0, 5),
            };
            handleSavePonto({ employeeId, registro: newPonto });
            setActiveClockIns(prev => {
                const newActives = { ...prev };
                delete newActives[employeeId];
                return newActives;
            });
        }
    }, [activeClockIns, handleSavePonto]);

    const handleSaveDeduction = React.useCallback((deduction: Omit<Deduction, 'id'>) => {
        const newDeduction: Deduction = {
            ...deduction,
            id: nextDeductionId,
        };
        setDeductions(prev => [...prev, newDeduction]);
        setNextDeductionId(prev => prev + 1);
    }, [nextDeductionId]);

    const handleMakePayment = React.useCallback((payment: Omit<Payment, 'id'>) => {
        const newPayment: Payment = {
            ...payment,
            id: nextPaymentId,
        };
        setPayments(prev => [...prev, newPayment]);
        setNextPaymentId(prev => prev + 1);
        alert(`Pagamento de R$ ${payment.finalAmount.toFixed(2)} realizado com sucesso!`);
    }, [nextPaymentId]);

    const handleDeletePonto = React.useCallback((employeeId: number, registroId: string) => {
        console.log('Deleting ponto:', employeeId, registroId);
        setPontoRecords(prev => {
            const updatedRecords = [...prev];
            const employeeRecordIndex = updatedRecords.findIndex(r => r.employeeId === employeeId);
            if (employeeRecordIndex > -1) {
                updatedRecords[employeeRecordIndex].registros = updatedRecords[employeeRecordIndex].registros.filter(r => r.id !== registroId);
            }
            return updatedRecords;
        });
    }, []);

    const openAssignCustomerModal = React.useCallback(() => setAssignCustomerModalOpen(true), []);
    const closeAssignCustomerModal = React.useCallback(() => setAssignCustomerModalOpen(false), []);
    const openAddCustomerModal = React.useCallback(() => setAddCustomerModalOpen(true), []);
    const closeAddCustomerModal = React.useCallback(() => setAddCustomerModalOpen(false), []);
    const closeAddMaterialModal = React.useCallback(() => {
        setAddMaterialModalOpen(false);
        setEditingMaterial(null);
    }, []);
    const closeAddEmployeeModal = React.useCallback(() => setAddEmployeeModalOpen(false), []);


    const renderActiveScreen = () => {
        switch (activeMenu) {
            case 'pedidos': return <PedidosScreen activeSubMenu={activeSubMenu} pedidos={pedidos} customers={customers} deletedPedidos={deletedPedidos} handleDeletePedido={handleDeletePedido} currentPedidoItems={currentPedidoItems} formState={formState} handleMaterialChange={handleMaterialChange} handleFormChange={handleFormChange} materiais={materiais} handleAddItem={handleAddItem} handleFinalizarCompra={handleFinalizarCompra} nextPedidoId={nextPedidoId} currentPedidoClienteId={currentPedidoClienteId} />;
            case 'material': return <MaterialScreen materiais={materiais} selectedMaterialCodigo={selectedMaterialCodigo} setSelectedMaterialCodigo={setSelectedMaterialCodigo} setAddMaterialModalOpen={setAddMaterialModalOpen} handleDeleteMaterial={handleDeleteMaterial} setEditingMaterial={setEditingMaterial} />;
            case 'rh': return <RhScreen employees={employees} selectedEmployeeId={selectedEmployeeId} setSelectedEmployeeId={setSelectedEmployeeId} setAddEmployeeModalOpen={setAddEmployeeModalOpen} pontoRecords={pontoRecords} activeClockIns={activeClockIns} handleSavePonto={handleSavePonto} handleClockIn={handleClockIn} handleClockOut={handleClockOut} deductions={deductions} payments={payments} handleSaveDeduction={handleSaveDeduction} handleMakePayment={handleMakePayment} handleDeletePonto={handleDeletePonto} />;
            case 'clientes': return <ClientesScreen customers={customers} materials={materiais} specialPrices={specialPrices} selectedCustomerId={selectedCustomerId} setSelectedCustomerId={setSelectedCustomerId} handleSaveCustomer={handleSaveCustomer} handleSaveSpecialPrice={handleSaveSpecialPrice} handleDeleteSpecialPrice={handleDeleteSpecialPrice} setAddCustomerModalOpen={setAddCustomerModalOpen} />;
            default:
                return <div className="p-4 text-slate-400">Selecione um menu.</div>;
        }
    };

    return (
        <div className="h-screen flex flex-col bg-slate-800 text-white font-sans text-sm">
            <Header activeMenu={activeMenu} setActiveMenu={setActiveMenu} onLogout={onLogout} activeSubMenu={activeSubMenu} setActiveSubMenu={setActiveSubMenu} />
            <main className="flex-1 flex overflow-hidden">
                {renderActiveScreen()}
            </main>
            {activeMenu === 'pedidos' && <Footer setAssignCustomerModalOpen={openAssignCustomerModal} />}
            
            {/* --- All Modals --- */}
            <AssignCustomerModal isOpen={isAssignCustomerModalOpen} onClose={closeAssignCustomerModal} onAssign={handleAssignCustomer} onAddNew={openAddCustomerModal} customers={customers} />
            <AddCustomerModal isOpen={isAddCustomerModalOpen} onClose={closeAddCustomerModal} onSave={handleSaveCustomer} />
            <AddMaterialModal
                isOpen={isAddMaterialModalOpen || editingMaterial !== null}
                onClose={closeAddMaterialModal}
                onSave={handleSaveMaterial}
                materialToEdit={editingMaterial}
            />
            <AddEmployeeModal isOpen={isAddEmployeeModalOpen} onClose={closeAddEmployeeModal} onSave={handleSaveEmployee} />
        </div>
    );
};