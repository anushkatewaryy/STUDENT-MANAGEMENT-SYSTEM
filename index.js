// Functional constructors + prototypes
let Student = function (name1, rollNumber, marks) {
    /* if(Number.isNaN(rollNumber)) {
        throw new Error("Roll number must be a number")
    }
    if ((Number.isNaN(marks))) {
        throw new Error("Marks must be a number")
    }
    if (name1 === "") {
        throw new Error("Name cannot be empty")
       
    }
    if (rollNumber <= 0) {
        throw new Error("Rollnumber must be positive")
    }
    if(marks <0 || marks > 100){
        throw new Error("Marks should be between 0-100")} */

    let errors = [];
    if (name1.trim() === "") {
        errors.push("Name cannot be empty");
    }

    if (rollNumber <= 0 || Number.isNaN(rollNumber)) {
        errors.push("Roll number must be positive");
    }

    if (marks < 0 || marks > 100 || Number.isNaN(marks)) {
        errors.push("Marks must be between 0-100");
    }

    if (errors.length > 0) {
        throw new Error(errors.join("\n"));
    }

    this.name1 = name1
    this.rollNumber = rollNumber
    this.marks = marks
}
Student.prototype.displayDetails = function () {
    console.log(this.name1);
    console.log(this.rollNumber);
    console.log(this.marks);
}

Student.prototype.calculateGrade= function(){
    if (this.marks < 60) {
        return `E`
    }
    else if (this.marks >= 60 && this.marks <= 69) {
        return `D`
    }
    else if (this.marks >= 70 && this.marks <= 79) {
        return `C`
    }
    else if (this.marks >= 80 && this.marks <= 89 ) {
        return `B`
    }
    else  {
        return `A`
    }
}
Object.defineProperty(Student.prototype, "grade", 
    {get : function(){
        return this.calculateGrade();
}})  

let students = []


    

/* let displayDetails = new Student (["Anushka", 12, 32], ["Ananya", 11, 43], ["Priya", 32, 86])  */ //wrong




// console.log(displayDetails); //wrong becoz display details only exists as a property of student and not a standalone variable

/* let student1 = new Student("Anushka", 12, 32)
let student2 = new Student("Ananya", 11, 43)
let student3 = new Student("Priya", 32, 86)





student1.displayDetails()
student2.displayDetails()
student3.displayDetails()


console.log(student1.calculateGrade());
console.log(student2.calculateGrade());
console.log(student3.calculateGrade()); */



let choice;
while (choice !== 8) {
    
    userChoice = prompt(`
        ========STUDENT MANAGEMENT SYSTEM========

        1. Register Student
        2. Display all students
        3. Search student
        4. Update student Roll number
        5. Delete Student
        6. Class Statistics
        7. Sort students
        8. Exit

        Enter you choice : 

        `)
        if (userChoice === null) {
            break;
        }
        choice = Number(userChoice)

       switch (choice) {
        case 1 :
        
    let name1 = prompt ("Enter Student's name")

    if (name1 === null) {
        break;
    }

    if(name1.trim() === ""){
        console.log("Name can't be empty");
        continue
        }
    let rollNumber = prompt ("Enter Student's Roll Number")
    if (rollNumber === null) {
        break
    }
    if (rollNumber === "") {
        console.log("rollNumber can't be empty");
        continue;
    }
    let marks = prompt ("Enter Student's marks")
    if (marks === null) {
        break;
    }
    if (marks === "") {
        console.log("marks can't be empty");
        continue;
    }

    rollNumber= Number(rollNumber)
    marks = Number(marks)
try {
    let student = new Student (name1 , rollNumber, marks)
    students.push(student)
    console.log("Student details registered successfully!");
    
}
catch (error) {
    console.log(error.message);
    
}
        break;

        case 2 :
            if (students.length === 0) {
                console.log("No students registered yet");
                
            }
            else {
                students.forEach(function(student){
                student.displayDetails();
                console.log("Grade:", student.grade );
                })
            }
            break;

        case 3 :{
            let searchroll = prompt ("Enter the ROLLNUMBER of the student whose details you are looking for")
            let foundStudent = students.find(function(student){
            return student.rollNumber === Number (searchroll)
            })
            if (foundStudent) {
                foundStudent.displayDetails()
            } else {
                console.log("Student not found");
                
            }
            
            break;}

        case 4 :
            {let roll = prompt ("Enter the rollnumber of the student whose details are to be updated")
            let updateStudent = students.find(function(student){
            return student.rollNumber === Number(roll);})

            if (updateStudent) {
            let newRoll = prompt("Enter New Rollnumber")
            if (newRoll <= 0 && newRoll > 100) {
            throw new Error("Roll number must be a positive value between 0-100")
            }
    
            else if (Number(newRoll) <= 100 && Number(newRoll) > 0){
            console.log("NEW RollNumber:", newRoll );
            updateStudent.rollNumber = Number(newRoll);
            } }
            else {
            console.log("Student not found");
            }
            break;}
        
        case 5 :
            {let deleteRoll = prompt ("Enter the rollnumber of the student whose details are to be deleted")
            let delStudent = students.findIndex(function(student) {
            return student.rollNumber == Number(deleteRoll);})

            if (delStudent!== -1) {
            students.splice(delStudent , 1)
            console.log("Student details successfully deleted");
            }
            else{
            console.log("Student not found");
            }
            break;}
            
        case 6 :
            { if (students.length === 0) {
                console.log("No students registered yet");
                break;
            }
                
            let totalMarks = students.reduce(function(accumulator, student) {
            return accumulator + student.marks;
            }, 0);
            let average = totalMarks / students.length
            let highestMarks = students.reduce(function(accumulator, student) {
            return accumulator.marks > student.marks ? accumulator : student;
            })
            let lowestMarks = students.reduce(function(accumulator, student) {
            return accumulator.marks < student.marks ? accumulator : student;
            })
            console.log("Total Marks:", totalMarks);
            console.log("Class Average :", average);
            console.log("Highest Marks:", highestMarks);
            console.log("Lowest Marks:", lowestMarks );
            break;}

        case 7 :
            { if (students.length === 0) {
                console.log("No students registered yet");
                break;
            }
            
            let ascOrder = students.sort(function(a, b) {
            return a.marks - b.marks ;
            } )
            console.log("Ascending Order :", ascOrder);

            let descOrder = students.sort(function(a, b) {
            return b.marks - a.marks;
            })
            console.log("Descending Order:", descOrder); 
            break;}

        case 8 :
            console.log("Exiting...");
            break;
            
            default :
            console.log("Invalid Choice");
            
       }
}