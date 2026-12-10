
// ===================================
// MENYIMPAN DATA BOOKING
// ===================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    // Mengisi layanan otomatis dari halaman layanan
    const params = new URLSearchParams(window.location.search);
    const pilihanLayanan = params.get("layanan");

    if (pilihanLayanan) {
        document.getElementById("layanan").value = pilihanLayanan;
    }

    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const booking = {
            nama: document.getElementById("nama").value.trim(),
            nomor: document.getElementById("nomor").value.trim(),
            layanan: document.getElementById("layanan").value,
            barber: document.getElementById("barber").value,
            tanggal: document.getElementById("tanggal").value,
            jam: document.getElementById("jam").value,
            status: "Menunggu"
        };

        let dataBooking = JSON.parse(
            localStorage.getItem("dataBooking")
        ) || [];

        dataBooking.push(booking);

        localStorage.setItem(
            "dataBooking",
            JSON.stringify(dataBooking)
        );

        alert("Booking berhasil disimpan!");

        bookingForm.reset();
    });
}
// ===================================
// MENAMPILKAN DATA ADMIN
// ===================================

const daftarBooking = document.getElementById("daftarBooking");
const cariBooking = document.getElementById("cariBooking");

let filterStatusAktif = "Semua";

function tampilkanBooking(kataKunci = "", statusFilter = "Semua") {

    if (!daftarBooking) return;

    const dataBooking = JSON.parse(
        localStorage.getItem("dataBooking")
    ) || [];

    dataBooking.forEach(item => {
        if (!item.status) {
            item.status = "Menunggu";
        }
    });

    localStorage.setItem("dataBooking", JSON.stringify(dataBooking));

    daftarBooking.innerHTML = "";

    const hasilPencarian = dataBooking
        .map((item, index) => ({ ...item, indexAsli: index }))
        .filter(item =>
            (item.nama || "").toLowerCase().includes(kataKunci.toLowerCase()) &&
            (statusFilter === "Semua" || item.status === statusFilter)
        );

    if (hasilPencarian.length === 0) {
        daftarBooking.innerHTML =
            '<tr><td colspan="8">Booking tidak ditemukan</td></tr>';
        return;
    }

    hasilPencarian.forEach(function(item) {

        const index = item.indexAsli;
        const baris = document.createElement("tr");

        [
            item.nama,
            item.nomor,
            item.layanan,
            item.barber,
            item.tanggal,
            item.jam
        ].forEach(function(data) {

            const kolom = document.createElement("td");
            kolom.textContent = data || "-";
            baris.appendChild(kolom);

        });

        // STATUS BOOKING
        const kolomStatus = document.createElement("td");
        const pilihanStatus = document.createElement("select");

        ["Menunggu", "Diproses", "Selesai"].forEach(function(status) {

            const opsi = document.createElement("option");
            opsi.value = status;
            opsi.textContent = status;
            pilihanStatus.appendChild(opsi);

        });

        pilihanStatus.value = item.status;

        pilihanStatus.addEventListener("change", function() {

            const bookingTerbaru = JSON.parse(
                localStorage.getItem("dataBooking")
            ) || [];

            bookingTerbaru[index].status = pilihanStatus.value;

            localStorage.setItem(
                "dataBooking",
                JSON.stringify(bookingTerbaru)
            );

            tampilkanBooking(
                cariBooking ? cariBooking.value : "",
                filterStatusAktif
            );

            if (typeof updateDashboard === "function") {
                updateDashboard();
            }

        });

        kolomStatus.appendChild(pilihanStatus);
        baris.appendChild(kolomStatus);

        // AKSI EDIT DAN HAPUS
        const kolomAksi = document.createElement("td");

        // EDIT
        const tombolEdit = document.createElement("button");
        tombolEdit.textContent = "Edit";

        tombolEdit.addEventListener("click", function() {

            const namaBaru = prompt("Nama baru:", item.nama);

            if (namaBaru === null || namaBaru.trim() === "") return;

            const bookingTerbaru = JSON.parse(
                localStorage.getItem("dataBooking")
            ) || [];

            bookingTerbaru[index].nama = namaBaru.trim();

            localStorage.setItem(
                "dataBooking",
                JSON.stringify(bookingTerbaru)
            );

            tampilkanBooking(
                cariBooking ? cariBooking.value : "",
                filterStatusAktif
            );

        });

        // HAPUS
        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";

        tombolHapus.addEventListener("click", function() {

            if (confirm("Yakin ingin menghapus booking ini?")) {

                const bookingTerbaru = JSON.parse(
                    localStorage.getItem("dataBooking")
                ) || [];

                bookingTerbaru.splice(index, 1);

                localStorage.setItem(
                    "dataBooking",
                    JSON.stringify(bookingTerbaru)
                );

                tampilkanBooking(
                    cariBooking ? cariBooking.value : "",
                    filterStatusAktif
                );

                if (typeof updateDashboard === "function") {
                    updateDashboard();
                }

            }

        });

        kolomAksi.appendChild(tombolEdit);
        kolomAksi.appendChild(tombolHapus);

        baris.appendChild(kolomAksi);
        daftarBooking.appendChild(baris);

    });

}

