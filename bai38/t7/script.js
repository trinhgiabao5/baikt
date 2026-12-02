
function tinhTong() {
    let arr = [1, 5, 10, 2];
    let tong = 0;

    for (let i = 0; i < arr.length; i++) {
        tong += arr[i];
    }

    document.getElementById("result").textContent =
        "Tổng các phần tử trong mảng là: " + tong;
}
