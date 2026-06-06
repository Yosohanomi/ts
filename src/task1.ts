// 1. Ввести ім’я користувача («Гість» якщо не введе) і його вік (0 якщо не введе). Якщо вік більше 17 привітати,
//    інакше – повідомити про заборону відвідування сайту

let userNameTask1:string = prompt("enter your name")|| "Гість"
let userAge:number = Number(prompt("enter your age"))|| 0
if (userAge > 17) {
    console.log('hello!');
} else {
    console.log("вийди звідси, розбійник");
}









