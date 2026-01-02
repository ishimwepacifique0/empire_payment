// Handle payment callback and verification
document.addEventListener('DOMContentLoaded', async () => {
    // Get token from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('ID') || urlParams.get('TransactionToken');

    if (!token) {
        showError('No transaction token found in URL');
        return;
    }

    // Get payment data from session storage
    const paymentDataStr = sessionStorage.getItem('paymentData');

    if (!paymentDataStr) {
        showError('Payment session expired. Please try again.');
        return;
    }

    const paymentData = JSON.parse(paymentDataStr);
    const companyToken = paymentData.companyToken;

    // Verify the payment
    await verifyPayment(token, companyToken);
});

/**
 * Verify payment with API
 */
async function verifyPayment(token, companyToken) {
    try {
        const response = await fetch(`/api/verify-payment/${token}?companyToken=${companyToken}`);
        const data = await response.json();

        if (data.success) {
            displayResult(data);
        } else {
            showError(data.error || 'Failed to verify payment');
        }
    } catch (error) {
        console.error('Verification error:', error);
        showError('Failed to verify payment. Please contact support.');
    }
}

/**
 * Display verification result
 */
function displayResult(data) {
    const loadingState = document.getElementById('loadingState');
    const resultState = document.getElementById('resultState');
    const statusIcon = document.getElementById('statusIcon');
    const statusTitle = document.getElementById('statusTitle');
    const statusMessage = document.getElementById('statusMessage');

    // Hide loading, show result
    loadingState.style.display = 'none';
    resultState.style.display = 'block';

    // Set status based on payment result
    if (data.isPaid) {
        statusIcon.textContent = '✅';
        statusIcon.className = 'status-icon success';
        statusTitle.textContent = 'Payment Successful!';
        statusMessage.textContent = 'Your payment has been processed successfully.';
    } else {
        const resultCode = data.resultCode;

        if (resultCode === '901') {
            statusIcon.textContent = '⏳';
            statusIcon.className = 'status-icon pending';
            statusTitle.textContent = 'Payment Pending';
            statusMessage.textContent = 'Your payment is being processed. Please check back later.';
        } else if (resultCode === '902') {
            statusIcon.textContent = '❌';
            statusIcon.className = 'status-icon error';
            statusTitle.textContent = 'Payment Cancelled';
            statusMessage.textContent = 'The payment was cancelled.';
        } else if (resultCode === '904') {
            statusIcon.textContent = '❌';
            statusIcon.className = 'status-icon error';
            statusTitle.textContent = 'Payment Declined';
            statusMessage.textContent = 'The payment was declined. Please try again with different payment details.';
        } else {
            statusIcon.textContent = '❌';
            statusIcon.className = 'status-icon error';
            statusTitle.textContent = 'Payment Failed';
            statusMessage.textContent = `Payment status: ${data.status}`;
        }
    }

    // Display transaction details if available
    if (data.transactionData) {
        displayTransactionDetails(data.transactionData);
    }

    // Clear session storage
    sessionStorage.removeItem('paymentData');
}

/**
 * Display transaction details
 */
function displayTransactionDetails(transactionData) {
    const detailsDiv = document.getElementById('transactionDetails');

    // Populate details
    setDetailValue('detailRef', transactionData.transRef || 'N/A');
    setDetailValue('detailAmount', formatAmount(transactionData.amount, transactionData.currency));
    setDetailValue('detailCurrency', transactionData.currency || 'N/A');
    setDetailValue('detailCustomer', transactionData.customerName || 'N/A');
    setDetailValue('detailEmail', transactionData.customerEmail || 'N/A');
    setDetailValue('detailStatus', transactionData.status || 'N/A');

    // Show details
    detailsDiv.style.display = 'block';
}

/**
 * Set detail value
 */
function setDetailValue(elementId, value) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}

/**
 * Format amount with currency
 */
function formatAmount(amount, currency) {
    if (!amount) return 'N/A';
    return `${currency || ''} ${parseFloat(amount).toFixed(2)}`;
}

/**
 * Show error state
 */
function showError(message) {
    const loadingState = document.getElementById('loadingState');
    const errorState = document.getElementById('errorState');
    const errorMessage = document.getElementById('errorMessage');

    loadingState.style.display = 'none';
    errorState.style.display = 'block';
    errorMessage.textContent = message;

    // Clear session storage
    sessionStorage.removeItem('paymentData');
}
