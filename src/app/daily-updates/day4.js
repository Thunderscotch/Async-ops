// Day 4: Object Methods & Destructuring
// Exercise: Create a student object. Extract values with destructuring. Clone it with spread operator and modify a property.

const student = { name: 'John', age: 20, marks: 80 };

// Destructuring
const { name, age } = student;
console.log('Extracted name:', name);
console.log('Extracted age:', age);

// Clone with spread and modify
const clonedStudent = { ...student, marks: 85 };
console.log('Original student:', student);
console.log('Cloned and modified student:', clonedStudent);
