// Teste de conexão com Supabase
import { supabase } from './lib/supabase.js';

async function testConnection() {
  try {
    // Teste simples de conexão
    const { data, error } = await supabase
      .from('contact_messages')
      .select('count')
      .limit(1);

    if (error) {
      console.error('❌ Erro na conexão:', error.message);
      return false;
    }

    console.log('✅ Conexão com Supabase estabelecida!');
    console.log('📊 Status da tabela contact_messages:', data);
    return true;
  } catch (err) {
    console.error('❌ Erro inesperado:', err);
    return false;
  }
}

testConnection();