let total = 0;

function tambahBarang() {
    let nama = document.getElementById("namaBarang").value;
    let harga = parseInt(document.getElementById("hargaBarang").value);
    let jumlah = parseInt(document.getElementById("jumlahBarang").value);

    if (!nama || !harga || !jumlah) {
        alert("Mohon isi semua data!");
        return;
    }

    let subtotal = harga * jumlah;
    total += subtotal;

    let row = `
        <tr>
            <td>${nama}</td>
            <td>${harga}</td>
            <td>${jumlah}</td>
            <td>${subtotal}</td>
            <td><button onclick="hapusBarang(this, ${subtotal})">Hapus</button></td>
        </tr>
    `;

    document.getElementById("listBarang").innerHTML += row;
    document.getElementById("totalHarga").innerText = total;

    // Reset input
    document.getElementById("namaBarang").value = "";
    document.getElementById("hargaBarang").value = "";
    document.getElementById("jumlahBarang").value = "";
}

function hapusBarang(btn, subtotal) {
    total -= subtotal;
    document.getElementById("totalHarga").innerText = total;

    btn.parentElement.parentElement.remove();
}
