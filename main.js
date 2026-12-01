// komputer memilih angka acak dari 1 sampai 100
let angkaRahasia = Math.floor(Math.random() * 100) + 1
let percobaan = 0

function cekTebakan() {
  // ambil angka ke bahan dari kotak kotak teks input 
  let tebakan = Number(document.getElementById('input-tebakan').value)
  
  // teks pesan hasil tebakan
  let pesan = document.getElementById('pesan-hasil')
  
  // tambah jumlah percobaan tebakan 
  percobaan++
  
  // menampilkan jumlah percobaan tebakan 
  document.getElementById('teks-percobaan').innerText = percobaan
  
  // logika perbandingan angka rahasia dan angka tebakan 
  if (tebakan == angkaRahasia) {
    // tebakan cocok, tampilkan pesan bahwa tebakan benar
    pesan.innerText = "✅ TEBAKAN BENAR !"
  } else if (tebakan > angkaRahasia) {
    // tebakan lebih besar, tampilan pesan bahwa tebakan terlalu besar
    pesan.innerText = "terlalu BESAR! coba turunkan."
  } else {
    // tebakan lebih kecil, tampilkan bahwa tebakan terlalu kecil
    pesan.innerText = "terlalu KECIL! coba naikan."
  }
}