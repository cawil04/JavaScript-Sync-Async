// console.log("First message");

// setTimeout(() => {
//     console.log("Second message");
// }, 2000);

// console.log("Third message");

// exercise two
// function processStudent(name, callback){
//     console.log("Student Name: " + name);

//     callback();

// }
// function showMessage(){
//     console.log("Welcome to JavaScript!");

// }
// processStudent("Cawil", showMessage);

// exercise three
// const registration = new Promise((resolve, reject) => {
//     let isRegistered = true;

//     if(isRegistered){
//         resolve("Student registration successfully!");

//     } else {
//         reject("Student registration failed!");

//     }

// });
// registration
//     .then((message) =>{
//         console.log(message);
//     })
//     .catch((error) => {
//         console.log(error);
//     })

// exercise four

// function getStudent() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({
//                 name: "Cawil",
//                 course: "Full Stack Development"
//             });
//         }, 2000);
//     });
// }

// async function displayStudent() {
//     const student = await getStudent();

//     console.log("Name: " + student.name);
//     console.log("Course: " + student.course);
// }

// displayStudent();

// exercise five

async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        console.log(users);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getUsers();