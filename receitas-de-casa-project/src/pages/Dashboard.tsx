import React from 'react';

export default function Dashboard() {
  return (
    <div style={{ padding: '1rem', paddingBottom: '80px' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Receitas De Casa</h1>
        <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>As melhores receitas saudáveis sem abrir mão do sabor — Sem Glúten, Sem Açúcar e Sem Lactose 🏆</p>
      </div>
      
      {[{"id":"1","image":"","title":"Novas receitas saudáveis","subtitle":"atualizadas todos os dias!"}].map((banner: any) => (
        <div key={banner.id} style={{ 
          backgroundColor: '#b01149',
          borderRadius: '1rem',
          padding: '2rem',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{banner.title}</h2>
          <p>{banner.subtitle}</p>
        </div>
      ))}
      
      <p style={{ textAlign: 'center', padding: '1rem' }}>São dezenas de opções fáceis, rápidas e testadas, que transformam qualquer refeição em um momento de prazer saudável.</p>
    </div>
  );
}