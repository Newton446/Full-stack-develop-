 let countEl = document.getElementById("count-el");

let count = 0;

function incrementCount() {
    count = count + 1;
    countEl.textContent = count;
}


function saveCount() {
    console.log(count);
}