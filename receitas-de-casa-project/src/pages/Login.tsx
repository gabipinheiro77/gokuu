import React from 'react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#ee117c',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '2rem',
      padding: '1rem'
    }}>
      {config.login.logo && <img src="" alt="Logo" style={{ maxWidth: '150px' }} />}
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>Bem-vindo ao App</h1>
      <button
        onClick={onLogin}
        style={{
          backgroundColor: '#FFFFFF',
          color: '#F97316',
          border: `2px solid #FFFFFF`,
          padding: '0.75rem 2rem',
          borderRadius: '0.5rem',
          fontSize: '1rem',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Entrar
      </button>
    </div>
  );
}