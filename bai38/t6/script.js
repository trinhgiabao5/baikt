
function kiemTra() {
    let n = Number(document.getElementById("number").value);

    if (document.getElementById("number").value === "") {
        alert("Vui lòng nhập một số!");
    }
    else if (n % 2 === 0) {
        document.getElementById("result").textContent = "Số chẵn";
    }
    else {
        document.getElementById("result").textContent = "Số lẻ";
    }
}
