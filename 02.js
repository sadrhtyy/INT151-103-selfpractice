//สร้าง object scores { Alice: 90, Bob: 80, Charlie: 85 }
//ลูปเพื่อพิมพ์ "Alice scored 90", "Bob scored 80"

const scores = { Alice: 90, Bob: 80, Charlie: 85 };
for (const student in scores) {
  console.log(`${student} scored ${scores[student]}`);
}


//สร้าง object calculator มี method add(a, b) และ multiply(a, b)
//เรียกใช้ method ทั้งสอง

const calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};

console.log(calculator.add(5, 3));      
console.log(calculator.multiply(5, 3));

//สร้าง object library ที่มี property books เป็น array ของ object แต่ละเล่มมี title และ author
//ฟังก์ชัน listBooks() พิมพ์ "Clean Code by Robert Martin"

const library = {
  books: [
    { title: "Clean Code", author: "Robert Martin" },
    { title: "JS Guide", author: "MDN" }
  ],
  listBooks() {
    this.books.forEach(book => {
      console.log(`${book.title} by ${book.author}`);
    });
  }
};

library.listBooks();
// Clean Code by Robert Martin
// JS Guide by MDN

