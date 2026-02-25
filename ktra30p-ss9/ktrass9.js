let oder = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200]


const netProfits = revenues.map(value => value * 0.9);
console.log("Lợi nhuận ròng:", netProfits);

const negativeOrders = revenues.some(value => value < 0);
console.log("Có đơn hàng âm:", negativeOrders);

const tatCaLonHon500 = revenues.every(value => value > 500);
console.log("Tất cả trên 500:", tatCaLonHon500);
