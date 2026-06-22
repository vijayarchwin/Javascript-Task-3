//Task 1: Employee Information System Requirements

// Ask Employee Details
let employeeName = prompt("Enter Employee Name:");
let employeeAge = prompt("Enter Employee Age:");
let employeeDepartment = prompt("Enter Employee Department:");
let employeeSalary = prompt("Enter Employee Salary:");

// Store in Object
let employee = {
    name: employeeName,
    age: employeeAge,
    department: employeeDepartment,
    salary: employeeSalary
};

// Print Details
console.log("Employee Details");
console.log("Name: " + employee.name);
console.log("Age: " + employee.age);
console.log("Department: " + employee.department);
console.log("Salary: " + employee.salary);

// Check Bonus Eligibility
if (employee.salary > 30000) {
    console.log("Eligible for Bonus");
} else {
    console.log("Not Eligible");
}


//Task 2: Supermarket Billing Requirements

// Ask Product Details
let productName = prompt("Enter Product Name:");
let productPrice = Number(prompt("Enter Product Price:"));
let quantity = Number(prompt("Enter Quantity:"));

// Calculate Total Bill
let totalBill = productPrice * quantity;

console.log("Product Name: " + productName);
console.log("Product Price: " + productPrice);
console.log("Quantity: " + quantity);
console.log("Total Bill: " + totalBill);

// Check Discount
if (totalBill > 5000) {
    let discount = totalBill * 0.10;
    let finalAmount = totalBill - discount;

    console.log("10% Discount Applied: " + discount);
    console.log("Final Amount: " + finalAmount);
} else {
    console.log("No Discount Applied");
    console.log("Final Amount: " + totalBill);
}

//Task 3: Student Result Portal Requirements

// Ask Student Details
let studentName = prompt("Enter Student Name:");
let marks = Number(prompt("Enter Marks:"));

// Display Student Name
console.log("Student Name: " + studentName);
console.log("Marks: " + marks);

// Grade Calculation
if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}



//Task 4: Bank ATM Eligibility  Requirement

// Ask User Details
let userName = prompt("Enter User Name:");
let accountBalance = Number(prompt("Enter Account Balance:"));
let withdrawalAmount = Number(prompt("Enter Withdrawal Amount:"));

// Display Details
console.log("User Name: " + userName);
console.log("Account Balance: " + accountBalance);
console.log("Withdrawal Amount: " + withdrawalAmount);

// Check Withdrawal
if (withdrawalAmount <= accountBalance) {
    console.log("Transaction Successful");
} else {
    console.log("Insufficient Balance");
}

//Task 5: Login Validation Requirements

// Stored Credentials
let username = "admin";
let password = "12345";

// Get User Input
let enteredUsername = prompt("Enter Username:");
let enteredPassword = prompt("Enter Password:");

// Check Login
if (enteredUsername === username && enteredPassword === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}

//Task 6: Online Food Order Requirements


let foods = [
    "Biryani",
    "Dosa",
    "Idli",
    "Pizza",
    "Burger",
    "Pasta",
    "Fried Rice",
    "Ice Cream"
];

// First Item
console.log("First Item: " + foods[0]);

// Last Item
console.log("Last Item: " + foods[foods.length - 1]);

// Total Number of Items
console.log("Total Items: " + foods.length);

// Display All Food Items
console.log("Food Items:");
for (let food of foods) {
    console.log(food);
}


//Task 7: Company Employee Directory Requirements


let employ_ee = {
    name: "Vijay",
    age: 25,
    department: "IT",
    salary: 50000,
    experience: 2
};

// Print Keys and Values using for...in
for (let key in employ_ee) {
    console.log(key + " : " + employ_ee[key]);
}

//Task 8: Traffic Signal System Requirements

// Take Signal Color
let signal = prompt("Enter Signal Color:");

// Switch Statement
switch (signal.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;

    case "yellow":
        console.log("Ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}

//Task 9: Age Category Checker Requirements

// Ask User Age
let age = Number(prompt("Enter Your Age:"));

// Check Age Category
if (age >= 0 && age <= 12) {
    console.log("Child");
} else if (age >= 13 && age <= 19) {
    console.log("Teenager");
} else if (age >= 20 && age <= 59) {
    console.log("Adult");
} else if (age >= 60) {
    console.log("Senior Citizen");
} else {
    console.log("Invalid Age");
}

//Task 10: Employee Attendance Requirements


// Ask Employee Details
let employee_Name = prompt("Enter Employee Name:");
let attendance = prompt("Enter Attendance (Present/Absent):");

// Ternary Operator
let result = attendance.toLowerCase() === "present"
    ? "Attendance: Present"
    : "Attendance: Absent";

// Output
console.log("Welcome " + employee_Name);
console.log(result);




