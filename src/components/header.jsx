import React from 'react';

const Header = () => {
  return (
    <header style={{
      backgroundColor: '#d4af37',
      color: 'white',
      padding: '20px 0',
      textAlign: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <h1 style={{
          margin: 0,
          fontSize: '2.5rem',
          fontWeight: '700',
          fontFamily: "'Georgia', serif"
        }}>
          ⚖️ Acompanhamento da PEC da Blindagem
        </h1>
        <p style={{
          margin: '10px 0 0 0',
          fontSize: '1.1rem',
          opacity: 0.9
        }}>
          Saiba como cada deputado votou nesta importante proposta
        </p>
      </div>
    </header>
  );
};

export default Header;
