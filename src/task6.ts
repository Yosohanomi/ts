// 6. Вводиться сума грошей і позначення валюти. Потрібно перевести кількість гривень у кількість
//    обраної валюти ("USD" , "EUR" , "UAH")

let grivna:number = Number(prompt("Введи кіко гривень маєш"))
let valuta: 'USD' | 'EUR' | 'UAH' | string | null = prompt("Вибери: UAH EUR USD")

if (valuta === 'USD') {
    grivna = grivna * 45
    console.log(grivna, valuta);
} else if (valuta === 'EUR') {
    grivna = grivna * 51
    console.log(grivna, valuta);
} else if (valuta === 'UAH') {
    console.log(grivna, valuta);
} else {
    console.log(grivna);
}