// ===================================
// FILTER DASHBOARD
// ===================================

function filterBooking(status) {

    filterStatusAktif = status;

    tampilkanBooking(
        cariBooking ? cariBooking.value : "",
        filterStatusAktif
    );

    const riwayat = document.getElementById("riwayat");

    if (riwayat) {
        riwayat.scrollIntoView({
            behavior: "smooth"
        });
    }

}

// ===================================
// FITUR PENCARIAN ADMIN
// ===================================

if (cariBooking) {

    cariBooking.addEventListener("input", function() {
        tampilkanBooking(this.value, filterStatusAktif);
    });

}

tampilkanBooking();

// ===================================
// FITUR REGISTER
// ===================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = document.getElementById("namaRegister").value;
        const email = document.getElementById("emailRegister").value;
        const password = document.getElementById("passwordRegister").value;

        let akun = JSON.parse(
            localStorage.getItem("dataAkun")
        ) || [];

        const sudahAda = akun.find(user => user.email === email);

        if (sudahAda) {
            alert("Email sudah terdaftar!");
            return;
        }

        akun.push({
            nama: nama,
            email: email,
            password: password
        });

        localStorage.setItem(
            "dataAkun",
            JSON.stringify(akun)
        );

        alert("Pendaftaran berhasil! Silakan login.");

        window.location.href = "login.html";

    });

}

// ===================================
// FITUR LOGIN ADMIN DAN PELANGGAN
// ===================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("emailLogin").value;
        const password = document.getElementById("passwordLogin").value;

        // LOGIN ADMIN
        if (
            email === "admin@gmail.com" &&
            password === "admin123"
        ) {

            localStorage.setItem("roleLogin", "admin");

            alert("Login Admin berhasil!");

            window.location.href = "admin.html";
            return;

        }

        // LOGIN PELANGGAN
        let akun = JSON.parse(
            localStorage.getItem("dataAkun")
        ) || [];

        const pengguna = akun.find(user =>
            user.email === email && user.password === password
        );

        if (pengguna) {

            localStorage.setItem(
                "penggunaLogin",
                JSON.stringify(pengguna)
            );

            localStorage.setItem("roleLogin", "pelanggan");

            alert("Login berhasil! Selamat datang, " + pengguna.nama);

            window.location.href = "booking.html";

        } else {

            alert("Email atau password salah!");

        }

    });

}

// ===================================
// BOOKING HARUS LOGIN
// ===================================

if (document.getElementById("bookingForm")) {

    const penggunaLogin = localStorage.getItem("penggunaLogin");

    if (!penggunaLogin) {

        alert("Silakan login terlebih dahulu!");

        window.location.href = "login.html";

    }

}

// ===================================
// KHUSUS ADMIN
// ===================================

if (document.getElementById("daftarBooking")) {

    const role = localStorage.getItem("roleLogin");

    if (role !== "admin") {

        alert("Halaman ini khusus Admin!");

        window.location.href = "login.html";

    }

}

// ===================================
// FITUR RATING DAN ULASAN
// ===================================

const ratingForm = document.getElementById("ratingForm");

if (ratingForm) {

    ratingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const ulasanBaru = {
            nama: document.getElementById("namaRating").value.trim(),
            rating: Number(document.getElementById("nilaiRating").value),
            ulasan: document.getElementById("ulasanRating").value.trim(),
            tanggal: new Date().toLocaleDateString("id-ID")
        };

        let dataUlasan = JSON.parse(
            localStorage.getItem("dataUlasan")
        ) || [];

        dataUlasan.push(ulasanBaru);

        localStorage.setItem(
            "dataUlasan",
            JSON.stringify(dataUlasan)
        );

        alert("Terima kasih! Ulasan berhasil dikirim.");

        ratingForm.reset();

    });

}
