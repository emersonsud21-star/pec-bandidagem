// Serviço para buscar dados dos deputados da API da Câmara
const DEPUTADOS_API_URL = 'https://dadosabertos.camara.leg.br/api/v2/deputados';

export const deputadosAPI = {
  // Buscar lista de todos os deputados
  async buscarTodosDeputados() {
    try {
      const response = await fetch(`${DEPUTADOS_API_URL}?itens=1000&ordem=ASC&ordenarPor=nome`);
      const data = await response.json();
      return data.dados;
    } catch (error) {
      console.error('Erro ao buscar deputados:', error);
      return [];
    }
  },

  // Buscar deputado por nome
  async buscarDeputadoPorNome(nome) {
    try {
      const response = await fetch(`${DEPUTADOS_API_URL}?nome=${encodeURIComponent(nome)}&itens=10`);
      const data = await response.json();
      return data.dados[0]; // Retorna o primeiro resultado
    } catch (error) {
      console.error('Erro ao buscar deputado:', error);
      return null;
    }
  },

  // Gerar URL da foto do deputado
  gerarFotoUrl(idDeputado, tamanho = '2x3') {
    // tamanhos disponíveis: '1x1', '2x3', '4x6', '6x9'
    return `https://www.camara.leg.br/internet/deputado/bandep/${idDeputado}.jpg`;
  },

  // Gerar URL do perfil completo
  gerarPerfilUrl(idDeputado) {
    return `https://www.camara.leg.br/deputados/${idDeputado}`;
  }
};

// Mapeamento de nomes para IDs (cache inicial)
export const deputadosMap = {
  // Este mapeamento pode ser preenchido automaticamente pela API
};