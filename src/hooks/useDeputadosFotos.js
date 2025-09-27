import { useState, useEffect } from 'react';
import { deputadosAPI } from '../services/deputadosAPI';

export const useDeputadosFotos = (deputadosList) => {
  const [fotos, setFotos] = useState({});
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregarFotos = async () => {
      setCarregando(true);
      const fotosMap = {};

      // Para cada deputado, tentar encontrar a foto
      for (const deputado of deputadosList) {
        try {
          let idDeputado = deputado.id;

          // Se não tiver ID, tentar buscar pelo nome
          if (!idDeputado) {
            const deputadoAPI = await deputadosAPI.buscarDeputadoPorNome(deputado.nome);
            if (deputadoAPI) {
              idDeputado = deputadoAPI.id;
            }
          }

          if (idDeputado) {
            fotosMap[deputado.nome] = deputadosAPI.gerarFotoUrl(idDeputado);
          }
        } catch (error) {
          console.warn(`Não foi possível carregar foto para ${deputado.nome}:`, error);
        }
      }

      setFotos(fotosMap);
      setCarregando(false);
    };

    carregarFotos();
  }, [deputadosList]);

  return { fotos, carregando };
};