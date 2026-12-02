
let n = 7;
let ketQua = "";

for (let i = 1; i <= 10; i++) {
    ketQua += n + " x " + i + " = " + (n * i) + "<br>";
}

document.getElementById("result").innerHTML = ketQua;
