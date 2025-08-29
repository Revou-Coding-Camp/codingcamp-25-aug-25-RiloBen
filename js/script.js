// Menampilkan pesan Hello, World! di konsol
console.log("Hello, World!");

// Memanggil fungsi greet untuk meminta nama pengguna
greet();

// Fungsi untuk meminta nama pengguna dan menampilkannya di elemen dengan id 'username'
function greet() {
    let username = prompt("Enter your name:"); // Meminta input nama dari pengguna
    document.getElementById("username").innerHTML = username; // Menampilkan nama ke elemen HTML
}

// Fungsi untuk validasi form nama
function validateForm() {
    let name = document.getElementById("name-input").value; // Mengambil nilai input nama
    if (name === "") {
        alert("Please enter your name."); // Menampilkan alert jika nama kosong
    } else {
        alert("Form submitted successfully!"); // Menampilkan alert jika form berhasil
    }

}