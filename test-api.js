const http = require('http');

async function test() {
  const payload = {
    name: 'BABY WOOLEN CAP',
    description: '',
    productImage: '',
    productPrice: 95,
    sku: '19-102-baby',
    stockQuantity: 576,
    unit: 'PCS',
    catalogueId: '6a8d3071e47d30a0bd350a88',
    categoryId: '6abb61549092185281d083d5',
    isActive: true
  };

  const req = http.request('http://localhost:3000/api/product', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // We need a valid token. Let's see if we can get one or just test without it to see if it's 500
    }
  }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => console.log('Status:', res.statusCode, 'Data:', data));
  });
  req.write(JSON.stringify(payload));
  req.end();
}
test();
