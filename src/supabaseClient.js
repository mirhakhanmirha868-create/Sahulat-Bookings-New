
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mbxpmnczhulcbqgwutjl.supabase.co';
const supabaseAnonKey = 'sb_publishable_c80zwQKiNGHlI6PrkAFCKA_WBAXKFup';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
