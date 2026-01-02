const axios = require('axios');

const xmlPayload = `<?xml version="1.0" encoding="utf-8"?>
<API3G>
  <CompanyToken>B3F59BE7-0756-420E-BB88-1D98E7A6B040</CompanyToken>
  <Request>createToken</Request>
  <Transaction>
    <PaymentAmount>10.00</PaymentAmount>
    <PaymentCurrency>USD</PaymentCurrency>
    <CompanyRef>49FKEOA</CompanyRef>
    <RedirectURL>https://monnie-tricornered-tessie.ngrok-free.dev/payment-callback</RedirectURL>
    <BackURL>https://monnie-tricornered-tessie.ngrok-free.dev/</BackURL>
    <CompanyRefUnique>0</CompanyRefUnique>
    <PTL>5</PTL>
  </Transaction>
  <Services>
    <Service>
      <ServiceType>54841</ServiceType>
      <ServiceDescription>Flight from Nairobi to Diani</ServiceDescription>
      <ServiceDate>2013/12/20 19:00</ServiceDate>
    </Service>
  </Services>
</API3G>`;

const API_ENDPOINT = 'https://secure.3gdirectpay.com/API/v6/';

async function testManualPayload() {
  console.log('--- Sending Manual Payload ---');
  console.log(xmlPayload);
  console.log('\n--- To Endpoint ---');
  console.log(API_ENDPOINT);

  try {
    const response = await axios.post(API_ENDPOINT, xmlPayload, {
      headers: {
        'Content-Type': 'application/xml'
      }
    });

    console.log('\n✅ SUCCESS Response:');
    console.log(response.data);
  } catch (error) {
    console.log('\n❌ ERROR Response:');
    if (error.response) {
      console.log(`Status: ${error.response.status}`);
      console.log('Data:');
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }
  }
}

testManualPayload();
