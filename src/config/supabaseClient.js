import { createClient } from '@supabase/supabase-js';

/*const supabaseURL = import.meta.env.VITE_SUPABASE_URL;
const supabaseKEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseURL,supabaseKEY);*/

const supabase = createClient(
  'https://qofnumnktipfimpunwfh.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvZm51bW5rdGlwZmltcHVud2ZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY0MzEzODEsImV4cCI6MjA2MjAwNzM4MX0.ZFwDLuRUatzH5qDFtDh1oEogrrsazpN2-ZAadlMaSIY'
);

export default supabase;
