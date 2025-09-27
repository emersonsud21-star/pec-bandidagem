const DeputadoModal = ({ deputado, isOpen, onClose }) => {
  if (!isOpen || !deputado) return null;

  // Função para determinar a cor baseada no voto
  const getVotoColor = (voto) => {
    switch(voto) {
      case 'Sim': return '#10b981'; // Verde
      case 'Não': return '#ef4444'; // Vermelho
      case 'Abstenção': return '#f59e0b'; // Amarelo
      case 'Ausente': return '#6b7280'; // Cinza
      default: return '#6b7280';
    }
  };

  // Função para determinar o ícone baseado no voto
  const getVotoIcon = (voto) => {
    switch(voto) {
      case 'Sim': return '✅';
      case 'Não': return '❌';
      case 'Abstenção': return '⚪';
      case 'Ausente': return '👤';
      default: return '📊';
    }
  };

  // Função para determinar a cor do partido
  const getPartidoColor = (partido) => {
    const esquerdas = ['PT', 'PSOL', 'PCdoB', 'PDT'];
    const direitas = ['PL', 'PSDB', 'PP', 'Republicanos', 'UNIÃO'];
    const centros = ['MDB', 'PSD', 'PODE'];
    
    if (esquerdas.includes(partido)) return '#dc2626';
    if (direitas.includes(partido)) return '#2563eb';
    if (centros.includes(partido)) return '#16a34a';
    return '#7c3aed';
  };

  // URL padrão para foto de deputado (caso não tenha foto)
  const getFotoUrl = () => {
    if (deputado.foto) return deputado.foto;
    
    // Fallback para API da Câmara ou avatar personalizado
    return `https://www.camara.leg.br/internet/deputado/bandep/${deputado.id}.jpg`;
  };

  // Fallback para avatar com iniciais se a foto não carregar
  const handleImageError = (e) => {
    e.target.style.display = 'none';
    const fallback = e.target.parentNode.querySelector('.avatar-fallback');
    if (fallback) fallback.style.display = 'flex';
  };

  // Iniciais do nome para fallback
  const getIniciais = (nome) => {
    return nome.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px',
      opacity: isOpen ? 1 : 0,
      transition: 'opacity 0.3s ease'
    }}
    onClick={onClose}
    >
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        padding: '40px',
        borderRadius: '25px',
        maxWidth: '500px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        position: 'relative',
        transform: isOpen ? 'scale(1)' : 'scale(0.9)',
        transition: 'transform 0.3s ease',
        fontFamily: "'Georgia', 'Times New Roman', serif"
      }}
      onClick={(e) => e.stopPropagation()}
      >
        
        {/* Botão de fechar */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(0, 0, 0, 0.1)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            fontSize: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            transition: 'all 0.3s ease',
            zIndex: 10
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(212, 175, 55, 0.2)';
            e.target.style.color = '#d4af37';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(0, 0, 0, 0.1)';
            e.target.style.color = '#666';
          }}
        >
          ×
        </button>

        {/* Header do modal com foto */}
        <div style={{
          textAlign: 'center',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '2px solid rgba(212, 175, 55, 0.3)',
          position: 'relative'
        }}>
          
          {/* Container da foto */}
          <div style={{
            position: 'relative',
            width: '120px',
            height: '120px',
            margin: '0 auto 20px auto',
            borderRadius: '50%',
            overflow: 'hidden',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
            border: '4px solid white'
          }}>
            {/* Foto do deputado */}
            <img 
              src={getFotoUrl()}
              alt={`Foto de ${deputado.nome}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
              onError={handleImageError}
            />
            
            {/* Fallback avatar */}
            <div 
              className="avatar-fallback"
              style={{
                display: 'none',
                width: '100%',
                height: '100%',
                background: `linear-gradient(135deg, ${getPartidoColor(deputado.partido)}, #d4af37)`,
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                color: 'white',
                fontWeight: 'bold',
                position: 'absolute',
                top: 0,
                left: 0
              }}
            >
              {getIniciais(deputado.nome)}
            </div>

            {/* Badge do voto na foto */}
            <div style={{
              position: 'absolute',
              bottom: '5px',
              right: '5px',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: getVotoColor(deputado.voto),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              color: 'white',
              border: '2px solid white',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
            }}>
              {getVotoIcon(deputado.voto)}
            </div>
          </div>
          
          <h2 style={{
            margin: '0 0 10px 0',
            fontSize: '1.8rem',
            fontWeight: '300',
            color: '#333',
            lineHeight: '1.2'
          }}>
            {deputado.nome}
          </h2>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '15px',
            flexWrap: 'wrap'
          }}>
            <span style={{
              padding: '6px 15px',
              backgroundColor: getPartidoColor(deputado.partido),
              color: 'white',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>
              {deputado.partido}
            </span>
            
            <span style={{
              padding: '6px 15px',
              backgroundColor: '#f3f4f6',
              color: '#374151',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: '600',
              border: '1px solid #e5e7eb'
            }}>
              {deputado.estado}
            </span>
          </div>
        </div>

        {/* Informações do voto */}
        <div style={{
          backgroundColor: 'rgba(243, 244, 246, 0.5)',
          borderRadius: '15px',
          padding: '25px',
          marginBottom: '25px',
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '-15px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: getVotoColor(deputado.voto),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            color: 'white',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            border: '4px solid white'
          }}>
            {getVotoIcon(deputado.voto)}
          </div>
          
          <div style={{ marginTop: '30px' }}>
            <h3 style={{
              margin: '0 0 5px 0',
              fontSize: '1.3rem',
              fontWeight: '600',
              color: '#333'
            }}>
              Voto: <span style={{ color: getVotoColor(deputado.voto) }}>
                {deputado.voto}
              </span>
            </h3>
            
            <p style={{
              margin: 0,
              color: '#666',
              fontSize: '0.95rem',
              lineHeight: '1.4'
            }}>
              {deputado.voto === 'Sim' && 'Votou a FAVOR da PEC da Blindagem'}
              {deputado.voto === 'Não' && 'Votou CONTRA a PEC da Blindagem'}
              {deputado.voto === 'Abstenção' && 'Manteve ABSTENÇÃO na votação'}
              {deputado.voto === 'Ausente' && 'Esteve AUSENTE durante a votação'}
            </p>
          </div>
        </div>

        {/* Informações adicionais */}
        <div style={{
          display: 'grid',
          gap: '15px',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 0',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
          }}>
            <span style={{ color: '#666', fontWeight: '500' }}>Legislatura:</span>
            <span style={{ color: '#333', fontWeight: '600' }}>57ª (2023-2027)</span>
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 0',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
          }}>
            <span style={{ color: '#666', fontWeight: '500' }}>Condição:</span>
            <span style={{ color: '#333', fontWeight: '600' }}>Titular</span>
          </div>
          
          {deputado.email && (
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '12px 0',
              borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Email:</span>
              <span style={{ color: '#333', fontWeight: '600', fontSize: '0.9rem' }}>
                {deputado.email}
              </span>
            </div>
          )}
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 0',
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
          }}>
            <span style={{ color: '#666', fontWeight: '500' }}>Telefone:</span>
            <span style={{ color: '#333', fontWeight: '600' }}>(61) 3215-5000</span>
          </div>
        </div>

        {/* Ações */}
        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'center'
        }}>
          <button style={{
            padding: '12px 25px',
            backgroundColor: '#d4af37',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '0.9rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            flex: 1
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#b8941f';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#d4af37';
            e.target.style.transform = 'translateY(0)';
          }}
          >
            📞 Contatar Deputado
          </button>
          
          <button style={{
            padding: '12px 25px',
            backgroundColor: 'transparent',
            color: '#d4af37',
            border: '2px solid #d4af37',
            borderRadius: '10px',
            fontSize: '0.9rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            flex: 1
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.transform = 'translateY(0)';
          }}
          >
            📊 Ver Histórico
          </button>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          marginTop: '25px',
          paddingTop: '20px',
          borderTop: '1px solid rgba(0, 0, 0, 0.1)',
          fontSize: '0.8rem',
          color: '#999'
        }}>
          Dados atualizados em {new Date().toLocaleDateString('pt-BR')}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default DeputadoModal;