import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, MessageSquare, User } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const items = [{"id":"home","label":"Início","icon":"Home","route":"/home"},{"id":"products","label":"Produtos","icon":"ShoppingBag","route":"/products"},{"id":"feed","label":"Feed","icon":"MessageSquare","route":"/feed"},{"id":"profile","label":"Perfil","icon":"User","route":"/profile"}];
  
  const iconMap: any = { Home, ShoppingBag, MessageSquare, User };
  
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: '#000000',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '0.75rem',
      borderTop: '1px solid rgba(255,255,255,0.1)'
    }}>
      {items.map((item: any) => {
        const Icon = iconMap[item.icon];
        const isActive = location.pathname === item.route;
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.route)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.25rem',
              background: 'none',
              border: 'none',
              color: isActive ? '#F97316' : 'rgba(255,255,255,0.6)',
              cursor: 'pointer',
              padding: '0.5rem'
            }}
          >
            <Icon size={24} />
            <span style={{ fontSize: '0.75rem' }}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}