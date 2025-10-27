const form = document.getElementById("regist-form");
const nama_depan = document.getElementById("nama_depan");
const nama_belakang = document.getElementById("nama_belakang");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    console.log(`Nama Depan: ${nama_depan.value}`);
    console.log(`Nama Belakang: ${nama_belakang.value}`);
    console.log(`Nama Lengkap: ${nama_depan.value} ${nama_belakang.value}`);
    alert(`Selamat Datang ${nama_depan.value} ${nama_belakang.value}!`);
})