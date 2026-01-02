const { buildCreateTokenXML } = require('./utils/xmlBuilder');

// Data from the user's example/documentation
const exampleData = {
    companyToken: '57466282-EBD7-4ED5-B699-8659330A6996',
    paymentAmount: '450.00',
    paymentCurrency: 'USD',
    companyRef: '49FKEOA',
    redirectURL: 'http://www.domain.com/payurl.php',
    backURL: 'http://www.domain.com/backurl.php ', // Note the space in the user's example
    serviceType: '45',
    serviceDescription: 'Flight from Nairobi to Diani',
    serviceDate: '2013/12/20 19:00'
};

console.log('--- User/Docs Example XML ---');
console.log(`<?xml version="1.0" encoding="utf-8"?>
<API3G>
  <CompanyToken>57466282-EBD7-4ED5-B699-8659330A6996</CompanyToken>
  <Request>createToken</Request>
  <Transaction>
    <PaymentAmount>450.00</PaymentAmount>
    <PaymentCurrency>USD</PaymentCurrency>
    <CompanyRef>49FKEOA</CompanyRef>
    <RedirectURL>http://www.domain.com/payurl.php</RedirectURL>
    <BackURL>http://www.domain.com/backurl.php </BackURL>
    <CompanyRefUnique>0</CompanyRefUnique>
    <PTL>5</PTL>
  </Transaction>
  <Services>
    <Service>
      <ServiceType>45</ServiceType>
      <ServiceDescription>Flight from Nairobi to Diani</ServiceDescription>
      <ServiceDate>2013/12/20 19:00</ServiceDate>
    </Service>
  </Services>
</API3G>`);

console.log('\n--- Our Generated XML ---');
const generatedXML = buildCreateTokenXML(exampleData);
console.log(generatedXML);

console.log('\n--- Comparison Result ---');
const expectedXML = `<?xml version="1.0" encoding="utf-8"?>
<API3G>
  <CompanyToken>57466282-EBD7-4ED5-B699-8659330A6996</CompanyToken>
  <Request>createToken</Request>
  <Transaction>
    <PaymentAmount>450.00</PaymentAmount>
    <PaymentCurrency>USD</PaymentCurrency>
    <CompanyRef>49FKEOA</CompanyRef>
    <RedirectURL>http://www.domain.com/payurl.php</RedirectURL>
    <BackURL>http://www.domain.com/backurl.php </BackURL>
    <CompanyRefUnique>0</CompanyRefUnique>
    <PTL>5</PTL>
  </Transaction>
  <Services>
    <Service>
      <ServiceType>45</ServiceType>
      <ServiceDescription>Flight from Nairobi to Diani</ServiceDescription>
      <ServiceDate>2013/12/20 19:00</ServiceDate>
    </Service>
  </Services>
</API3G>`;

// Normalize newlines and whitespace for comparison
const normalize = (str) => str.replace(/\s+/g, ' ').trim();

if (normalize(generatedXML) === normalize(expectedXML)) {
    console.log('✅ SUCCESS: Generated XML matches the documentation example exactly!');
} else {
    console.log('❌ FAILURE: Generated XML does not match.');
}
