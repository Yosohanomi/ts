// 3. Випадковим чином генерується число або рядок «Ок». Пірахувати чого було більше чисел чи рядків і вивести
//    останне число і останній рядок

let countNumbers = 0;
let countStrings = 0;

let lastNumber: number | null = null;
let lastString: string | null = null;


for (let i = 0; i < 5; i++) {
    
    let chance = Math.random();

    if (chance < 0.5) {
        let myRandomNum = Math.floor(Math.random() * 100) + 1;
        
        countNumbers = countNumbers + 1; 
        lastNumber = myRandomNum;         
    } else {
        let myString = "Ок";
        
        countStrings = countStrings + 1; 
        lastString = myString;         
    }
}

if (countNumbers > countStrings) {
    console.log("Більше було чисел");
} else if (countStrings > countNumbers) {
    console.log("Більше було рядків");
} else {
    console.log("Чисел і рядків випало порівну");
}

console.log("Останнє число: " + lastNumber);
console.log("Останній рядок: " + lastString);

