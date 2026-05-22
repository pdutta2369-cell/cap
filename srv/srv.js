const cds = require('@sap/cds');

module.exports = cds.service.impl(async function(srv) {
srv.on('printHelloWorld', async (req) => {
    return `${req.data.input} Hello World`;
});
});