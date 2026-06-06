"use strict";
// 1. Ввести ім’я користувача («Гість» якщо не введе) і його вік (0 якщо не введе). Якщо вік більше 17 привітати,
//    інакше – повідомити про заборону відвідування сайту
let userNameTask1 = prompt("enter your name") || "Гість";
let userAge = Number(prompt("enter your age")) || 0;
if (userAge > 17) {
    console.log('hello!');
}
else {
    console.log("вийди звідси, розбійник");
}
