# 3G Direct Pay Integration

A complete payment gateway integration using the 3G Direct Pay (DPO Pay) API with Node.js and Express.

## Features

- ✅ Create payment tokens via DPO API
- ✅ Redirect customers to secure payment gateway
- ✅ Verify payment status after completion
- ✅ Support for multiple test accounts
- ✅ Modern, responsive UI with dark mode
- ✅ Real-time payment verification
- ✅ Comprehensive error handling

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. The `.env` file is already configured with test credentials. For production, update with LIVE credentials:
```env
API_ENDPOINT=https://secure.3gdirectpay.com/API/v6/
PAYMENT_URL=https://secure.3gdirectpay.com/payv3.php
PORT=3000
BASE_URL=http://localhost:3000
```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
empire/
├── server.js                 # Express server
├── package.json             # Dependencies
├── .env                     # Environment configuration
├── services/
│   └── paymentService.js    # Payment API service
├── routes/
│   └── api.js              # API endpoints
├── utils/
│   └── xmlBuilder.js       # XML request/response handlers
└── public/
    ├── index.html          # Payment form
    ├── payment-redirect.html
    ├── payment-callback.html
    ├── css/
    │   └── styles.css      # Styling
    └── js/
        ├── payment.js      # Payment form logic
        ├── redirect.js     # Redirect page logic
        └── callback.js     # Callback verification logic
```

## Usage Flow

1. **Select Test Account**: Choose from 6 available test accounts
2. **Fill Payment Details**: Enter amount, currency, service type, and customer information
3. **Create Token**: Click "Pay Now" to create a payment token
4. **Redirect to Gateway**: Automatically redirected to DPO payment page
5. **Complete Payment**: Use test card details to complete payment
6. **Verify Payment**: Redirected back with payment status and transaction details

## Test Credentials

The application includes 6 test accounts pre-configured in `.env`:

- Test Account 1: B3F59BE7-0756-420E-BB88-1D98E7A6B040
- Test Account 2: C40E4138-3DF7-4A56-A6D1-375A49407A1C
- Test Account 3: 8BB9CF9A-6E89-4E78-828F-088D5A000269
- Test Account 4: 732CDD7C-34B3-4506-ACF6-B03F94FB44C8
- Test Account 5: 8E0F3AD8-B254-419A-80DF-6D9C280A5130
- Test Account 6: 8D3DA73D-9D7F-4E09-96D4-3D44E7A83EA3

## API Endpoints

### GET `/api/test-credentials`
Returns list of available test credentials

### POST `/api/create-payment`
Creates a payment token

**Request Body:**
```json
{
  "companyToken": "string",
  "amount": "number",
  "currency": "string",
  "serviceType": "string",
  "serviceDescription": "string",
  "customerName": "string",
  "customerEmail": "string",
  "customerPhone": "string"
}
```

**Response:**
```json
{
  "success": true,
  "token": "string",
  "transRef": "string",
  "paymentURL": "string",
  "companyRef": "string"
}
```

### GET `/api/verify-payment/:token`
Verifies a payment token

**Query Parameters:**
- `companyToken`: Company token used for payment

**Response:**
```json
{
  "success": true,
  "isPaid": boolean,
  "status": "string",
  "resultCode": "string",
  "transactionData": {
    "transRef": "string",
    "amount": "string",
    "currency": "string",
    "customerName": "string",
    "customerEmail": "string"
  }
}
```

## Error Codes

- `000`: Success
- `801`: Invalid Company Token
- `802`: Invalid Transaction Token
- `900`: Transaction Paid
- `901`: Transaction Unpaid
- `902`: Transaction Cancelled
- `904`: Transaction Declined
- `999`: Invalid request

## Next Steps

1. Test the integration with all 6 test accounts
2. Verify payment flow works correctly
3. Share test URL with 3G Direct Pay for verification
4. Upon approval, replace test credentials with LIVE credentials
5. Update `BASE_URL` in `.env` for production deployment

## Support

For API documentation and support, visit:
- API Endpoint: https://secure.3gdirectpay.com/API/v6/
- Payment URL: https://secure.3gdirectpay.com/payv3.php

## License

ISC
