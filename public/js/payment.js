// Load test credentials on page load
let testCredentials = [];
let selectedAccount = null;

document.addEventListener('DOMContentLoaded', async () => {
    await loadTestCredentials();
    setupFormHandlers();
});

/**
 * Load test credentials from API
 */
async function loadTestCredentials() {
    try {
        const response = await fetch('/api/test-credentials');
        const data = await response.json();

        if (data.success) {
            testCredentials = data.credentials;
            setupFormHandlers();
        } else {
            showError('Failed to load test credentials');
        }
    } catch (error) {
        console.error('Error loading credentials:', error);
        showError('Failed to connect to server');
    }
}



/**
 * Setup form event handlers
 */
function setupFormHandlers() {
    const form = document.getElementById('paymentForm');

    // Auto-select first account and service
    if (testCredentials.length > 0) {
        selectedAccount = testCredentials[0];
        if (selectedAccount.services.length > 0) {
            // Default to first service
            // We store it in the selectedAccount object for easy access
            selectedAccount.defaultServiceType = selectedAccount.services[0].type;
        }
    }

    // Handle form submission
    form.addEventListener('submit', handlePaymentSubmit);
}

/**
 * Handle payment form submission
 */
async function handlePaymentSubmit(e) {
    e.preventDefault();

    if (!selectedAccount) {
        showError('Test account configuration missing');
        return;
    }

    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    // Disable button and show loading
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    // Hide any previous errors
    hideError();

    // Collect form data
    const formData = {
        companyToken: selectedAccount.companyToken,
        amount: document.getElementById('amount').value,
        currency: document.getElementById('currency').value,
        serviceType: selectedAccount.defaultServiceType, // Use default service
        serviceDescription: document.getElementById('description').value,
        customerName: document.getElementById('customerName').value,
        customerEmail: document.getElementById('customerEmail').value,
        customerPhone: document.getElementById('customerPhone').value
    };

    try {
        const response = await fetch('/api/create-payment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            // Store payment info in sessionStorage for redirect page
            sessionStorage.setItem('paymentData', JSON.stringify({
                token: data.token,
                transRef: data.transRef,
                paymentURL: data.paymentURL,
                amount: formData.amount,
                currency: formData.currency,
                companyToken: selectedAccount.companyToken
            }));

            // Redirect to payment redirect page
            window.location.href = '/payment-redirect';
        } else {
            showError(data.error || 'Failed to create payment token');
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    } catch (error) {
        console.error('Payment error:', error);
        showError('Failed to process payment. Please try again.');
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

/**
 * Show error message
 */
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Hide error message
 */
function hideError() {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.style.display = 'none';
}
