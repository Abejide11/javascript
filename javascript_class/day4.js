// function add(a, b) {
//     console.log(a + b);
//     console.log(a - b);

// }

// add(5, 3);



// function add(a, b) {
//     return a + b;
// }

// const result = add(10, 5);

// console.log(result);



// const person = {
//     name: "John",
//     age: 25,
//     country: "Nigeria"
// };

// console.log(person.name);
// console.log(person.age);




// function maths (a,b){
//     return a * b;

// }
// let result = maths(4, 5);
// console.log(result);





// let cart = [];

// function addToCart(productName, price) {
//     const product = {
//         name: productName,
//         price: price
//     };

//     cart.push(product);
// }

// function removeFromCart(productName) {
//     cart = cart.filter(item => item.name !== productName);
// }

// function calculateTotal() {
//     let total = 0;

//     cart.forEach(item => {
//         total += item.price;
//     });

//     return total;
// }

// addToCart("bag", 500);
// addToCart("shoe", 300);
// addToCart("shirt", 100);

// console.log(cart);

// console.log("Total: $" + calculateTotal());

// removeFromCart("bag");

// console.log(cart);

// console.log("New Total: $" + calculateTotal());





// const students =[
//     {
//         name: "segun",
//         age: 20,
//         grade: "A",
//         sex : "male"

    
//     }
// ]
// function addStudent(name, age, grade, sex) {
//     const student = {
//         name: name,
//         age: age,
//         grade: grade,
//         sex: sex
//     };
//     students.push(student);

// }
// addStudent("timi", 22, "F", "male")
// addStudent("ayo", 232, "F", "male")

// console.log(students)

// const user =[
//     "food", "clothing",
// ]


// const users ={
//     UserName : "manhood",
//     FirstName : "segun",
//     LastName : "oluwasegun",
// age : 20,
// sex: "male,"


// }
// console.log("User: " + users.UserName + ", Name: " + users.FirstName + " " + users.LastName + ", Age: " + users.age + ", Sex: " + users.sex);
// console.log(users[1])






// function sum(a, b){
//     return a + b;

// }
// let result = sum(5, 10);
// console.log(result)



// const person ={
// name:"timi",
// age:"55",

// }
// console.log(person)

// function is a reusable of code that performs a specific task.

// parameter is a vaiable used inside a function to receive data
// return is to send back value

// function greet(name){
//     console.log(".......................")
//     console.log(`Hello, ${name}! Welcome to JavaScript!`);
//     console.log(".......................")

// }

// greet("Duchess")
// greet("Aziz")
// greet("tope")

// function sum (t,y){
//     return t + y;
// }

// let result = sum(11,3);
// console.log(result)



// Object 
// Array


// const class = {
//     name: "Class 1",
//     teachers : "Mr Aziz",

// }

// const students =[

// ]



// const subject = {
//     teacher : "Mr Aziz",
//     clas : "class 1",
//     sex : "male",

// }
// console.log(subject.clas)

// const fruit = [
//     "mango","pawpaw","apple"
// ]
// fruit.shift();
// console.log(fruit)

//   combination of  array and an object is called an array of objects

// const students = [
//     {
//         name: "segun",
//         age: 20,
//         grade: "A",
//     }
// ]
// console.log(students[0].age)



// const students = {
//     name: "segun",
//     age: 20,
// grade: "A",
// sex:"male",
// Clas : "class 6",


// }





const students = [

    {

         name: "segun",
    age: 20,
grade: "A",
sex:"male",
Clas : "class 6",
department : "computer science",

    }
]
function addStudent(name , age ,grade, sex , clas, department){
    const student = {
        name: name,
        age: age,
        grade: grade,
        sex : sex,
        clas : clas,
        department : department,

    }

    students.push(student);

}
addStudent("timi", 22, "F","male", "class 9", "mass communication")
addStudent ("Duchess" ,100, "C ", "female ", "class 5" , "accounting")


console.log(students)



// arrow function is a shorter syntax for writing functions in JavaScript.
// callback function is a function that is passed as an argument to another function and is executed after some operation has been completed.



// ASSIGNMENT
// 1. CREATE AN ARRAY OF OBJECT 
// name 
// age 
// score
// grade

// 2. FUNCTION TO ADD A NEW STUDENT TO THE ARRAY OF OBJECTS
// 2i. the function should accept  the parameters and add a new student to the array of objects with the given parameters.
// 2ii. the function should return the average score of all students in the array of objects after adding the new student.
// 2iii. the function should also return the student with the highest score in the array of objects after adding the new student.



        // WHAT WE HAVE FOR NEXT CLASS
        // 1. DOM MANIPULATION
        // 2. EVENT LISTENER (INPUT, CLICK, HOVER)
        // 3. ASYNCHRONOUS JAVASCRIPT
        // 4. UPDATE UI DYNAMICALLY
        // 5. FUNCTIONAL PROGRAMMING (ARROW FUNCTION, CALLBACK FUNCTION)