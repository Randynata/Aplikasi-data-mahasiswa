// script.js

let dataMhs = [];
let editIndex = -1;

/**
 * Validasi Nama: Mencegah input angka
 */
function validasiNama(input) {
    const errorMsg = document.getElementById('namaError');
    // Regex: Mencari angka 0-9
    if (/\d/.test(input.value)) {
        errorMsg.style.display = 'block';
        // Hapus angka yang baru diketik secara otomatis
        input.value = input.value.replace(/[0-9]/g, '');
    } else {
        errorMsg.style.display = 'none';
    }
}

/**
 * Menampilkan data ke tabel
 */
function tampilkanTabel(filterData = null) {
    const list = filterData || dataMhs;
    const tbody = document.getElementById('isiTabel');
    tbody.innerHTML = '';

    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center py-5 text-muted">Belum ada data mahasiswa</td></tr>';
        return;
    }

    list.forEach((m, index) => {
        let row = `<tr>
            <td class="ps-4 fw-bold text-primary">${m.nim}</td>
            <td>${m.nama}</td>
            <td><span class="badge bg-light text-dark border">${m.prodi}</span></td>
            <td class="text-center pe-4">
                <button class="btn btn-sm btn-outline-warning me-1" onclick="pilihData(${index})">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="hapusData(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

/**
 * Tambah Data
 */
function tambahData() {
    const nim = document.getElementById('nim').value.trim();
    const nama = document.getElementById('nama').value.trim();
    const prodi = document.getElementById('prodi').value.trim();

    if (!nim || !nama || !prodi) {
        alert("Mohon isi semua data!");
        return;
    }

    if (dataMhs.some(m => m.nim === nim)) {
        alert(`NIM ${nim} sudah terdaftar dalam sistem!`);
        return;
    }

    dataMhs.push({ nim, nama, prodi });
    sortingOtomatis();
    bersihkanForm();
}

function sortingOtomatis() {
    dataMhs.sort((a, b) => a.nim.localeCompare(b.nim));
    tampilkanTabel();
}

function pilihData(index) {
    editIndex = index;
    const m = dataMhs[index];

    document.getElementById('nim').value = m.nim;
    document.getElementById('nama').value = m.nama;
    document.getElementById('prodi').value = m.prodi;

    document.getElementById('btnSimpan').parentElement.style.display = 'none';
    document.getElementById('editControls').style.display = 'block';
    
    // Scroll ke atas otomatis
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateData() {
    const nim = document.getElementById('nim').value.trim();
    const nama = document.getElementById('nama').value.trim();
    const prodi = document.getElementById('prodi').value.trim();

    dataMhs[editIndex] = { nim, nama, prodi };
    sortingOtomatis();
    batalEdit();
}

function batalEdit() {
    editIndex = -1;
    bersihkanForm();
    document.getElementById('btnSimpan').parentElement.style.display = 'grid';
    document.getElementById('editControls').style.display = 'none';
}

function hapusData(index) {
    if (confirm(`Hapus data mahasiswa: ${dataMhs[index].nama}?`)) {
        dataMhs.splice(index, 1);
        tampilkanTabel();
    }
}

function cariData() {
    const keyword = document.getElementById('keyword').value.toLowerCase();
    const mode = document.getElementById('modeCari').value;
    
    const hasil = dataMhs.filter(m => m[mode].toLowerCase().includes(keyword));
    tampilkanTabel(hasil);
}

function bersihkanForm() {
    document.getElementById('nim').value = '';
    document.getElementById('nama').value = '';
    document.getElementById('prodi').value = '';
}