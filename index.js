// 1. Constructor Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// 2. Tạo mảng products (>=6 sản phẩm, >=2 danh mục)
const products = [
  new Product(1, "MacBook Pro", 35000000, 5, "Laptop", true),
  new Product(2, "Dell XPS", 28000000, 3, "Laptop", true),
  new Product(3, "iPhone 15", 32000000, 0, "Phone", true),
  new Product(4, "Samsung S24", 25000000, 10, "Phone", true),
  new Product(5, "AirPods Pro", 6000000, 15, "Accessories", true),
  new Product(6, "Magic Mouse", 2500000, 0, "Accessories", false)
];

// 3. Tạo mảng mới chỉ chứa name và price
const namePriceList = products.map(p => ({
  name: p.name,
  price: p.price
}));
console.log("Name & Price:", namePriceList);

// 4. Lọc sản phẩm còn hàng (quantity > 0)
const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Sản phẩm còn hàng:", inStockProducts);

// 5. Kiểm tra có sản phẩm giá > 30.000.000 không
const hasExpensive = products.some(p => p.price > 30000000);
console.log("Có sản phẩm trên 30 triệu:", hasExpensive);

// 6. Kiểm tra tất cả Accessories có đang bán không
const accessories = products.filter(p => p.category === "Accessories");
const allAccessoriesAvailable = accessories.every(p => p.isAvailable === true);
console.log("Tất cả Accessories đang bán:", allAccessoriesAvailable);


// 7. Tính tổng giá trị kho (price * quantity)
const totalValue = products.reduce((sum, p) => {
  return sum + p.price * p.quantity;
}, 0);
console.log("Tổng giá trị kho:", totalValue);

// 8. Dùng for...of in Tên - Danh mục - Trạng thái
console.log("Danh sách sản phẩm:");
for (const p of products) {
  console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`);
}

// 9. Dùng for...in in tên thuộc tính & giá trị
console.log("Thuộc tính của sản phẩm đầu tiên:");
for (const key in products[0]) {
  console.log(key + ":", products[0][key]);
}


// 10. Danh sách tên sản phẩm đang bán và còn hàng
const sellingAndInStock = products
  .filter(p => p.isAvailable === true && p.quantity > 0)
  .map(p => p.name);

console.log("Sản phẩm đang bán và còn hàng:", sellingAndInStock);
