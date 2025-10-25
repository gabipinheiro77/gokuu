import React from 'react';

export default function Profile() {
  return (
    <div style={{ padding: '1rem', paddingBottom: '80px' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Perfil</h1>
      <div style={{ 
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '0.5rem',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <div style={{ 
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          backgroundColor: '#FFA500',
          margin: '0 auto 1rem'
        }} />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Usuário</h2>
        <p style={{ opacity: 0.8 }}>usuario@exemplo.com</p>
      </div>
    </div>
  );
}