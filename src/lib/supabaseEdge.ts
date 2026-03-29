import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config';

const BASE_URL = `${SUPABASE_URL}/functions/v1`;

async function safeParseJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text || text.trim() === '') return null;
  try {
    return JSON.parse(text);
  } catch {
    console.error('[supabaseEdge] Resposta não é JSON válida:', text.slice(0, 200));
    return null;
  }
}

export async function callEdgeFunction<T = unknown>(
  slug: string,
  body?: unknown,
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_ANON_KEY,
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${BASE_URL}/${slug}`, {
      method: body !== undefined ? 'POST' : 'GET',
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    console.error('[supabaseEdge] Erro de rede:', networkErr);
    throw new Error('Sem conexão com o servidor. Verifique sua internet e tente novamente.');
  }

  const data = await safeParseJson(res) as Record<string, unknown> | null;

  if (!res.ok) {
    const msg = data?.error as string | undefined
      ?? data?.message as string | undefined
      ?? `Erro ${res.status} na requisição`;
    throw new Error(msg);
  }

  return (data ?? {}) as T;
}

export async function getEdgeFunction<T = unknown>(
  slug: string,
  params?: Record<string, string>,
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_ANON_KEY,
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const url = new URL(`${BASE_URL}/${slug}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v) url.searchParams.set(k, v);
    });
  }

  let res: Response;
  try {
    res = await fetch(url.toString(), { method: 'GET', headers });
  } catch (networkErr) {
    console.error('[supabaseEdge] Erro de rede:', networkErr);
    throw new Error('Sem conexão com o servidor. Verifique sua internet e tente novamente.');
  }

  const data = await safeParseJson(res) as Record<string, unknown> | null;

  if (!res.ok) {
    const msg = data?.error as string | undefined
      ?? data?.message as string | undefined
      ?? `Erro ${res.status} na requisição`;
    throw new Error(msg);
  }

  return (data ?? {}) as T;
}
