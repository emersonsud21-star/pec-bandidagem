const DeputadoCard = ({ deputado, fotoUrl, onDetailsClick }) => {
  // Cores sofisticadas baseadas no voto
  const votoInfo = {
    'Sim': { 
      bg: 'rgba(16, 185, 129, 0.1)', 
      text: '#10b981',
      border: '2px solid rgba(16, 185, 129, 0.3)',
      icon: '✅'
    },
    'Não': { 
      bg: 'rgba(239, 68, 68, 0.1)', 
      text: '#ef4444',
      border: '2px solid rgba(239, 68, 68, 0.3)',
      icon: '❌'
    },
    'Abstenção': { 
      bg: 'rgba(245, 158, 11, 0.1)', 
      text: '#f59e0b',
      border: '2px solid rgba(245, 158, 11, 0.3)',
      icon: '⚪'
    },
    'Ausente': { 
      bg: 'rgba(107, 114, 128, 0.1)', 
      text: '#6b7280',
      border: '2px solid rgba(107, 114, 128, 0.3)',
      icon: '👤'
    }
  }[deputado.voto] || { 
    bg: 'rgba(107, 114, 128, 0.1)', 
    text: '#6b7280',
    border: '2px solid rgba(107, 114, 128, 0.3)',
    icon: '📊'
  };

  // Cores dos partidos
  const getPartidoColor = (partido) => {
    const esquerdas = ['PT', 'PSOL', 'PCdoB', 'PDT'];
    const direitas = ['PL', 'PSDB', 'PP', 'Republicanos', 'UNIÃO'];
    const centros = ['MDB', 'PSD', 'PODE'];
    
    if (esquerdas.includes(partido)) return '#dc2626';
    if (direitas.includes(partido)) return '#2563eb';
    if (centros.includes(partido)) return '#16a34a';
    return '#7c3aed';
  };

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '25px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      cursor: 'pointer',
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      minHeight: '120px'
    }}
    onClick={() => onDetailsClick(deputado)}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.08)';
    }}
    >
      
      {/* Etiqueta para deputados que votaram SIM - Integrada sem bordas */}
      {deputado.voto === 'Sim' && (
        <div style={{
          position: 'absolute',
          top: '0',
          right: '0',
          zIndex: 2,
          pointerEvents: 'none',
          overflow: 'hidden',
          width: '80px',
          height: '80px'
        }}>
          <img 
            src="/images/etiqueta.png" 
            alt="A Favor da PEC"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
              opacity: 0.9,
              transform: 'scale(1.1)'
            }}
          />
        </div>
      )}

      {/* Linha lateral colorida baseada no partido */}
      <div style={{
        position: 'absolute',
        left: '0',
        top: '0',
        bottom: '0',
        width: '5px',
        backgroundColor: getPartidoColor(deputado.partido),
        borderTopLeftRadius: '20px',
        borderBottomLeftRadius: '20px'
      }} />

      {/* Foto do deputado */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {fotoUrl ? (
          <img 
            src={fotoUrl}
            alt={deputado.nome}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid white',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              position: 'relative',
              zIndex: 2
            }}
          />
        ) : (
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${getPartidoColor(deputado.partido)}, #d4af37)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.5rem',
            border: '3px solid white',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
            position: 'relative',
            zIndex: 2
          }}>
            {deputado.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
        )}
        
        {/* Badge do voto na foto */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          right: '0',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          backgroundColor: votoInfo.text,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          color: 'white',
          border: '2px solid white',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          zIndex: 3
        }}>
          {votoInfo.icon}
        </div>
      </div>
      
      {/* Informações do deputado */}
      <div style={{ flex: 1, minWidth: 0, position: 'relative', zIndex: 1 }}>
        <h3 style={{ 
          margin: '0 0 8px 0', 
          fontSize: '1.3rem',
          fontWeight: '600',
          color: '#333',
          fontFamily: "'Georgia', 'Times New Roman', serif",
          lineHeight: '1.2'
        }}>
          {deputado.nome}
        </h3>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          marginBottom: '12px',
          flexWrap: 'wrap'
        }}>
          <span style={{
            padding: '4px 12px',
            backgroundColor: getPartidoColor(deputado.partido),
            color: 'white',
            borderRadius: '15px',
            fontSize: '0.8rem',
            fontWeight: '600',
            boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
          }}>
            {deputado.partido}
          </span>
          
          <span style={{
            padding: '4px 12px',
            backgroundColor: '#f3f4f6',
            color: '#374151',
            borderRadius: '15px',
            fontSize: '0.8rem',
            fontWeight: '600',
            border: '1px solid #e5e7eb'
          }}>
            {deputado.estado}
          </span>
        </div>
        
        {/* Barra de destaque do voto */}
        <div style={{
          backgroundColor: votoInfo.bg,
          border: votoInfo.border,
          padding: '10px 15px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginTop: '10px'
        }}>
          <span style={{ fontSize: '1.1rem' }}>
            {votoInfo.icon}
          </span>
          <span style={{ 
            color: votoInfo.text,
            fontSize: '0.9rem',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Votou {deputado.voto.toLowerCase()}
          </span>
        </div>
      </div>

      {/* Indicador de clique */}
      <div style={{
        color: '#d4af37',
        fontSize: '1.2rem',
        opacity: 0.7,
        transition: 'all 0.3s ease',
        position: 'relative',
        zIndex: 1
      }}>
        →
      </div>

      {/* Efeito de brilho no hover */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent)',
        transition: 'left 0.6s ease',
        pointerEvents: 'none',
        zIndex: 0
      }} 
      className="card-glow"
      />

      <style>{`
        div[style]:hover .card-glow {
          left: 100%;
        }
      `}</style>
    </div>
  );
};

export default DeputadoCard;