// Handle redirect to payment gateway
document.addEventListener('DOMContentLoaded', () => {
    const paymentData = sessionStorage.getItem('paymentData');

    if (!paymentData) {
        // No payment data found, redirect to home
        window.location.href = '/';
        return;
    }

    const data = JSON.parse(paymentData);

    // Display transaction info
    const transRefElement = document.getElementById('transRef');
    const amountElement = document.getElementById('amount');
    const transactionInfo = document.getElementById('transactionInfo');
    const manualRedirect = document.getElementById('manualRedirect');
    const manualLink = document.getElementById('manualLink');

    if (transRefElement && amountElement) {
        transRefElement.textContent = data.transRef;
        amountElement.textContent = `${data.currency} ${parseFloat(data.amount).toFixed(2)}`;
        transactionInfo.style.display = 'block';
    }

    // Set manual redirect link
    if (manualLink) {
        manualLink.href = data.paymentURL;
    }

    // Auto-redirect after 2 seconds
    setTimeout(() => {
        window.location.href = data.paymentURL;
    }, 2000);

    // Show manual redirect option after 5 seconds
    setTimeout(() => {
        if (manualRedirect) {
            manualRedirect.style.display = 'block';
        }
    }, 5000);
});
