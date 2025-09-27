// Script para buscar IDs dos deputados automaticamente
import { deputadosAPI } from '../services/deputadosAPI';
import deputados from '../deputados';

export const buscarIdsDeputados = async () => {
  console.log('🔄 Buscando IDs dos deputados...');
  
  const deputadosAtualizados = [];
  
  for (const deputado of deputados) {
    try {
      const resultado = await deputadosAPI.buscarDeputadoPorNome(deputado.nome);
      
      if (resultado) {
        deputadosAtualizados.push({
          ...deputado,
          id: resultado.id
        });
        console.log(`✅ ${deputado.nome} -> ID: ${resultado.id}`);
      } else {
        deputadosAtualizados.push(deputado);
        console.warn(`⚠️ Não encontrado: ${deputado.nome}`);
      }
      
      // Delay para não sobrecarregar a API
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`❌ Erro em ${deputado.nome}:`, error);
      deputadosAtualizados.push(deputado);
    }
  }
  
  console.log('🎉 Busca concluída!');
  console.log('Deputados atualizados:');
  console.log(JSON.stringify(deputadosAtualizados, null, 2));
  
  return deputadosAtualizados;
};

// Para executar e obter os IDs:
// buscarIdsDeputados().then(console.log);