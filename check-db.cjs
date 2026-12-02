const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });
require('dotenv').config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in the environment.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabase() {
  const { error } = await supabase.from('feedback').select('id').limit(1);

  if (error) {
    throw new Error(`Could not read the feedback table: ${error.message}`);
  }

  console.log('Database connection and feedback table access verified.');
}

checkDatabase().catch((error) => {
  console.error('Database check failed:', error);
  process.exitCode = 1;
});
