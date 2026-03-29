// Configurações do Supabase — valores embutidos diretamente para funcionar
// em qualquer hospedagem sem precisar configurar variáveis de ambiente.
// A anon key é pública por design — segurança é garantida pelo RLS no banco.

const SUPABASE_URL =
  import.meta.env.VITE_PUBLIC_SUPABASE_URL as string ||
  'https://avbydxuhmeaglakgozgf.supabase.co';

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY as string ||
  'sb_publishable_vbeLZy_GsnSJsZy_NipU4g_6Ck2RgrM';

export { SUPABASE_URL, SUPABASE_ANON_KEY };
