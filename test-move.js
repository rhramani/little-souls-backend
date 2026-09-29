const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function run() {
  // Let's create the second product just like the frontend would.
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

  try {
    const res = await fetch('http://localhost:3000/api/product', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    console.log(res.status);
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error(e);
  }
}
run();
