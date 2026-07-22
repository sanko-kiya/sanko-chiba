const box1 = document.querySelector('.box1');
const box2 = document.querySelector('.box2');
const box3 = document.querySelector('.box3');

box1.addEventListener('click', () => {
    box1.classList.add('red');
});

box2.addEventListener('click', () => {
    box2.classList.add('move');
});

box3.addEventListener('click', () => {
    box3.classList.add('none');
});

const boxes = document.querySelectorAll('.box');
for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener('click', () => {
        boxes[i].classList.toggle('active');
    });
};
