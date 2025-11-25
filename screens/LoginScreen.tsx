import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { LockIcon } from '../components/icons/LockIcon';
import { UserIcon } from '../components/icons/UserIcon';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulação de autenticação
    setTimeout(() => {
      if (username === 'chefe' && password === 'chefe123') {
        onLoginSuccess();
      } else {
        setError('Nome de usuário ou senha inválidos.');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 font-sans">
      <div className="max-w-md w-full bg-slate-800 p-8 border border-slate-700 shadow-lg">
        <h2 className="text-2xl font-bold text-center text-slate-200 mb-6">Sistema Ferro Velho - Versão 2.0</h2>
        <form onSubmit={handleLogin}>
          <div className="space-y-4">
            <Input
              id="username"
              type="text"
              placeholder="Nome de usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              icon={<UserIcon />}
              required
            />
            <Input
              id="password"
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<LockIcon />}
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}
          <div className="mt-6">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;