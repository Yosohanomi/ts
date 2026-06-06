// 4. Потрібно ввести стать студента ("male", "female"). У залежносі від цього додати Mr, Ms.
let studentName: string | null = prompt("Enter student name:");
let gender: string | null = prompt("Enter gender (female or male):");
let fullName: string;

if (gender === "female") {
    fullName = `Ms. ${studentName}`;
} else if (gender === "male") {
    fullName = `Mr. ${studentName}`;
} else {
    fullName = `${studentName}`; 
}

console.log(fullName);
