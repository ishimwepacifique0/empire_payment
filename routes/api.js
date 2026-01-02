const express = require('express');
const router = express.Router();
const paymentService = require('../services/paymentService');

/**
 * GET /api/test-credentials
 * Get list of available test credentials
 */
router.get('/test-credentials', (req, res) => {
    try {
        const credentials = paymentService.getTestCredentials();
        res.json({
            success: true,
            credentials
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to load test credentials'
        });
    }
});

/**
 * POST /api/create-payment
 * Create a new payment token
 */
router.post('/create-payment', async (req, res) => {
    try {
        const {
            companyToken,
            amount,
            currency,
            serviceType,
            serviceDescription,
            customerName,
            customerEmail,
            customerPhone
        } = req.body;

        // Validate required fields
        if (!companyToken || !amount || !serviceType) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: companyToken, amount, serviceType'
            });
        }

        // Generate unique company reference
        const companyRef = `REF-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        // Get current date for service date in YYYY/MM/DD HH:MM format
        const now = new Date();
        const serviceDate = `${now.getFullYear()}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

        // Build payment data
        const paymentData = {
            companyToken,
            paymentAmount: parseFloat(amount).toFixed(2),
            paymentCurrency: currency || 'USD',
            companyRef,
            redirectURL: `${process.env.BASE_URL}/payment-callback`,
            backURL: `${process.env.BASE_URL}/`,
            serviceType,
            serviceDescription: serviceDescription || 'Payment for services',
            serviceDate
        };

        // Create token
        const result = await paymentService.createToken(paymentData);

        if (result.success) {
            res.json({
                success: true,
                token: result.token,
                transRef: result.transRef,
                paymentURL: result.paymentURL,
                companyRef
            });
        } else {
            res.status(400).json({
                success: false,
                error: result.error,
                details: result.explanation
            });
        }
    } catch (error) {
        console.error('Create payment error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            details: error.message
        });
    }
});

/**
 * GET /api/verify-payment/:token
 * Verify a payment token
 */
router.get('/verify-payment/:token', async (req, res) => {
    try {
        const { token } = req.params;
        const { companyToken } = req.query;

        if (!token || !companyToken) {
            return res.status(400).json({
                success: false,
                error: 'Missing required parameters: token, companyToken'
            });
        }

        const result = await paymentService.verifyToken(token, companyToken);

        res.json(result);
    } catch (error) {
        console.error('Verify payment error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            details: error.message
        });
    }
});

module.exports = router;
