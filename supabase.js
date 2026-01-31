import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://vmfxycxmiphhonjoqphx.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtZnh5Y3htaXBoaG9uam9xcGh4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4MTI2NjcsImV4cCI6MjA4NTM4ODY2N30.prFmo_yfhTO-ShM9mNRuoJUQkrmQuZu0vggJYJmABek"
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;