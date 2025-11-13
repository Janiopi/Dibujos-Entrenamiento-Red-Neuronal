import { createClient } from '@supabase/supabase-js';

// Las credenciales se cargan desde las variables de entorno
// En Vite, las variables deben empezar con VITE_
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validar que las credenciales estén configuradas
if (!supabaseUrl || !supabaseKey) {
  console.error('⚠️ Faltan credenciales de Supabase. Revisa tu archivo .env');
}

// Crear cliente de Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;