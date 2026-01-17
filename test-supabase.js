import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ecpfxzhbslgjjtzwchll.supabase.co'
const supabaseAnonKey = 'sb_publishable_xnbhXdXX0tMbef9ecWIfug_kQV9Dqqd'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testConnection() {
  console.log('🔍 Testing Supabase connection...\n')

  // Test 1: Fetch customers
  console.log('Test 1: Fetching customers...')
  const { data: customers, error: fetchError, count } = await supabase
    .from('customers')
    .select('*', { count: 'exact' })

  if (fetchError) {
    console.error('❌ Error fetching customers:', fetchError)
  } else {
    console.log('✅ Fetch successful')
    console.log(`📊 Total count: ${count}`)
    console.log(`📦 Data returned: ${customers?.length || 0} records`)
    if (customers && customers.length > 0) {
      console.log('Sample data:', JSON.stringify(customers[0], null, 2))
    }
  }

  console.log('\n---\n')

  // Test 2: Try to insert a test customer
  console.log('Test 2: Attempting to insert a test customer...')
  const { data: insertData, error: insertError } = await supabase
    .from('customers')
    .insert([
      {
        name: 'Test Customer',
        email: 'test@example.com',
        phone: '+1234567890'
      }
    ])
    .select()

  if (insertError) {
    console.error('❌ Insert failed:', insertError)
    if (insertError.code === '42501') {
      console.log('\n🔒 This is a Row Level Security (RLS) policy error!')
      console.log('The table has RLS enabled but no policy allows INSERT.')
    }
  } else {
    console.log('✅ Insert successful:', insertData)
  }

  console.log('\n---\n')

  // Test 3: Check table structure
  console.log('Test 3: Connection status')
  console.log('URL:', supabaseUrl)
  console.log('Key (first 20 chars):', supabaseAnonKey.substring(0, 20) + '...')
}

testConnection()
