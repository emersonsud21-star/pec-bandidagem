import { useState, useMemo, useEffect } from "react";
import deputados from "./deputados";
import Header from "./components/Header.jsx";
import DeputadoCard from "./components/DeputadoCard";
import SearchFilters from "./components/SearchFilters";
import DeputadoModal from "./components/DeputadoModal";
import PartyChart from "./components/PartyChart";
import PecInfo from "./components/PecInfo.jsx";

// Cores sólidas para o design
const colors = {
  primary: '#d4af37',
  primaryDark: '#b8941f',
  primaryLight: '#f4e8c1',
  success: '#10b981',
  successLight: '#d1fae5',
  danger: '#ef4444',
  dangerLight: '#fee2e2',
  info: '#3b82f6',
  infoLight: '#dbeafe',
  warning: '#f59e0b',
  warningLight: '#fef3c7',
  gray: '#6b7280',
  grayLight: '#f3f4f6',
  white: '#ffffff',
  background: '#f8fafc'
};

// Hook simples para fotos
const useDeputadosFotos = (deputadosList) => {
  const [fotos, setFotos] = useState({});

  useEffect(() => {
    const fotosMap = {};
    deputadosList.forEach(deputado => {
      if (deputado.id) {
        fotosMap[deputado.nome] = `https://www.camara.leg.br/internet/deputado/bandep/${deputado.id}.jpg`;
      }
    });
    setFotos(fotosMap);
  }, [deputadosList]);

  return { fotos, carregando: false };
};

// Função de busca avançada
const advancedSearch = (deputado, searchTerm) => {
  if (!searchTerm) return true;
  
  const term = searchTerm.toLowerCase();
  
  // Busca por nome
  if (deputado.nome.toLowerCase().includes(term)) return true;
  
  // Busca por partido
  if (deputado.partido.toLowerCase().includes(term)) return true;
  
  // Busca por estado
  if (deputado.estado.toLowerCase().includes(term)) return true;
  
  // Busca por voto
  if (deputado.voto.toLowerCase().includes(term)) return true;
  
  return false;
};

