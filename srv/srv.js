const cds = require('@sap/cds');

module.exports = cds.service.impl(async function (srv) {
  srv.on('printHelloWorld', async (req) => {
    return `${req.data.input} Hello World`;
  });


  srv.on('add', async (req) => {
    console.log(req.data);
    return req.data.n1 + req.data.n2;
  });

  srv.on('myobject', async (req) => {
    let res = {};
    if (req.data.input === 1) {
      res.name = "one";
      res.value = 1;
    }
    else {
      res.color = "pink";
      res.car = "porsche";
    }
    return res;
  });
});