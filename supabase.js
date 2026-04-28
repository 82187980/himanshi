// Define Supabase configuration URL and Anon Key.
// You MUST populate these with your own project credentials from Supabase Dashboard.
const SUPABASE_URL = 'https://ndqujfvtnjruadtyjxev.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kcXVqZnZ0bmpydWFkdHlqeGV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczNzcwMTQsImV4cCI6MjA5Mjk1MzAxNH0.uBQN7_SQWEQ_YbjU2mMLxlnl5dswywzoAVsh_OEcmVE';

// Initialize Supabase Client
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
