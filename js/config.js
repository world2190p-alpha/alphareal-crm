const SUPABASE_URL = 'https://wewjuyszcietsvsyxbcl.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indld2p1eXN6Y2lldHN2c3l4YmNsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzMjU0MDIsImV4cCI6MjA5NDkwMTQwMn0.qGd4Ki2W8dUm56mdmJAMjkbAzu4lfV_3gmRhd1ozms8';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});
