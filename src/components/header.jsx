import { useState, useEffect } from 'react';

const Header = () => {
  const [scrollY, setScrollY] = useState(0);
  const isScrolled = scrollY > 100;

  // Caminhos das imagens - coloque-as na pasta public/images/
  const imagemEsquerda = "/images/esquerda-superior.jpg";
  const imagemDireita = "/images/direita-superior.jpg";

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerStyle = {
    background: `
      url(${imagemEsquerda}) -15% 90% / 40% auto no-repeat,
      url(${imagemDireita}) 110% center / 40% auto no-repeat,
      #000000
    `,
    backgroundColor: '#000000',
    color: '#f5f5f5',
    padding: isScrolled ? '15px 20px' : '40px 20px 30px 20px',
    textAlign: 'center',
    position: 'relative',
    transition: 'all 0.4s ease',
    borderBottom: isScrolled ? '1px solid #333' : 'none',
    boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.3)' : 'none',
    minHeight: isScrolled ? 'auto' : '450px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    overflow: 'hidden'
  };

  return (
    <header style={headerStyle}>
      
      {/* Overlay sutil para melhor legibilidade do texto */}
      <div style={{
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        background: isScrolled 
          ? 'linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)'
          : 'linear-gradient(90deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.4) 100%)',
        zIndex: 1,
        transition: 'all 0.4s ease'
      }} />

      {/* Linha superior apenas com data */}
      <div style={{
        display: isScrolled ? 'none' : 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto 15px auto',
        padding: '0 20px',
        fontSize: '12px',
        color: '#ccc',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        opacity: 0.9,
        position: 'relative',
        zIndex: 2
      }}>
        <span>{new Date().toLocaleDateString('pt-BR', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</span>
      </div>

      {/* Título principal - Centralizado sobre as imagens */}
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
        padding: '0 20px'
      }}>
        <h1 style={{ 
          fontSize: isScrolled ? '1.8rem' : '3.2rem',
          fontWeight: '300',
          margin: '0 0 10px 0',
          fontFamily: "'Georgia', 'Times New Roman', serif",
          letterSpacing: isScrolled ? '0px' : '-0.5px',
          lineHeight: '1.1',
          textShadow: '2px 2px 15px rgba(0,0,0,0.95)',
          transition: 'all 0.4s ease'
        }}>
          <span style={{
            display: 'block',
            fontSize: isScrolled ? '0.8rem' : '1rem',
            fontWeight: '600',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '12px',
            color: '#d4af37',
            opacity: 0.95
          }}>
            Investigação Parlamentar
          </span>
          PEC DA BLINDAGEM
        </h1>

        {/* Linha decorativa */}
        <div style={{
          width: isScrolled ? '50px' : '80px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
          margin: '18px auto',
          opacity: 0.8
        }} />

        <p style={{ 
          fontSize: isScrolled ? '0.85rem' : '1.1rem',
          margin: '0 auto',
          maxWidth: '700px',
          lineHeight: '1.5',
          opacity: 0.95,
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontStyle: 'italic',
          transition: 'all 0.4s ease',
          color: '#f0f0f0',
          textShadow: '1px 1px 8px rgba(0,0,0,0.9)'
        }}>
          {isScrolled 
            ? 'Como cada deputado votou na polêmica proposta que pode blindar autoridades'
            : 'Análise completa do voto de cada deputado federal na proposta que altera o foro privilegiado'
          }
        </p>

        {/* Selo de credibilidade */}
        <div style={{
          display: isScrolled ? 'none' : 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          marginTop: '25px',
          fontSize: '10px',
          color: '#ddd',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          flexWrap: 'wrap'
        }}>
          <span style={{
            padding: '6px 16px',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(0,0,0,0.6)',
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }}>
            🕵️‍♂️ Dados Verificados
          </span>
          <span style={{
            padding: '6px 16px',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(0,0,0,0.6)',
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }}>
            📊 Análise Independente
          </span>
          <span style={{
            padding: '6px 16px',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(0,0,0,0.6)',
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }}>
            ⚖️ Transparência Total
          </span>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div style={{
        position: 'absolute',
        bottom: '15px',
        left: '50%',
        transform: 'translateX(-50%)',
        opacity: isScrolled ? 0 : 1,
        transition: 'opacity 0.3s ease',
        color: '#d4af37',
        fontSize: '11px',
        textAlign: 'center',
        zIndex: 2
      }}>
        <div style={{ animation: 'bounce 2s infinite' }}>↓</div>
        <div style={{ marginTop: '4px', fontSize: '9px', letterSpacing: '1px' }}>
          Role para explorar
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-4px);
          }
          60% {
            transform: translateY(-2px);
          }
        }

        @import url('https://fonts.googleapis.com/css2?family=Georgia:wght@300;400;600;700&display=swap');
      `}</style>
    </header>
  );
};

export default Header;