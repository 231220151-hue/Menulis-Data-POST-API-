function loadData(){

    fetch('http://localhost/api-toko/api.php')

    .then(response => response.json())

    .then(data => {

        let tbody = document.getElementById("dataBarang");

        tbody.innerHTML = "";

        data.forEach(item => {

            tbody.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.nama_barang}</td>
                <td>Rp ${parseInt(item.harga).toLocaleString("id-ID")}</td>
                <td>${item.stok}</td>
            </tr>
            `;

        });

    })

    .catch(error => {

        console.log(error);

        document.getElementById("dataBarang").innerHTML = `
        <tr>
            <td colspan="4">
                Gagal memuat data
            </td>
        </tr>
        `;

    });

}

// pertama kali load data
loadData();


// EVENT SUBMIT FORM
document.getElementById("formBarang")
.addEventListener("submit", function(e){

    // supaya halaman tidak refresh
    e.preventDefault();

    let formData = new FormData();

    formData.append(
        "nama_barang",
        document.getElementById("nama_barang").value
    );

    formData.append(
        "harga",
        document.getElementById("harga").value
    );

    formData.append(
        "stok",
        document.getElementById("stok").value
    );

    fetch('http://localhost/api-toko/tambah_barang.php', {

        method: 'POST',
        body: formData

    })

    .then(response => response.json())

    .then(result => {

        alert(result.message);

        // reset form
        document.getElementById("formBarang").reset();

        // reload data tabel otomatis
        loadData();

    })

    .catch(error => {

        console.log(error);

    });

});