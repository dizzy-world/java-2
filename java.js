var age = +prompt("Введите возраст");
if (age > 0 && age <= 18) {
  alert("Вы еще молоды, вам нужно учиться");
} else if (age > 18 && age <= 50) {
  alert("Вам нужно работать");
} else if (age > 50 && age <= 59) {
  alert("Вам скоро на пенсию");
} else if (age > 59 && age <= 100) {
  alert("Вы пенсионер");
} else {
  alert("Что-то пошло не так");
}






var time = +prompt("Введите время (0–23)");
if (time >= 0 && time <= 6) {
  alert(time + " часов ночи");
} else if (time >= 7 && time <= 10) {
  alert(time + " часов утра");
} else if (time >= 11 && time <= 17) {
  alert(time + " часов дня");
} else if (time >= 18 && time <= 23) {
  alert(time + " часов вечера");
} else {
  alert("Неверное время");
}





var a = +prompt("Введите первое число");
var b = +prompt("Введите второе число");
var c = +prompt("Введите третье число");
if ((a > b && a < c) || (a < b && a > c)) {
  alert("Среднее число: " + a);
} else if ((b > a && b < c) || (b < a && b > c)) {
  alert("Среднее число: " + b);
} else if ((c > a && c < b) || (c < a && c > b)) {
  alert("Среднее число: " + c);
} else {
  alert("Среднего числа нет");
}