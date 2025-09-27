import { useState, useMemo } from 'react';

const PartyChart = ({ deputados }) => {
  const [viewMode, setViewMode] = useState('percentage'); // 'percentage' or 'count'
  const [sortBy, setSortBy] = useState('againstPercentage'); // 'againstPercentage', 'name', 'total'

  // Calcular estatísticas por partido
  const partyStats = useMemo(() => {
    const stats = {};
    
    deputados.forEach(deputado => {
      if (!stats[deputado.partido]) {
        stats[deputado.partido] = {
          total: 0,
          sim: 0,
          nao: 0,
          abstencoes: 0,
          ausentes: 0
        };
      }
      
      stats[deputado.partido].total++;
      stats[deputado.partido][deputado.voto === 'Abstenção' ? 'abstencoes' : 
                            deputado.voto === 'Ausente' ? 'ausentes' : 
                            deputado.voto.toLowerCase()]++;
    });

    // Converter para array e calcular porcentagens
    const partiesArray = Object.entries(stats)
      .map(([partido, data]) => ({
        partido,
        ...data,
        againstPercentage: ((data.nao / data.total) * 100).toFixed(1),
        forPercentage: ((data.sim / data.total) * 100).toFixed(1),
        participationPercentage: (((data.sim + data.nao) / data.total) * 100).toFixed(1)
      }));

    // Ordenar conforme seleção
    return partiesArray.sort((a, b) => {
      switch (sortBy) {
        case 'againstPercentage':
          return parseFloat(b.againstPercentage) - parseFloat(a.againstPercentage);
        case 'forPercentage':
          return parseFloat(b.forPercentage) - parseFloat(a.forPercentage);
        case 'total':
          return b.total - a.total;
        case 'name':
          return a.partido.localeCompare(b.partido);
        default:
          return parseFloat(b.againstPercentage) - parseFloat(a.againstPercentage);
      }
    }).slice(0, 12); // Top 12 partidos
  }, [deputados, sortBy]);

  const getPartyColor = (partido) => {
    const colors = {
      'PT': '#E0252D',     // Vermelho
      'PL': '#0B8136',     // Verde
      'PSDB': '#007BBD',   // Azul
      'MDB': '#65BB43',    // Verde claro
      'PSD': '#F9B233',    // Amarelo
      'UNIÃO': '#824EA8',  // Roxo
      'Republicanos': '#FF6B00', // Laranja
      'PSB': '#D81B60',    // Rosa
      'PDT': '#FFCE00',    // Amarelo ouro
      'NOVO': '#FF6B00',   // Laranja
      'PSOL': '#8B4513',   // Marrom
      'PCdoB': '#D32F2F',  // Vermelho escuro
      'PV': '#4CAF50',     // Verde
      'AVANTE': '#FF9800', // Laranja
      'PODE': '#9C27B0'    // Roxo
    };
    return colors[partido] || '#6c757d';
  };

  // Cores para as barras
  const barColors = {
    against: '#28a745',    // Verde para "NÃO" (contra a blindagem)
    for: '#dc3545',        // Vermelho para "SIM" (a favor)
    neutral: '#fd7e14',    // Laranja para neutros
    absent: '#6c757d'      // Cinza para ausentes
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '15px',
      padding: '30px',
      marginBottom: '30px',
      boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
      fontFamily: "'Georgia', 'Times New Roman', serif"
    }}>
      
      {/* Cabeçalho do Gráfico */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <div>
          <h3 style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            margin: '0 0 5px 0',
            color: '#1a1a1a',
            fontFamily: "'Georgia', serif"
          }}>
            📊 Análise por Partido
          </h3>
          <p style={{
            margin: 0,
            color: '#666',
            fontSize: '1.1rem',
            fontStyle: 'italic'
          }}>
            Porcentagem de deputados que votaram CONTRA a PEC da Blindagem
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {/* Seletor de ordenação */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '10px 15px',
              border: '2px solid #e9ecef',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              outline: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit'
            }}
          >
            <option value="againstPercentage">Ordenar por % Contra</option>
            <option value="forPercentage">Ordenar por % a Favor</option>
            <option value="total">Ordenar por Total</option>
            <option value="name">Ordenar por Nome</option>
          </select>
          
          {/* Seletor de visualização */}
          <div style={{ display: 'flex', backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '4px' }}>
            <button
              onClick={() => setViewMode('percentage')}
              style={{
                padding: '8px 16px',
                border: 'none',
                backgroundColor: viewMode === 'percentage' ? '#28a745' : 'transparent',
                color: viewMode === 'percentage' ? 'white' : '#6c757d',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
            >
              %
            </button>
            <button
              onClick={() => setViewMode('count')}
              style={{
                padding: '8px 16px',
                border: 'none',
                backgroundColor: viewMode === 'count' ? '#28a745' : 'transparent',
                color: viewMode === 'count' ? 'white' : '#6c757d',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
            >
              Nº
            </button>
          </div>
        </div>
      </div>

      {/* Legenda */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '25px',
        marginBottom: '30px',
        flexWrap: 'wrap',
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '15px',
            height: '15px',
            backgroundColor: barColors.against,
            borderRadius: '3px'
          }} />
          <span style={{ fontSize: '14px', color: '#495057', fontWeight: '600' }}>✅ Contra a Blindagem</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '15px',
            height: '15px',
            backgroundColor: barColors.for,
            borderRadius: '3px'
          }} />
          <span style={{ fontSize: '14px', color: '#495057', fontWeight: '600' }}>❌ A Favor da Blindagem</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '15px',
            height: '15px',
            backgroundColor: barColors.neutral,
            borderRadius: '3px'
          }} />
          <span style={{ fontSize: '14px', color: '#495057', fontWeight: '600' }}>⚖️ Neutros/Abstenções</span>
        </div>
      </div>

      {/* Container do Gráfico */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px',
        alignItems: 'end'
      }}>
        {partyStats.map((party, index) => (
          <div key={party.partido} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '15px'
          }}>
            {/* Barra vertical */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              width: '60px',
              height: '200px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px 8px 0 0',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
            }}>
              {/* Camada: Ausentes */}
              <div
                style={{
                  height: `${(party.ausentes / party.total) * 100}%`,
                  backgroundColor: barColors.absent,
                  transition: 'height 0.8s ease 0.3s',
                  width: '100%'
                }}
                title={`${party.ausentes} ausentes`}
              />
              
              {/* Camada: Abstenções */}
              <div
                style={{
                  height: `${(party.abstencoes / party.total) * 100}%`,
                  backgroundColor: barColors.neutral,
                  transition: 'height 0.8s ease 0.2s',
                  width: '100%'
                }}
                title={`${party.abstencoes} abstenções`}
              />
              
              {/* Camada: A Favor (vermelho) */}
              <div
                style={{
                  height: `${parseFloat(party.forPercentage)}%`,
                  backgroundColor: barColors.for,
                  transition: 'height 0.8s ease 0.1s',
                  width: '100%'
                }}
                title={`${party.sim} a favor (${party.forPercentage}%)`}
              />
              
              {/* Camada: Contra (verde - destaque principal) */}
              <div
                style={{
                  height: `${parseFloat(party.againstPercentage)}%`,
                  backgroundColor: barColors.against,
                  transition: 'height 0.8s ease',
                  width: '100%',
                  position: 'relative'
                }}
                title={`${party.nao} contra (${party.againstPercentage}%)`}
              >
                {/* Efeito de brilho na barra verde */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '30%',
                  background: 'linear-gradient(transparent, rgba(255,255,255,0.3))',
                  borderRadius: '0 0 8px 8px'
                }} />
              </div>

              {/* Valor percentual dentro da barra */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'white',
                fontSize: '16px',
                fontWeight: 'bold',
                textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                pointerEvents: 'none',
                zIndex: 2
              }}>
                {parseFloat(party.againstPercentage) > 15 ? `${party.againstPercentage}%` : ''}
              </div>
            </div>

            {/* Informações do partido */}
            <div style={{ textAlign: 'center', width: '100%' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '8px'
              }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: getPartyColor(party.partido),
                  borderRadius: '2px'
                }} />
                <span style={{ 
                  fontWeight: '700', 
                  fontSize: '16px',
                  color: '#1a1a1a'
                }}>
                  {party.partido}
                </span>
              </div>
              
              <div style={{ 
                fontSize: '14px', 
                color: '#666',
                marginBottom: '5px'
              }}>
                {viewMode === 'percentage' ? (
                  <>
                    <span style={{ color: barColors.against, fontWeight: '600' }}>{party.againstPercentage}%</span> contra
                    {' • '}
                    <span style={{ color: barColors.for, fontWeight: '600' }}>{party.forPercentage}%</span> a favor
                  </>
                ) : (
                  <>
                    <span style={{ color: barColors.against, fontWeight: '600' }}>{party.nao}</span> contra
                    {' • '}
                    <span style={{ color: barColors.for, fontWeight: '600' }}>{party.sim}</span> a favor
                  </>
                )}
              </div>
              
              <div style={{ 
                fontSize: '12px', 
                color: '#999',
                display: 'flex',
                justifyContent: 'center',
                gap: '10px'
              }}>
                <span>Total: {party.total}</span>
                <span>•</span>
                <span>Participação: {party.participationPercentage}%</span>
              </div>
            </div>

            {/* Barra de progresso horizontal auxiliar */}
            <div style={{
              width: '100%',
              height: '6px',
              backgroundColor: '#e9ecef',
              borderRadius: '3px',
              overflow: 'hidden',
              marginTop: '5px'
            }}>
              <div style={{
                width: `${party.againstPercentage}%`,
                height: '100%',
                backgroundColor: barColors.against,
                borderRadius: '3px',
                transition: 'width 0.8s ease'
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Estatísticas Resumidas */}
      <div style={{
        marginTop: '40px',
        padding: '25px',
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        textAlign: 'center'
      }}>
        <div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: barColors.against }}>
            {Math.round((partyStats.reduce((sum, party) => sum + parseFloat(party.againstPercentage), 0) / 
                         partyStats.length) || 0)}%
          </div>
          <div style={{ fontSize: '14px', color: '#495057', fontWeight: '600' }}>Média de REJEIÇÃO</div>
          <div style={{ fontSize: '12px', color: '#6c757d' }}>à PEC da Blindagem</div>
        </div>
        
        <div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: barColors.for }}>
            {Math.round((partyStats.reduce((sum, party) => sum + parseFloat(party.forPercentage), 0) / 
                         partyStats.length) || 0)}%
          </div>
          <div style={{ fontSize: '14px', color: '#495057', fontWeight: '600' }}>Média de APOIO</div>
          <div style={{ fontSize: '12px', color: '#6c757d' }}>à PEC da Blindagem</div>
        </div>
        
        <div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#667eea' }}>
            {partyStats.length}
          </div>
          <div style={{ fontSize: '14px', color: '#495057', fontWeight: '600' }}>Partidos Analisados</div>
          <div style={{ fontSize: '12px', color: '#6c757d' }}>no gráfico</div>
        </div>
        
        <div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#fd7e14' }}>
            {Math.round((partyStats.reduce((sum, party) => sum + party.total, 0) / 
                         partyStats.reduce((sum, party) => sum + (party.sim + party.nao), 0) * 100) || 0)}%
          </div>
          <div style={{ fontSize: '14px', color: '#495057', fontWeight: '600' }}>Participação Efetiva</div>
          <div style={{ fontSize: '12px', color: '#6c757d' }}>nas votações</div>
        </div>
      </div>

      {/* Nota explicativa */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#e8f5e8',
        borderRadius: '8px',
        borderLeft: '4px solid #28a745'
      }}>
        <p style={{
          margin: 0,
          fontSize: '14px',
          color: '#155724',
          fontStyle: 'italic',
          textAlign: 'center'
        }}>
          💡 <strong>Destaque:</strong> As barras verdes representam a porcentagem de deputados que votaram 
          <strong> CONTRA a PEC da Blindagem</strong> - posicionamento favorável à transparência e contra a impunidade.
        </p>
      </div>
    </div>
  );
};

export default PartyChart;