import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Cliente normal (respeta RLS - Row Level Security)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Cliente Admin (ignora RLS, útil para crear usuarios o asignar roles desde el backend)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);