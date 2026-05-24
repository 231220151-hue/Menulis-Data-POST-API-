<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = mysqli_connect(
    "localhost",
    "root",
    "",
    "dbtoko"
);

if (!$conn) {
    echo json_encode([
        "success" => false,
        "message" => "Koneksi database gagal"
    ]);
    exit;
}

$nama  = $_POST['nama'];
$harga = $_POST['harga'];
$stok  = $_POST['stok'];

$query = "INSERT INTO barang(nama, harga, stok)
          VALUES('$nama', '$harga', '$stok')";

$result = mysqli_query($conn, $query);

if ($result) {
    echo json_encode([
        "success" => true,
        "message" => "Data berhasil ditambahkan"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Gagal menambahkan data"
    ]);
}
?>