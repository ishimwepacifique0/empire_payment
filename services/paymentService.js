const axios = require('axios');
const { buildCreateTokenXML, buildVerifyTokenXML, parseXMLResponse, getErrorMessage } = require('../utils/xmlBuilder');

class PaymentService {
    constructor() {
        this.apiEndpoint = process.env.API_ENDPOINT;
        this.paymentURL = process.env.PAYMENT_URL;
    }

    /**
     * Create a payment token
     * @param {Object} paymentData - Payment information
     * @returns {Promise<Object>} Token creation result
     */
    async createToken(paymentData) {
        try {
            const xml = buildCreateTokenXML(paymentData);

            console.log('Creating token with XML:', xml);

            const response = await axios.post(this.apiEndpoint, xml, {
                headers: {
                    'Content-Type': 'application/xml'
                }
            });

            console.log('DPO API Response:', response.data);

            const parsedResponse = await parseXMLResponse(response.data);

            // Check if token creation was successful
            if (parsedResponse.Result === '000') {
                return {
                    success: true,
                    token: parsedResponse.TransToken,
                    transRef: parsedResponse.TransRef,
                    paymentURL: `${this.paymentURL}?ID=${parsedResponse.TransToken}`,
                    message: 'Token created successfully'
                };
            } else {
                console.error('DPO API Error:', parsedResponse);
                return {
                    success: false,
                    error: getErrorMessage(parsedResponse.Result),
                    resultCode: parsedResponse.Result,
                    explanation: parsedResponse.ResultExplanation
                };
            }
        } catch (error) {
            console.error('Create token error:', error.message);
            if (error.response) {
                console.error('DPO API Error Response:', error.response.status, error.response.data);
            }
            return {
                success: false,
                error: 'Failed to create payment token',
                details: error.message
            };
        }
    }

    /**
     * Verify a payment token
     * @param {string} transactionToken - Transaction token to verify
     * @param {string} companyToken - Company token
     * @returns {Promise<Object>} Verification result
     */
    async verifyToken(transactionToken, companyToken) {
        try {
            const xml = buildVerifyTokenXML({
                companyToken,
                transactionToken
            });

            console.log('Verifying token with XML:', xml);

            const response = await axios.post(this.apiEndpoint, xml, {
                headers: {
                    'Content-Type': 'application/xml'
                }
            });

            console.log('DPO Verify Response:', response.data);

            const parsedResponse = await parseXMLResponse(response.data);

            // Determine payment status
            const isPaid = parsedResponse.Result === '000' || parsedResponse.Result === '900';

            return {
                success: true,
                isPaid,
                status: getErrorMessage(parsedResponse.Result),
                resultCode: parsedResponse.Result,
                transactionData: {
                    transRef: parsedResponse.TransactionRef,
                    amount: parsedResponse.TransactionAmount,
                    currency: parsedResponse.TransactionCurrency,
                    customerName: parsedResponse.CustomerName,
                    customerEmail: parsedResponse.CustomerEmail,
                    customerPhone: parsedResponse.CustomerPhone,
                    transactionFinalCurrency: parsedResponse.TransactionFinalCurrency,
                    transactionFinalAmount: parsedResponse.TransactionFinalAmount,
                    fraudAlert: parsedResponse.FraudAlert,
                    fraudExplanation: parsedResponse.FraudExplain,
                    transactionNetAmount: parsedResponse.TransactionNetAmount,
                    transactionSettlementDate: parsedResponse.TransactionSettlementDate,
                    transactionRollingReserveAmount: parsedResponse.TransactionRollingReserveAmount,
                    transactionRollingReserveDate: parsedResponse.TransactionRollingReserveDate,
                    accRef: parsedResponse.AccRef
                }
            };
        } catch (error) {
            console.error('Verify token error:', error.message);
            if (error.response) {
                console.error('DPO API Error Response:', error.response.status, error.response.data);
            }
            return {
                success: false,
                error: 'Failed to verify payment token',
                details: error.message
            };
        }
    }

    /**
     * Get test credentials configuration
     * @returns {Array} Array of test account configurations
     */
    getTestCredentials() {
        const accounts = [];

        for (let i = 1; i <= 6; i++) {
            const accountData = process.env[`TEST_ACCOUNT_${i}`];
            if (accountData) {
                const [token, productService, testService] = accountData.split('|');
                accounts.push({
                    id: i,
                    companyToken: token,
                    services: [
                        { type: productService, name: 'Test Product' },
                        { type: testService, name: 'Test Service' }
                    ]
                });
            }
        }

        return accounts;
    }
}

module.exports = new PaymentService();
