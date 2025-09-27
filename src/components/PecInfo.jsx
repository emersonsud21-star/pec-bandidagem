import { useState } from 'react';

const PecInfo = ({ colors }) => {
  const [showPecInfo, setShowPecInfo] = useState(false);

  return (
    <>
      {/* BOTÃO INFORMATIVO */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        margin: '16px auto 0 auto',
        maxWidth: '1200px',
        position: 'relative',
        zIndex: 1
      }}>
        <button
          onClick={() => setShowPecInfo(!showPecInfo)}
          style={{
            backgroundColor: showPecInfo ? colors.primaryDark : colors.primary,
            border: `2px solid ${colors.primary}`,
            borderRadius: '12px',
            padding: '12px 24px',
            color: colors.white,
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontFamily: 'inherit',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 2px 8px rgba(212, 175, 55, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = colors.primaryDark;
            e.target.style.transform = 'translateY(-1px)';
            e.target.style.boxShadow = '0 4px 12px rgba(212, 175, 55, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = showPecInfo ? colors.primaryDark : colors.primary;
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 2px 8px rgba(212, 175, 55, 0.3)';
          }}
        >
          <span style={{ fontSize: '1.1em' }}>❓</span>
          {showPecInfo ? 'Fechar Informações' : 'Não sabe o que é a PEC da Blindagem? Clique aqui'}
        </button>
      </div>

      {/* SEÇÃO INFORMATIVA */}
      {showPecInfo && (
        <div style={{
          backgroundColor: colors.white,
          borderRadius: '16px',
          padding: '28px',
          margin: '16px auto 24px auto',
          maxWidth: '1200px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: `1px solid ${colors.primaryLight}`,
          position: 'relative',
          zIndex: 1,
          borderLeft: `4px solid ${colors.primary}`,
          animation: 'fadeIn 0.3s ease-in-out'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
            gap: '12px'
          }}>
            <div style={{
              backgroundColor: colors.primary,
              borderRadius: '10px',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.3rem',
              color: colors.white
            }}>
              ⚖️
            </div>
            <h3 style={{
              color: '#374151',
              fontSize: '1.5rem',
              fontWeight: '600',
              margin: 0
            }}>
              Entenda a PEC da Blindagem
            </h3>
          </div>
          
          <div style={{
            color: '#4b5563',
            lineHeight: '1.7',
            fontSize: '15px'
          }}>
            <p style={{ marginBottom: '16px' }}>
              A <strong style={{ color: colors.primary }}>PEC da Blindagem</strong> (Proposta de Emenda à Constituição) 
              é uma medida legislativa que busca criar mecanismos para dificultar a investigação, 
              processamento e punição de autoridades públicas por supostos abusos de autoridade.
            </p>
            
            <div style={{
              backgroundColor: colors.primaryLight,
              borderLeft: `3px solid ${colors.primary}`,
              padding: '16px',
              margin: '16px 0',
              borderRadius: '0 8px 8px 0'
            }}>
              <h4 style={{ 
                color: colors.primary, 
                marginBottom: '12px',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}>
                🚨 Por que essa PEC é tão prejudicial à democracia brasileira:
              </h4>
              
              <ul style={{ 
                margin: 0, 
                paddingLeft: '0',
                listStyleType: 'none'
              }}>
                {[
                  "Enfraquecimento do combate à corrupção: Cria obstáculos para investigações",
                  "Foro privilegiado ampliado: Estende proteções especiais a mais autoridades",
                  "Impunidade institucionalizada: Dificulta a punição de irregularidades",
                  "Desigualdade perante a lei: Cria duas categorias de cidadãos",
                  "Retrocesso democrático: Representa um passo atrás na transparência"
                ].map((item, index) => (
                  <li key={index} style={{ 
                    marginBottom: '8px', 
                    paddingLeft: '20px', 
                    position: 'relative' 
                  }}>
                    <span style={{ 
                      position: 'absolute', 
                      left: '0', 
                      color: colors.primary, 
                      fontWeight: 'bold' 
                    }}>•</span>
                    <strong>{item.split(':')[0]}:</strong>{item.split(':')[1]}
                  </li>
                ))}
              </ul>
            </div>
            
            <p style={{ 
              marginBottom: '0',
              fontStyle: 'italic',
              color: colors.gray,
              borderTop: `1px solid ${colors.primaryLight}`,
              paddingTop: '16px',
              textAlign: 'center',
              fontSize: '14px'
            }}>
              "Uma democracia saudável exige que todos sejam iguais perante a lei, 
              sem privilégios ou blindagens para autoridades públicas."
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};

export default PecInfo;