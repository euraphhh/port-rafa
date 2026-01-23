import { supabase } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Teste simples de conexão
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*', { count: 'exact', head: true });

    if (error) {
      return NextResponse.json({
        success: false,
        error: error.message
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Conexão com Supabase estabelecida!',
      totalMessages: data
    });
  } catch (err) {
    return NextResponse.json({
      success: false,
      error: 'Erro inesperado: ' + err
    }, { status: 500 });
  }
}