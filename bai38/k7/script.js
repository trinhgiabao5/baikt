/**
 * Hiệu ứng Parallax Scrolling bằng JavaScript thuần (Vanilla JS)
 * Sử dụng requestAnimationFrame để đảm bảo hiệu năng mượt mà 60fps
 */
document.addEventListener("DOMContentLoaded", () => {
    const parallaxSections = document.querySelectorAll(".parallax-section");
    const parallaxContents = document.querySelectorAll(".parallax-content[data-speed]");

    // Chuyển ảnh nền của .parallax-section sang một lớp .parallax-bg bên trong
    // Giúp ảnh nền lớn hơn khung chứa (140%) để khi dịch chuyển không bị lộ khoảng trắng
    const bgLayers = [];

    parallaxSections.forEach((section) => {
        const bgImage = section.style.backgroundImage;
        const speed = parseFloat(section.dataset.speed) || 0.5;

        if (bgImage) {
            const bgDiv = document.createElement("div");
            bgDiv.classList.add("parallax-bg");
            bgDiv.style.backgroundImage = bgImage;

            // Xóa ảnh nền ở phần tử cha và chèn lớp nền mới vào đầu
            section.style.backgroundImage = "none";
            section.insertBefore(bgDiv, section.firstChild);

            bgLayers.push({
                container: section,
                element: bgDiv,
                speed: speed
            });
        }
    });

    let ticking = false;

    function updateParallax() {
        const windowHeight = window.innerHeight;

        // 1. Cập nhật tốc độ cuộn cho ảnh nền
        bgLayers.forEach(({ container, element, speed }) => {
            const rect = container.getBoundingClientRect();

            // Chỉ tính toán khi phần tử đang nằm trong hoặc gần khung nhìn (viewport)
            if (rect.bottom >= 0 && rect.top <= windowHeight) {
                // Khoảng cách từ tâm phần tử đến tâm màn hình
                const sectionCenter = rect.top + rect.height / 2;
                const viewportCenter = windowHeight / 2;
                const distanceFromCenter = sectionCenter - viewportCenter;

                // Tính độ dịch chuyển dựa trên hệ số speed
                const translateY = -distanceFromCenter * speed;
                element.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
            }
        });

        // 2. Cập nhật tốc độ cuộn cho nội dung chữ (tạo hiệu ứng đa lớp)
        parallaxContents.forEach((content) => {
            const parent = content.parentElement;
            const rect = parent.getBoundingClientRect();
            const speed = parseFloat(content.dataset.speed) || 0;

            if (rect.bottom >= 0 && rect.top <= windowHeight) {
                const sectionCenter = rect.top + rect.height / 2;
                const viewportCenter = windowHeight / 2;
                const distanceFromCenter = sectionCenter - viewportCenter;

                const translateY = -distanceFromCenter * speed;
                content.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
            }
        });

        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateParallax);

    // Chạy lần đầu khi tải trang
    updateParallax();
});
