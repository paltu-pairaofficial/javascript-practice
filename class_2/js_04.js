//  Given: const students = [{name:"Asha",marks:88},{name:"Ravi",marks:35},{name:"Meena",marks:75}];
// 1. Get an array of names only.

const students = [{ name: "Asha", marks: 88 },
     { name: "Ravi", marks: 35 },
      { name: "Meena", marks: 75 }];


      const graded = students.map(student=>({
        ...student,
        grade: student.marks >=75 ? "A": student.marks >= 40 ? "B" : "F"

      }));
      console.log("Graded:", graded);
