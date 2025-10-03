// Test Google Apps Script directly
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwZyxwQefSJNTAfWwpmt_FaJ2rbNRMbkifHwfFwGjYxHbjDKtxT0voXYE8cIlOPwa5e/exec';

async function testGoogleScript() {
  try {
    console.log('🧪 Testing updated Google Apps Script...');
    
  const testData = {
    fullName: 'Test User',
    phone: '9876543210',
    degree: 'btech',
    branch: 'cse',
    domain: 'ai-ml',
    message: 'Test message from updated script',
    timestamp: new Date().toISOString()
  };

    console.log('📤 Sending data:', testData);

    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });

    console.log('📥 Response status:', response.status);
    console.log('📥 Response headers:', Object.fromEntries(response.headers.entries()));

    if (response.ok) {
      const result = await response.json();
      console.log('✅ SUCCESS! Response:', result);
      
      if (result.success) {
        console.log('🎉 Data saved to Google Sheet successfully!');
        console.log('Check your Google Sheet for the new row.');
      } else {
        console.log('❌ Google Apps Script error:', result.error);
      }
    } else {
      const errorText = await response.text();
      console.log('❌ HTTP Error:', response.status, errorText);
    }
  } catch (error) {
    console.log('❌ Connection Error:', error.message);
  }
}

testGoogleScript();
