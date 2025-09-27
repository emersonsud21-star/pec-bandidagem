const SearchFilters = ({ onFilterChange, filters }) => {
  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '25px 30px',
      margin: '20px auto 30px auto',
      maxWidth: '1200px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Efeito de brilho sutil */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.4), transparent)',
        opacity: 0.6
      }} />
      
      <h3 style={{
        margin: '0 0 20px 0',
        fontSize: '1.4rem',
        fontWeight: '300',
        color: '#333',
        fontFamily: "'Georgia', 'Times New Roman', serif",
        textAlign: 'center',
        letterSpacing: '0.5px'
      }}>
        🔍 Filtros de Busca
      </h3>

      <div style={{
        display: 'flex',
        gap: '25px',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        
        {/* Filtro de Voto */}
        <div style={{ position: 'relative' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '0.85rem',
            color: '#666',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontFamily: 'Arial, sans-serif'
          }}>
            Tipo de Voto
          </label>
          <select 
            value={filters.voto} 
            onChange={(e) => onFilterChange('voto', e.target.value)}
            style={{ 
              padding: '12px 15px',
              paddingRight: '40px',
              borderRadius: '12px',
              border: '2px solid rgba(212, 175, 55, 0.3)',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: '#333',
              fontSize: '14px',
              fontWeight: '500',
              minWidth: '200px',
              cursor: 'pointer',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23d4af37' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 15px center',
              backgroundSize: '16px',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'rgba(212, 175, 55, 0.6)';
              e.target.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)';
              e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            }}
          >
            <option value="all">📊 Todos os votos</option>
            <option value="Sim">✅ A Favor</option>
            <option value="Não">❌ Contra</option>
            <option value="Abstenção">⚪ Abstenção</option>
            <option value="Ausente">👤 Ausente</option>
          </select>
        </div>

        {/* Filtro de Partido */}
        <div style={{ position: 'relative' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '0.85rem',
            color: '#666',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontFamily: 'Arial, sans-serif'
          }}>
            Partido Político
          </label>
          <select 
            value={filters.partido}
            onChange={(e) => onFilterChange('partido', e.target.value)}
            style={{ 
              padding: '12px 15px',
              paddingRight: '40px',
              borderRadius: '12px',
              border: '2px solid rgba(212, 175, 55, 0.3)',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: '#333',
              fontSize: '14px',
              fontWeight: '500',
              minWidth: '200px',
              cursor: 'pointer',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23d4af37' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 15px center',
              backgroundSize: '16px',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'rgba(212, 175, 55, 0.6)';
              e.target.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)';
              e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            }}
          >
            <option value="all">🏛️ Todos os partidos</option>
            <option value="PT">🔴 PT</option>
            <option value="PL">🔵 PL</option>
            <option value="PSDB">🔵 PSDB</option>
            <option value="PSOL">🔴 PSOL</option>
            <option value="PDT">🔴 PDT</option>
            <option value="MDB">🟢 MDB</option>
            <option value="PP">🔵 PP</option>
            <option value="Republicanos">🔵 Republicanos</option>
            <option value="PSD">🟢 PSD</option>
            <option value="PODE">🟡 PODE</option>
            <option value="UNIÃO">🔵 UNIÃO</option>
          </select>
        </div>

        {/* Filtro de Estado (adicionei para mais completude) */}
        <div style={{ position: 'relative' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '0.85rem',
            color: '#666',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            fontFamily: 'Arial, sans-serif'
          }}>
            Estado
          </label>
          <select 
            value={filters.estado || 'all'}
            onChange={(e) => onFilterChange('estado', e.target.value)}
            style={{ 
              padding: '12px 15px',
              paddingRight: '40px',
              borderRadius: '12px',
              border: '2px solid rgba(212, 175, 55, 0.3)',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: '#333',
              fontSize: '14px',
              fontWeight: '500',
              minWidth: '180px',
              cursor: 'pointer',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23d4af37' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 15px center',
              backgroundSize: '16px',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'rgba(212, 175, 55, 0.6)';
              e.target.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)';
              e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            }}
          >
            <option value="all">🗺️ Todos os estados</option>
            <option value="SP">SP - São Paulo</option>
            <option value="RJ">RJ - Rio de Janeiro</option>
            <option value="MG">MG - Minas Gerais</option>
            <option value="RS">RS - Rio Grande do Sul</option>
            {/* Adicione mais estados conforme necessário */}
          </select>
        </div>
      </div>

      {/* Contador de resultados (opcional) */}
      <div style={{
        textAlign: 'center',
        marginTop: '20px',
        padding: '10px',
        fontSize: '0.9rem',
        color: '#666',
        fontStyle: 'italic',
        borderTop: '1px solid rgba(212, 175, 55, 0.2)'
      }}>
        ⚡ Filtros ativos: {filters.voto !== 'all' ? 'Voto • ' : ''}{filters.partido !== 'all' ? 'Partido • ' : ''}{filters.estado !== 'all' ? 'Estado' : ''}
        {filters.voto === 'all' && filters.partido === 'all' && (!filters.estado || filters.estado === 'all') && 'Nenhum filtro aplicado'}
      </div>

      <style>{`
        select:focus {
          outline: none;
          border-color: rgba(212, 175, 55, 0.8) !important;
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1) !important;
        }
        
        option {
          padding: 10px;
          background: white;
          color: #333;
        }
        
        option:hover {
          background: rgba(212, 175, 55, 0.1) !important;
        }
      `}</style>
    </div>
  );
};

export default SearchFilters;