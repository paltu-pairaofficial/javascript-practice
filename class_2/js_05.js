//  Given: const students = [{name:"Asha",marks:88},{name:"Ravi",marks:35},{name:"Meena",marks:75}];
// 1. Get an array of names only.

const students = [{ name: "Asha", marks: 88 },
     { name: "Ravi", marks: 35 },
      { name: "Meena", marks: 75 }];

      const withoutRavi =students.filter(s=>s.name !== "Ravi");

      const newStudents =[...withoutRavi, 
        {
            name: "Kiran",marks: 90
        }];

console.log("Updated:", newStudents);

