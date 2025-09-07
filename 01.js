// เขียนฟังก์ชัน sumArray(arr) ที่รับอาเรย์ของตัวเลขแล้วคืนค่าผลรวมของตัวเลขทั้งหมด
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4])); 

//เขียนฟังก์ชัน filterEven(arr) ที่คืนอาเรย์ของตัวเลขคู่
function filterEven(arr) {
  return arr.filter(num => num % 2 === 0);
}

console.log(filterEven([1, 2, 3, 4, 5, 6]));

//เขียนฟังก์ชัน uniqueArray(arr) ที่คืนอาเรย์ใหม่โดยลบค่าที่ซ้ำกันออก
function uniqueArray(arr) {
  return [...new Set(arr)];
}

console.log(uniqueArray([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]
