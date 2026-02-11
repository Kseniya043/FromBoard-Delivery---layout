/*
function getUserInfo(user) {
     return user.name + user.age
}

let user = {
    name: 'Ksusha'
}

user.age = 26
user.info = getUserInfo(user)
console.log(user);*/

/*<!-- 1. Выбрать кнопку
2. Определить когда нажали на кнопку (button.onclick)
3. Добавляем класс, если его нет, а если есть, то убираем
4.

1. определить родителя, записать в переменную его
let block= "main-documents__block" - как выбрать класс?

2. найти методы наличия, добавления, удаления классов:
Наличие: elem.classList.contains("class")
Добавление: elem.classList.add("class")
Удаление: elem.classList.remove("class")

main-documents__block_child
3. использую if else написать логическое условие ( по 3 пункту)*/

document.addEventListener("DOMContentLoaded", function () {
    // let button = document.querySelector('[id="show-more-documents"]')

    let button = document.getElementById("show-more-documents");
    let elementWithClassBlock = document.querySelector(
        ".main-documents__block"
    );
    button?.onclick = function () {
        if (
            elementWithClassBlock.classList.contains(
                "main-documents__block_child"
            )
        ) {
            elementWithClassBlock.classList.remove(
                "main-documents__block_child"
            );
        } else {
            elementWithClassBlock.classList.add("main-documents__block_child");
        }
    };

    // выбираем кнопку левую
    const buttonLeftSlide = document.getElementById("slider_btn-left");
    // выбираем кнопку правую
    const buttonRightSlide = document.getElementById("slider_btn-right");
    // определяем родителя 
    const elementSlide = document.querySelector(".slider__block");

    // определяем элемент класса слайда
    const firstSlideElement = document.querySelector(".slider__block_reviews");
    // определяем ширину переменной слайда
    const widthSlide = firstSlideElement?.clientWidth;

    // пишем функцию, получаем транслейт Y(может X? нам эта ось нужна) - смотря что делать дальше, непонятно какая ось нужна, ниже как будто работа с Y, а не с X
    function getTranslateX(firstSlideElement) {
        // получаем переменную, которая равна методу, который возвращает объект CSS после обработки всех стилей
        const style = window.getComputedStyle(firstSlideElement);
        // получаем переменную, которая равна переменной Style с ключем трансформ? - в переменную записывается стиль трансформ у firstSlideElement
        const transform = style.transform;
        // если не равен трансформ или трансформ строго равен ничему
        if (!transform || transform === "none") {
            // то возвращается 0
            return 0;
        }
        // получаем переменную, которая равна не знаю чему, не понимаю? - выведи в консоль мэтч и посмотри что там
        const match = transform.match(
            /matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*([^,]+),\s*([^,]+)\)/
        );
        // возвращается переменная match или десятичное число переменной match со свойством 2? что за два, в таких скобках пишется список из нуля или более выражений, которые представляют элемент массива - match[2] — это смещение по Y
        return match ? parseFloat(match[2]) : 0;
    }

    getTranslateX(document.getElementById("firstSlideElement"));
});

// const match = transform.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*([^,]+),\s*([^,]+)\)/); ищет в строке transform именно 2D-трансформацию в виде matrix(...), а конкретно — извлекает из неё две последние части: tx и ty, которые отвечают за смещение по осям X и Y.

//matrix() — это функция, которая задаёт 2D-трансформацию с помощью 6 параметров: transform: matrix(a, b, c, d, tx, ty);
// a, b, c, d — отвечают за масштаб, наклон и поворот;
// tx, ty — это смещение по X и Y (translation).

//  matrix(
//    [^,]+,      // a
//    [^,]+,      // b
//    [^,]+,      // c
//    [^,]+,      // d
//    \s*([^,]+), // tx (X) → сохраняется в match[1]
//    \s*([^,]+)  // ty (Y) → сохраняется в match[2]
//  )
