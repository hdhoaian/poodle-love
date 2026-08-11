```javascript
// Xử lý form liên hệ
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Vui lòng nhập đầy đủ thông tin!");

        return;
    }

    alert("Cảm ơn bạn đã gửi câu hỏi đến Poodle Love! 🐩💗");

    this.reset();

});
```
