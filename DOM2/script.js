document.addEventListener("DOMContentLoaded", function () {
    const colorBox = document.getElementById("color-box");
    const btn = document.getElementById("change-color-btn");

    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";

        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        console.log(color);
        
        return color;
    }

    btn.addEventListener("click", function () {
        colorBox.style.backgroundColor = getRandomColor()
        
        ;
    });
});


