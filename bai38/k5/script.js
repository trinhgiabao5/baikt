const dragBox = document.getElementById("dragBox");

let isDragging = false;
let offsetX = 0;
let offsetY = 0;

// Khi nhấn chuột xuống phần tử
dragBox.addEventListener("mousedown", function(event) {
    isDragging = true;

    // Lưu vị trí chuột so với góc trên bên trái phần tử
    const rect = dragBox.getBoundingClientRect();
    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;
});

// Khi di chuyển chuột
document.addEventListener("mousemove", function(event) {
    if (isDragging) {
        // Tính vị trí mới của phần tử
        let newLeft = event.clientX - offsetX;
        let newTop = event.clientY - offsetY;

        // Giữ phần tử trong phạm vi màn hình
        const maxLeft = window.innerWidth - dragBox.offsetWidth;
        const maxTop = window.innerHeight - dragBox.offsetHeight;

        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(0, Math.min(newTop, maxTop));

        dragBox.style.left = newLeft + "px";
        dragBox.style.top = newTop + "px";
    }
});

// Khi thả chuột
document.addEventListener("mouseup", function() {
    isDragging = false;
});
