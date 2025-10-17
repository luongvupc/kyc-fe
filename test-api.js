// Test script for the verified KYC API
// This script can be run in the browser console to test the API call

async function testVerifiedKycApi() {
    const API_BASE_URL = 'http://localhost:3000'; // Change this to your actual API URL
    const VERIFIED_KYC_ENDPOINT = '/users/verified-kyc';
    
    try {
        console.log('Testing verified KYC API...');
        
        const accessToken = localStorage.getItem('access_token');
        
        if (!accessToken) {
            console.error('No access token found. Please login first.');
            return;
        }
        
        console.log('Access token found:', accessToken.substring(0, 20) + '...');
        
        const response = await fetch(`${API_BASE_URL}${VERIFIED_KYC_ENDPOINT}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Error:', errorText);
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('API Response:', data);
        
        // Validate the response structure
        if (data.message && data.count !== undefined && Array.isArray(data.data)) {
            console.log('✅ API response structure is valid');
            console.log(`Found ${data.count} verified KYC users`);
            
            if (data.data.length > 0) {
                console.log('Sample user data:', data.data[0]);
            }
        } else {
            console.warn('⚠️ API response structure may not match expected format');
        }
        
        return data;
        
    } catch (error) {
        console.error('❌ API test failed:', error);
        throw error;
    }
}

// Export for use in browser console
window.testVerifiedKycApi = testVerifiedKycApi;

console.log('Test script loaded. Run testVerifiedKycApi() in the console to test the API.');
