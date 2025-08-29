// Menampilkan pesan Hello, World! di konsol
console.log("Hello, World!");

// Panggil greet() sekali saja saat halaman selesai dimuat
window.onload = function () {
    greet();
};

// Fungsi untuk meminta nama pengguna dan menampilkannya di elemen dengan id 'username'
function greet() {
    let username = prompt("Enter your name:"); // Meminta input nama dari pengguna
    document.getElementById("username").innerHTML = username; // Menampilkan nama ke elemen HTML
}


// Fungsi untuk validasi form nama
function validateForm(event) {
    event.preventDefault(); // 🚫 cegah reload halaman

    let name = document.getElementById("name-input").value;
    let date = document.getElementById("date-input").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let message = document.getElementById("message-input").value;

    if (name === "") {
        alert("Please enter your name.");
    } else if (date === "") {
        alert("Please select your date of birth.");
    } else if (!gender) {
        alert("Please select your gender.");
    } else if (message === "") {
        alert("Please enter your message.");
    } else {
        alert("Form submitted successfully!");
        displayData(); // Tampilkan output
    }
}

// Tambahkan event listener pada form agar validateForm dipanggil saat submit
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", validateForm);
    }
});

function displayData() {
    document.getElementById("name").innerText = document.getElementById("name-input").value;
    document.getElementById("date").innerText = document.getElementById("date-input").value;
    const genderInput = document.querySelector('input[name="gender"]:checked');
    document.getElementById("gender").innerText = genderInput ? genderInput.value : "";
    document.getElementById("message").innerText = document.getElementById("message-input").value;
}

function updateTime() {
    const now = new Date();
    const currentTime = now.toLocaleTimeString();
    const currentDate = now.toLocaleDateString();
    const timeElement = document.getElementById("current-time");
    if (timeElement) {
        timeElement.innerText = `${currentDate} ${currentTime}`;
    }
}

// Panggil updateTime setiap detik
setInterval(updateTime, 1000);