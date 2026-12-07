export function onRequestGet({ env }) {
  return Response.json(
    {
      supabaseUrl: env.SUPABASE_URL || '',
      supabaseAnonKey: env.SUPABASE_ANON_KEY || ''
    },
    {
      headers: {
        'cache-control': 'no-store'
      }
    }
  );
}
