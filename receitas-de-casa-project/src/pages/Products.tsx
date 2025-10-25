import React from 'react';

export default function Products() {
  const products = [{"id":"1","title":"Bolos Saudáveis","subtitle":"10 conteúdos","image":"","contentCount":"10"},{"id":"2","title":"Pães Sem Glúten","subtitle":"10 conteúdos","image":"","contentCount":"10"},{"id":"3","title":"Doces Zero Açúcar","subtitle":"10 conteúdos","image":"","contentCount":"10"}];
  
  return (
    <div style={{ padding: '1rem', paddingBottom: '80px' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Produtos</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
        {products.map((product: any) => (
          <div key={product.id} style={{ 
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '0.5rem',
            padding: '1rem',
            textAlign: 'center'
          }}>
            <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{product.title}</h3>
            <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>{product.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}