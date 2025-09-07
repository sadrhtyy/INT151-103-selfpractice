//สร้าง object person มี property firstName, lastName
//มี method getFullName() คืนค่า full name เป็น string

const person = {
  firstName: "Alice",
  lastName: "Smith",
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};

console.log(person.getFullName());
