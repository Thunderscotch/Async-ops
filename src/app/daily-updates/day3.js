// Day 3: Advanced Array Methods
// Exercise: From an array of student objects { name, marks }, filter students with marks > 70,
// map names to uppercase, and reduce to get average marks.

const students = [
    { name: 'Alice', marks: 85 },
    { name: 'Bob', marks: 65 },
    { name: 'Charlie', marks: 90 },
    { name: 'David', marks: 75 }
];

const filteredStudents = students.filter(student => student.marks > 70);
const uppercaseNames = filteredStudents.map(student => student.name.toUpperCase());
const averageMarks = filteredStudents.reduce((sum, student) => sum + student.marks, 0) / filteredStudents.length;

console.log('Uppercase names:', uppercaseNames);
console.log('Average marks:', averageMarks);
