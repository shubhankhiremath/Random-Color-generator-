const btn = document.getElementById('btn');
const div = document.getElementById('div');


function randomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    const color = `rgb(${red}, ${green}, ${blue})`
    return color;
    
}

// console.log(randomColor());

btn.addEventListener('click', function () {
    
    document.getElementById("color").style.backgroundColor = randomColor();
    
    // btn.style.color = randomColor();
});