function App() {
  const [busca, setBusca] = useState("");
  const [filters, setFilters] = useState({
    voto: 'all',
    partido: 'all',
    estado: ''
  });
  const [selectedDeputado, setSelectedDeputado] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('deputados');

  const { fotos } = useDeputadosFotos(deputados);

  const resultados = useMemo(() => {
    return deputados.filter((deputado) => {
      const matchesSearch = advancedSearch(deputado, busca);
      const matchesVoto = filters.voto === 'all' || deputado.voto === filters.voto;
      const matchesPartido = filters.partido === 'all' || deputado.partido === filters.partido;
      const matchesEstado = !filters.estado || deputado.estado.toLowerCase().includes(filters.estado.toLowerCase());
      
      return matchesSearch && matchesVoto && matchesPartido && matchesEstado;
    });
  }, [busca, filters]);

  const estatisticas = useMemo(() => ({
    total: deputados.length,
    sim: deputados.filter(d => d.voto === "Sim").length,
    nao: deputados.filter(d => d.voto === "Não").length,
    abstencoes: deputados.filter(d => d.voto === "Abstenção").length,
    ausentes: deputados.filter(d => d.voto === "Ausente").length,
    filtrados: resultados.length
  }), [resultados.length]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleDeputadoClick = (deputado) => {
    setSelectedDeputado(deputado);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedDeputado(null), 300);
  };

  // Função para limpar busca
  const clearSearch = () => {
    setBusca("");
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        handleCloseModal();
      }
      if (e.key === '/' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        document.getElementById('search-input')?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isModalOpen]);

  return (
    <div style={{ 
      minHeight: "100vh", 
      backgroundColor: colors.background,
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      lineHeight: 1.6
    }}>
      <Header />
      
      <PecInfo colors={colors} />

      <div style={{ 
        maxWidth: "1400px", 
        margin: "0 auto", 
        padding: "30px 20px",
        position: 'relative'
      }}>
        
        {/* Elemento decorativo de fundo */}
        <div style={{
          position: 'absolute',
          top: '0',
          right: '0',
          width: '400px',
          height: '400px',
          background: `radial-gradient(circle, ${colors.primaryLight} 0%, transparent 70%)`,
          zIndex: 0
        }} />

        {/* BARRA DE BUSCA PRINCIPAL */}
        <div style={{
          backgroundColor: colors.white,
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '24px',
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
          border: `1px solid ${colors.primaryLight}`,
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            {/* Campo de Busca */}
            <div style={{
              position: 'relative',
              flex: '1 1 400px',
              minWidth: '300px'
            }}>
              <input
                id="search-input"
                type="text"
                placeholder="Buscar deputados por nome, partido ou estado..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 20px 16px 50px',
                  border: `2px solid ${colors.primaryLight}`,
                  borderRadius: '12px',
                  fontSize: '15px',
                  outline: 'none',
                  backgroundColor: colors.white,
                  transition: 'all 0.3s ease',
                  fontFamily: 'inherit'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.primary;
                  e.target.style.boxShadow = `0 0 0 3px ${colors.primaryLight}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.primaryLight;
                  e.target.style.boxShadow = 'none';
                }}
              />
              <div style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '1.1em',
                color: colors.primary
              }}>
                🔍
              </div>
              
              {/* Botão Limpar Busca */}
              {busca && (
                <button
                  onClick={clearSearch}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: colors.gray,
                    cursor: 'pointer',
                    padding: '4px',
                    borderRadius: '50%',
                    transition: 'all 0.2s ease',
                    fontSize: '16px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = colors.primaryLight;
                    e.target.style.color = colors.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = colors.gray;
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Contador de Resultados */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              backgroundColor: colors.primaryLight,
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              color: colors.primary,
              whiteSpace: 'nowrap'
            }}>
              <span>📊</span>
              <span>{resultados.length} de {deputados.length} deputados</span>
            </div>
          </div>

          {/* Dica de Busca */}
          <div style={{
            fontSize: '12px',
            color: colors.gray,
            fontStyle: 'italic',
            marginTop: '12px'
          }}>
            💡 Dica: Busque por nome, partido (ex: "PL") ou estado (ex: "SP")
          </div>

          {/* Sugestões de Busca Rápida */}
          <div style={{
            display: 'flex',
            gap: '8px',
            marginTop: '16px',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <span style={{
              fontSize: '12px',
              color: colors.gray,
              fontWeight: '500'
            }}>
              Buscar rapidamente:
            </span>
            {[
              { label: 'Todos', value: '' },
              { label: 'A Favor ✅', value: 'Sim' },
              { label: 'Contra ❌', value: 'Não' },
              { label: 'PL', value: 'PL' },
              { label: 'PT', value: 'PT' },
              { label: 'SP', value: 'SP' },
              { label: 'RJ', value: 'RJ' }
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => setBusca(item.value)}
                style={{
                  padding: '6px 12px',
                  border: `1px solid ${colors.primaryLight}`,
                  backgroundColor: busca === item.value ? colors.primary : 'transparent',
                  color: busca === item.value ? colors.white : colors.primary,
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  if (busca !== item.value) {
                    e.target.style.backgroundColor = colors.primaryLight;
                  }
                }}
                onMouseLeave={(e) => {
                  if (busca !== item.value) {
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Abas de Navegação */}
        <div style={{
          backgroundColor: colors.white,
          borderRadius: '16px',
          padding: '6px',
          marginBottom: '32px',
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
          border: `1px solid ${colors.primaryLight}`,
          display: 'flex',
          gap: '4px',
          position: 'relative',
          zIndex: 1
        }}>
          <button
            onClick={() => setActiveTab('deputados')}
            style={{
              flex: 1,
              padding: '16px 24px',
              border: 'none',
              backgroundColor: activeTab === 'deputados' ? colors.primary : 'transparent',
              color: activeTab === 'deputados' ? colors.white : colors.gray,
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== 'deputados') {
                e.target.style.backgroundColor = colors.primaryLight;
                e.target.style.color = colors.primaryDark;
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'deputados') {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = colors.gray;
              }
            }}
          >
            <span style={{ fontSize: '1.1em' }}>👥</span>
            Lista de Deputados
          </button>
          
          <button
            onClick={() => setActiveTab('analise')}
            style={{
              flex: 1,
              padding: '16px 24px',
              border: 'none',
              backgroundColor: activeTab === 'analise' ? colors.primary : 'transparent',
              color: activeTab === 'analise' ? colors.white : colors.gray,
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== 'analise') {
                e.target.style.backgroundColor = colors.primaryLight;
                e.target.style.color = colors.primaryDark;
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'analise') {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = colors.gray;
              }
            }}
          >
            <span style={{ fontSize: '1.1em' }}>📊</span>
            Análise por Partido
          </button>
        </div>

        {/* CONTEÚDO DA ABA DEPUTADOS */}
        {activeTab === 'deputados' && (
          <>
            {/* Estatísticas Rápidas - Versão Compacta */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px',
              marginBottom: '32px',
              position: 'relative',
              zIndex: 1
            }}>
              {[
                { 
                  label: 'Total', 
                  value: estatisticas.total, 
                  color: colors.primary, 
                  icon: '👥'
                },
                { 
                  label: 'A Favor', 
                  value: estatisticas.sim, 
                  color: colors.success, 
                  icon: '✅'
                },
                { 
                  label: 'Contra', 
                  value: estatisticas.nao, 
                  color: colors.danger, 
                  icon: '❌'
                },
                { 
                  label: 'Filtrados', 
                  value: estatisticas.filtrados, 
                  color: colors.info, 
                  icon: '🔍'
                }
              ].map((item, index) => (
                <div key={index} style={{
                  backgroundColor: colors.white,
                  padding: '16px 12px',
                  borderRadius: '10px',
                  boxShadow: '0 1px 6px rgba(0, 0, 0, 0.03)',
                  textAlign: 'center',
                  border: `1px solid #f0f0f0`,
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  minHeight: '80px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 3px 12px rgba(0, 0, 0, 0.08)';
                  e.currentTarget.style.borderColor = item.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 6px rgba(0, 0, 0, 0.03)';
                  e.currentTarget.style.borderColor = '#f0f0f0';
                }}
                >
                  {/* Ícone lateral */}
                  <div style={{ 
                    fontSize: '1.2rem',
                    padding: '8px',
                    backgroundColor: `${item.color}15`,
                    borderRadius: '8px',
                    minWidth: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {item.icon}
                  </div>
                  
                  {/* Conteúdo textual */}
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <div style={{ 
                      fontSize: '1.8rem',
                      fontWeight: '700', 
                      color: item.color,
                      lineHeight: '1'
                    }}>
                      {item.value}
                    </div>
                    <div style={{ 
                      color: colors.gray, 
                      fontSize: '12px',
                      fontWeight: '500',
                      marginTop: '2px'
                    }}>
                      {item.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Filtros */}
            <SearchFilters onFilterChange={handleFilterChange} filters={filters} colors={colors} />

            {/* Lista de Resultados */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {resultados.length > 0 ? (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
                  gap: '20px',
                  marginBottom: '32px'
                }}>
                  {resultados.map((deputado, index) => (
                    <DeputadoCard
                      key={index}
                      deputado={deputado}
                      onDetailsClick={handleDeputadoClick}
                      fotoUrl={fotos[deputado.nome]}
                      colors={colors}
                    />
                  ))}
                </div>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: colors.gray,
                  backgroundColor: colors.white,
                  borderRadius: '16px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
                  border: `1px solid ${colors.primaryLight}`,
                  marginBottom: '32px'
                }}>
                  <div style={{ 
                    fontSize: '64px', 
                    marginBottom: '16px',
                    opacity: 0.7 
                  }}>
                    🔍
                  </div>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    marginBottom: '12px',
                    color: '#374151',
                    fontWeight: '600'
                  }}>
                    Nenhum deputado encontrado
                  </h3>
                  <p style={{ 
                    fontSize: '1rem',
                    opacity: 0.8 
                  }}>
                    Tente ajustar os filtros ou a busca por "{busca}"
                  </p>
                </div>
              )}
            </div>

            {/* Gráfico na aba de deputados */}
            {resultados.length > 0 && (
              <div style={{
                backgroundColor: colors.white,
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
                border: `1px solid ${colors.primaryLight}`,
                marginBottom: '32px'
              }}>
                <PartyChart deputados={resultados} colors={colors} />
              </div>
            )}
          </>
        )}

        {/* CONTEÚDO DA ABA ANÁLISE */}
        {activeTab === 'analise' && (
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              backgroundColor: colors.white,
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
              border: `1px solid ${colors.primaryLight}`,
              marginBottom: '24px'
            }}>
              <PartyChart deputados={deputados} colors={colors} />
            </div>
            
            {/* Estatísticas Gerais */}
            <div style={{
              backgroundColor: colors.white,
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
              border: `1px solid ${colors.primaryLight}`
            }}>
              <h3 style={{ 
                textAlign: 'center', 
                marginBottom: '24px',
                color: '#374151',
                fontSize: '1.75rem',
                fontWeight: '600'
              }}>
                📈 Visão Geral da Votação
              </h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '24px',
                textAlign: 'center'
              }}>
                <div>
                  <div style={{ 
                    fontSize: '3rem', 
                    fontWeight: '700', 
                    color: colors.success
                  }}>
                    {((estatisticas.sim / estatisticas.total) * 100).toFixed(1)}%
                  </div>
                  <div style={{ 
                    color: colors.gray, 
                    fontSize: '1rem',
                    fontWeight: '500'
                  }}>
                    ✅ A Favor
                  </div>
                </div>
                <div>
                  <div style={{ 
                    fontSize: '3rem', 
                    fontWeight: '700', 
                    color: colors.danger
                  }}>
                    {((estatisticas.nao / estatisticas.total) * 100).toFixed(1)}%
                  </div>
                  <div style={{ 
                    color: colors.gray, 
                    fontSize: '1rem',
                    fontWeight: '500'
                  }}>
                    ❌ Contra
                  </div>
                </div>
                <div>
                  <div style={{ 
                    fontSize: '3rem', 
                    fontWeight: '700', 
                    color: colors.primary
                  }}>
                    {estatisticas.total}
                  </div>
                  <div style={{ 
                    color: colors.gray, 
                    fontSize: '1rem',
                    fontWeight: '500'
                  }}>
                    👥 Total
                  </div>
                </div>
                <div>
                  <div style={{ 
                    fontSize: '3rem', 
                    fontWeight: '700', 
                    color: colors.warning
                  }}>
                    {estatisticas.abstencoes + estatisticas.ausentes}
                  </div>
                  <div style={{ 
                    color: colors.gray, 
                    fontSize: '1rem',
                    fontWeight: '500'
                  }}>
                    ⚪ Indecisos
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <DeputadoModal
          deputado={selectedDeputado}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          colors={colors}
        />

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            font-family: 'Inter', sans-serif;
          }
          
          @media (max-width: 768px) {
            .search-container {
              flex-direction: column;
              gap: 12px;
            }
            .search-input {
              min-width: 100% !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}

export default App;