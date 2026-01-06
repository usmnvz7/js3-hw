var num = +prompt("Введите число:")

for(let i = 1; i <= num; i++) {
    if(i == 1){
        console.log(i + " banana");
    }else if(i > 1) {
        console.log(i + " bananas");
    }else {
        console.log("Что-то пошло не так!");
    }
}

var num = +prompt("Введите число: ")

var sum = 0

for(let i = 0; i < num; i++){
    if(i % 2 == 0){
        sum += i
    }
}

console.log("Сумма четных чисел: " + sum);

var num = +prompt("Введите число: ")
var deg = +prompt("Введите степень: ")

var res = 1

for(let i = 0; i < deg; i++) {
    res *= num
}

alert("Ответ: " + res)