// Tạo danh sách gồm 50 mục
const items = [];

for (let i = 1; i <= 50; i++) {
    items.push("Mục số " + i);
}

const itemsPerPage = 10;
let currentPage = 1;

// Hiển thị các mục thuộc trang được chọn
function displayList(page) {
    const list = document.getElementById("list");
    const totalPages = Math.ceil(items.length / itemsPerPage);

    // Kiểm tra trang hợp lệ
    if (page < 1 || page > totalPages) {
        return;
    }

    list.innerHTML = "";

    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = items.slice(start, end);

    pageItems.forEach(function(item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    currentPage = page;
    displayPagination();

    document.getElementById("pageInfo").textContent =
        `Trang ${currentPage}/${totalPages} - Hiển thị mục ${start + 1} đến ${Math.min(end, items.length)} trong tổng số ${items.length} mục`;
}

// Tạo các nút phân trang
function displayPagination() {
    const pagination = document.getElementById("pagination");
    const totalPages = Math.ceil(items.length / itemsPerPage);

    pagination.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");
        button.textContent = i;
        button.type = "button";
        button.setAttribute("aria-label", "Trang " + i);

        if (i === currentPage) {
            button.classList.add("active");
            button.setAttribute("aria-current", "page");
        }

        button.addEventListener("click", function() {
            displayList(i);
        });

        pagination.appendChild(button);
    }
}

// Mặc định hiển thị trang đầu tiên
displayList(1);
