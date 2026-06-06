"use strict";
// 4. Потрібно ввести стать студента ("male", "female"). У залежносі від цього додати Mr, Ms.
let studentName = prompt("Enter student name:");
let gender = prompt("Enter gender (female or male):");
let fullName;
if (gender === "female") {
    fullName = `Ms. ${studentName}`;
}
else if (gender === "male") {
    fullName = `Mr. ${studentName}`;
}
else {
    fullName = `${studentName}`;
}
console.log(fullName);
