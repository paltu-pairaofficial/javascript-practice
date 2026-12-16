//  Given: const students = [{name:"Asha",marks:88},{name:"Ravi",marks:35},{name:"Meena",marks:75}];
// 1. Get an array of names only.

const students = [{ name: "Asha", marks: 88 },
     { name: "Ravi", marks: 35 },
      { name: "Meena", marks: 75 }];


      const passdStudents=students.filter(student=> student.marks >=40);
      console.log(passdStudents);

