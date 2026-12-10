require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const img = (slug) => [`/images/products/${slug}-1.jpg`, `/images/products/${slug}-2.jpg`];

const products = [
  { name: 'Linen Wrap Dress', slug: 'linen-wrap-dress', category: 'women', price: 89, discountPrice: 69, sizes: ['XS', 'S', 'M', 'L'], colors: ['Beige', 'Ivory'], stock: 25, isNewArrival: true, isBestSeller: true, rating: 4.8, numReviews: 64, description: 'A relaxed wrap dress in breathable linen with a flattering waist tie.' },
  { name: 'Tailored Wool Blazer', slug: 'tailored-wool-blazer', category: 'women', price: 149, sizes: ['XS', 'S', 'M', 'L'], colors: ['Black', 'Taupe'], stock: 18, isNewArrival: true, rating: 4.7, numReviews: 41, description: 'A sharp single-breasted blazer with a clean structured shoulder.' },
  { name: 'Satin Midi Skirt', slug: 'satin-midi-skirt', category: 'women', price: 64, sizes: ['XS', 'S', 'M', 'L'], colors: ['Champagne', 'Black'], stock: 30, isNewArrival: true, rating: 4.5, numReviews: 28, description: 'A fluid satin skirt that moves beautifully from day to evening.' },
  { name: 'Ribbed Knit Cardigan', slug: 'ribbed-knit-cardigan', category: 'women', price: 72, discountPrice: 58, sizes: ['S', 'M', 'L'], colors: ['Cream', 'Mocha'], stock: 22, isBestSeller: true, rating: 4.9, numReviews: 92, description: 'A soft ribbed cardigan in a cosy cotton blend.' },
  { name: 'Oxford Cotton Shirt', slug: 'oxford-cotton-shirt', category: 'men', price: 58, sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Light Blue'], stock: 40, isNewArrival: true, isBestSeller: true, rating: 4.6, numReviews: 57, description: 'A classic oxford shirt cut from crisp, durable cotton.' },
  { name: 'Relaxed Chino Trousers', slug: 'relaxed-chino-trousers', category: 'men', price: 68, discountPrice: 54, sizes: ['S', 'M', 'L', 'XL'], colors: ['Sand', 'Olive'], stock: 35, rating: 4.4, numReviews: 33, description: 'Relaxed-fit chinos with a soft garment-washed finish.' },
  { name: 'Merino Crew Sweater', slug: 'merino-crew-sweater', category: 'men', price: 96, sizes: ['S', 'M', 'L', 'XL'], colors: ['Charcoal', 'Oat'], stock: 20, isNewArrival: true, rating: 4.8, numReviews: 46, description: 'A fine merino sweater that layers easily all season.' },
  { name: 'Leather Ankle Boots', slug: 'leather-ankle-boots', category: 'shoes', price: 135, sizes: ['36', '37', '38', '39', '40', '41'], colors: ['Black', 'Tan'], stock: 15, isBestSeller: true, rating: 4.7, numReviews: 71, description: 'Smooth leather ankle boots with a stable block heel.' },
  { name: 'Minimal White Sneakers', slug: 'minimal-white-sneakers', category: 'shoes', price: 79, discountPrice: 64, sizes: ['38', '39', '40', '41', '42', '43'], colors: ['White'], stock: 45, isBestSeller: true, rating: 4.6, numReviews: 118, description: 'Clean low-top sneakers that go with everything.' },
  { name: 'Structured Leather Tote', slug: 'structured-leather-tote', category: 'bags', price: 165, sizes: ['One Size'], colors: ['Camel', 'Black'], stock: 12, isNewArrival: true, isBestSeller: true, rating: 4.9, numReviews: 53, description: 'A roomy structured tote in grained leather with an inner zip pocket.' },
  { name: 'Mini Crossbody Bag', slug: 'mini-crossbody-bag', category: 'bags', price: 89, discountPrice: 72, sizes: ['One Size'], colors: ['Taupe', 'Black'], stock: 24, rating: 4.5, numReviews: 36, description: 'A compact crossbody with an adjustable strap and magnetic closure.' },
  { name: 'Silk Neck Scarf', slug: 'silk-neck-scarf', category: 'accessories', price: 38, sizes: ['One Size'], colors: ['Sand', 'Rose'], stock: 50, isNewArrival: true, rating: 4.3, numReviews: 19, description: 'A lightweight silk-feel scarf to wear at the neck, hair or bag.' },
].map(({ slug, ...p }) => ({ ...p, images: img(slug) }));

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();