function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function updateBackgroundColorFromSliders() {
    let r = document.getElementById("redSlider").value;
    let g = document.getElementById("greenSlider").value;
    let b = document.getElementById("blueSlider").value;

    let rgbColor = `rgb(${r}, ${g}, ${b})`;
    document.body.style.backgroundColor = rgbColor;
    document.getElementById("colorInput").value = rgbToHex(r, g, b);
}

function rgbToHex(r, g, b) {
    return "#" +
        Number(r).toString(16).padStart(2, "0") +
        Number(g).toString(16).padStart(2, "0") +
        Number(b).toString(16).padStart(2, "0");
}

function hexToRgb(hex) {
    hex = hex.replace("#", "");
    if (hex.length === 3) {
        hex = hex.split("").map(char => char + char).join("");
    }
    let bigint = parseInt(hex, 16);
    return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255
    };
}

document.addEventListener("DOMContentLoaded", function () {
    let button = document.getElementById("changeColorButton");
    let colorInput = document.getElementById("colorInput");
    let redSlider = document.getElementById("redSlider");
    let greenSlider = document.getElementById("greenSlider");
    let blueSlider = document.getElementById("blueSlider");

    button.addEventListener("click", function () {
        let randomColor = getRandomColor();
        document.body.style.backgroundColor = randomColor;
        colorInput.value = randomColor;

        let rgb = hexToRgb(randomColor);
        redSlider.value = rgb.r;
        greenSlider.value = rgb.g;
        blueSlider.value = rgb.b;
    });

    colorInput.addEventListener("input", function () {
        let color = colorInput.value;
        if (/^#([0-9A-F]{3}){1,2}$/i.test(color)) {
            document.body.style.backgroundColor = color;

            let rgb = hexToRgb(color);
            redSlider.value = rgb.r;
            greenSlider.value = rgb.g;
            blueSlider.value = rgb.b;
        }
    });

    redSlider.addEventListener("input", updateBackgroundColorFromSliders);
    greenSlider.addEventListener("input", updateBackgroundColorFromSliders);
    blueSlider.addEventListener("input", updateBackgroundColorFromSliders);
});
