const xml2js = require('xml2js');

/**
 * Build XML request for createToken API
 * @param {Object} params - Payment parameters
 * @returns {string} XML string
 */
function buildCreateTokenXML(params) {
  const {
    companyToken,
    paymentAmount,
    paymentCurrency = 'USD',
    companyRef,
    redirectURL,
    backURL,
    serviceType,
    serviceDescription,
    serviceDate
  } = params;

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<API3G>
  <CompanyToken>${companyToken}</CompanyToken>
  <Request>createToken</Request>
  <Transaction>
    <PaymentAmount>${paymentAmount}</PaymentAmount>
    <PaymentCurrency>${paymentCurrency}</PaymentCurrency>
    <CompanyRef>${companyRef}</CompanyRef>
    <RedirectURL>${redirectURL}</RedirectURL>
    <BackURL>${backURL}</BackURL>
    <CompanyRefUnique>0</CompanyRefUnique>
    <PTL>5</PTL>
  </Transaction>
  <Services>
    <Service>
      <ServiceType>${serviceType}</ServiceType>
      <ServiceDescription>${serviceDescription}</ServiceDescription>
      <ServiceDate>${serviceDate}</ServiceDate>
    </Service>
  </Services>
</API3G>`;

  return xml;
}

/**
 * Build XML request for verifyToken API
 * @param {Object} params - Verification parameters
 * @returns {string} XML string
 */
function buildVerifyTokenXML(params) {
  const { companyToken, transactionToken } = params;

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<API3G>
  <CompanyToken>${companyToken}</CompanyToken>
  <Request>verifyToken</Request>
  <TransactionToken>${transactionToken}</TransactionToken>
</API3G>`;

  return xml;
}

/**
 * Parse XML response from DPO API
 * @param {string} xmlString - XML response string
 * @returns {Promise<Object>} Parsed response object
 */
async function parseXMLResponse(xmlString) {
  const parser = new xml2js.Parser({ explicitArray: false });
  
  try {
    const result = await parser.parseStringPromise(xmlString);
    return result.API3G || result;
  } catch (error) {
    throw new Error(`XML parsing error: ${error.message}`);
  }
}

/**
 * Get error message from result code
 * @param {string} code - Result code
 * @returns {string} Error message
 */
function getErrorMessage(code) {
  const errorCodes = {
    '000': 'Success',
    '801': 'Invalid Company Token',
    '802': 'Invalid Transaction Token',
    '803': 'No Transaction Token',
    '804': 'Invalid Request',
    '900': 'Transaction Paid',
    '901': 'Transaction Unpaid',
    '902': 'Transaction Cancelled',
    '904': 'Transaction Declined',
    '950': 'Pending',
    '999': 'Invalid request'
  };

  return errorCodes[code] || `Unknown error (Code: ${code})`;
}

module.exports = {
  buildCreateTokenXML,
  buildVerifyTokenXML,
  parseXMLResponse,
  getErrorMessage
};
