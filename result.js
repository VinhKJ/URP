document.addEventListener('DOMContentLoaded', () => {
    const userNameElement = document.getElementById('user-name');
    const mbtiTypeElement = document.getElementById('mbti-type');
    const result_content = document.getElementById('result-content');

    const userName = localStorage.getItem('mbti_user_name');
    const mbtiResult = sessionStorage.getItem('mbti_result');

    if (userName) {
        userNameElement.textContent = userName;
    } else {
        userNameElement.textContent = "bạn";
    }

    if (mbtiResult) {
        mbtiTypeElement.textContent = mbtiResult;
    } else {
        result_content.innerHTML = `<p class="text-lg text-slate-600">Không tìm thấy kết quả. Vui lòng thực hiện lại bài trắc nghiệm.</p>`;
    }
    
    sessionStorage.removeItem('mbti_result');
});
