import React from 'react';

export default function Feed() {
  const feed = [{"id":"1","icon":"🌱","title":"Por que evitar glúten, açúcar e lactose pode transformar sua saúde?","content":"Muitos sintomas que parecem \"normais\" — como inchaço, cansaço, azia ou até aquela fome exagerada — podem estar ligados a ingredientes que consumimos todos os dias.","expandable":true}];
  
  return (
    <div style={{ padding: '1rem', paddingBottom: '80px' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Feed</h1>
      {feed.map((item: any) => (
        <div key={item.id} style={{ 
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: '0.5rem',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
          <h3 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{item.title}</h3>
          <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>{item.content}</p>
        </div>
      ))}
    </div>
  );
}