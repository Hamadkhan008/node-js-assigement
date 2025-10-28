const cart = [
  { name: 'Shirt', price: 2500 },
  { name: 'Shoes', price: 5000 },
  { name: 'Cap', price: 1000 }
];

// Step 1: Use a for loop to print each item and calculate total
let total = 0;

for (let i = 0; i < cart.length; i++) {
  console.log(`${cart[i].name}: ₹${cart[i].price}`);
  total += cart[i].price;
}

// Step 2: Apply discount based on total
let discount = 0;

if (total > 10000) {
  discount = 20;
} else if (total > 5000) {
  discount = 10;
} else {
  discount = 0;
}

// Step 3: Calculate final amount
const discountAmount = (total * discount) / 100;
const finalAmount = total - discountAmount;

// Print results
console.log(`\nOriginal Total: ₹${total}`);
console.log(`Discount: ${discount}%`);
console.log(`Final Payable Amount: ₹${finalAmount}`);
