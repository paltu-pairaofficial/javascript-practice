//  Given: const students = [{name:"Asha",marks:88},{name:"Ravi",marks:35},{name:"Meena",marks:75}];
// 1. Get an array of names only.

const students = [{ name: "Asha", marks: 88 },
     { name: "Ravi", marks: 35 },
      { name: "Meena", marks: 75 }];


const total=students.reduce((sum,student)=>sum + student.marks);
const average= total/students.length;
console.log("Average:",average);