/**
 * Hàm tính chỉ số BMI và trả về kết quả phân loại
 * Công thức: BMI = cân nặng (kg) / (chiều cao (m) ^ 2)
 *
 * @param {number} weight - Cân nặng tính bằng kg
 * @param {number} height - Chiều cao tính bằng mét (m)
 * @returns {object} Đối tượng chứa giá trị BMI, nhãn phân loại, class CSS và lời khuyên
 */
function calculateBMI(weight, height) {
    const bmi = weight / (height * height);
    const roundedBMI = Number(bmi.toFixed(1));

    let category = "";
    let statusClass = "";
    let advice = "";

    if (roundedBMI < 18.5) {
        category = "Thiếu cân";
        statusClass = "underweight";
        advice = "Bạn nên bổ sung đầy đủ dinh dưỡng, tăng cường protein và tập luyện để đạt cân nặng lý tưởng.";
    } else if (roundedBMI >= 18.5 && roundedBMI <= 24.9) {
        category = "Bình thường";
        statusClass = "normal";
        advice = "Chúc mừng! Chỉ số cơ thể của bạn đang ở mức cân đối. Hãy duy trì chế độ ăn uống và vận động lành mạnh.";
    } else {
        category = "Thừa cân";
        statusClass = "overweight";
        advice = "Bạn nên điều chỉnh chế độ ăn giảm tinh bột/đường và tăng cường vận động thể chất hàng ngày.";
    }

    return {
        bmi: roundedBMI,
        category: category,
        statusClass: statusClass,
        advice: advice
    };
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bmi-form");
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const errorMessage = document.getElementById("error-message");
    const resultBox = document.getElementById("result-box");
    const bmiValueEl = document.getElementById("bmi-value");
    const bmiCategoryEl = document.getElementById("bmi-category");
    const bmiAdviceEl = document.getElementById("bmi-advice");
    const resetBtn = document.getElementById("reset-btn");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        errorMessage.textContent = "";

        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value);

        // Kiểm tra tính hợp lệ của dữ liệu đầu vào
        if (isNaN(weight) || weight <= 0) {
            errorMessage.textContent = "Vui lòng nhập cân nặng hợp lệ (lớn hơn 0 kg).";
            weightInput.focus();
            return;
        }

        if (isNaN(height) || height <= 0 || height > 3) {
            errorMessage.textContent = "Vui lòng nhập chiều cao hợp lệ tính bằng mét (ví dụ: 1.70).";
            heightInput.focus();
            return;
        }

        // Gọi hàm tính BMI và phân loại
        const result = calculateBMI(weight, height);

        // Hiển thị kết quả lên giao diện
        bmiValueEl.textContent = result.bmi;
        bmiCategoryEl.textContent = result.category;
        bmiCategoryEl.className = `bmi-category ${result.statusClass}`;
        bmiAdviceEl.textContent = result.advice;

        resultBox.classList.remove("hidden");
    });

    resetBtn.addEventListener("click", () => {
        form.reset();
        errorMessage.textContent = "";
        resultBox.classList.add("hidden");
        weightInput.focus();
    });
});
