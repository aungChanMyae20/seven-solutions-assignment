const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.log('Missing Supabase credentials in .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function setupRLS() {
  try {
    console.log("Setting up RLS policies for feedback table...");

    // Enable RLS (should already be enabled)
    const { error: rlsError } = await supabase.rpc('exec_sql', {
      sql: 'ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;'
    });

    if (rlsError) {
      console.log('Error enabling RLS:', rlsError.message);
    } else {
      console.log('RLS enabled on feedback table');
    }

    // Create policy for anonymous users to insert feedback
    const { error: insertPolicyError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE POLICY "Allow anonymous feedback submission" ON feedback
        FOR INSERT TO anon
        WITH CHECK (true);
      `
    });

    if (insertPolicyError) {
      console.log('Error creating insert policy:', insertPolicyError.message);
    } else {
      console.log('Insert policy created');
    }

    // Create policy for anonymous users to read feedback
    const { error: selectPolicyError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE POLICY "Allow anonymous feedback reading" ON feedback
        FOR SELECT TO anon
        USING (true);
      `
    });

    if (selectPolicyError) {
      console.log('Error creating select policy:', selectPolicyError.message);
    } else {
      console.log('Select policy created');
    }

    console.log("RLS policies setup complete");

  } catch (err) {
    console.log('Unexpected error setting up RLS:', err);
  }
}

async function testFeedback() {
  try {
    console.log("Testing feedback insertion...");

    const testFeedback = {
      message: 'Test feedback message from script',
      email: 'test@example.com',
      username: 't***t'
    };

    const { data: insertData, error: insertError } = await supabase
      .from('feedback')
      .insert([testFeedback])
      .select();

    if (insertError) {
      console.log('Error inserting feedback:', insertError.message);
    } else {
      console.log('Successfully inserted:', insertData);
    }

    // Get all feedback records
    const { data: allData, error: fetchError } = await supabase
      .from('feedback')
      .select('id, message, username')
      .order('created_at', { ascending: false });

    if (fetchError) {
      console.log('Error fetching feedback:', fetchError.message);
    } else {
      console.log('All feedback records:', allData);
    }

  } catch (err) {
    console.log('Unexpected error:', err);
  }
}

// Run setup first, then test
setupRLS().then(() => {
  setTimeout(testFeedback, 2000); // Wait a bit for policies to take effect
});