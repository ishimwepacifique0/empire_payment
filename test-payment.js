// Test script to manually test the create payment API
const axios = require('axios');

const testPayment = async () => {
    try {
        const paymentData = {
            companyToken: 'B3F59BE7-0756-420E-BB88-1D98E7A6B040',
            amount: '10.00',
            currency: 'USD',
            serviceType: '54841',
            serviceDescription: 'Test Payment',
            customerName: 'John Doe',
            customerEmail: 'john@example.com',
            customerPhone: '+1234567890'
        };

        console.log('Sending payment request:', JSON.stringify(paymentData, null, 2));

        const response = await axios.post('http://localhost:3000/api/create-payment', paymentData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        console.log('Success Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error Response:', error.response ? error.response.data : error.message);
    }
};

testPayment();
