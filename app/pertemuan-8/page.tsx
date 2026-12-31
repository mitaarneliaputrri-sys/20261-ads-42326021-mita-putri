const pengenalanObject = () => {

 // Membuat object (membuat key-value)

const dosenn1 = {
nidn: '0613127804',
'nama': 'Yusuf Yudhistira',
'tgl lahir': '13/12/1978', // tdk disarankan, krn key menggunakan spasi
alamatLengkap: 'Jl. Kesana Kemari Bumiayu',
pekerjaan: 'Dosen',
jobFungsional: '',
jml_anak: 2, // penamaan key tdk disarankan, krn snake_case
100: 'seratus', // penamaan key tdk disarankan, krn bertipe data number
mataKuliah: [ // value berupa array
'Algoritma & Pemrograman',
'Sistem Basisdata',
'Artificial Intelligence'
],
kendaraan: { merk: 'Lamborghini', tipe: 'Aventador' }, // value berupa object lagi
lulusan: [ // value berupa array of objects
{ jenjang: 'S1', universitas: 'Universitas Indonesia', thn_lulus: 2001 },
{ jenjang: 'S2', universitas: 'Universitas Indonesia', thn_lulus: 2003 }
],
fungsi: () => { // value berupa method/function (anonymous function)
console.log('Fungsi dijalankan');
},
};

//akses menggunakan kurung siku
console.log(dosenn1["nama"]);
console.log(dosenn1["lulusan"]);
console.log(dosenn1["tgl lahir"]);
//pengecualian untuk tanggal lahir tidak disarankan pake akses dot. harus pake kurung siku, kalo pake dot akan error karena ada spasi
//akses menggunakan dot(titik)
console.log(dosenn1.alamatLengkap);
console.log(dosenn1.kendaraan);
//kalo make variabel kendaraan saja akan hanya mengembalikan nilainya saja, jadi tulisan merk juga ikut terbawa.
// cara akses untuk memanggil nama kendaraanya saja adalah sbg:
console.log(dosenn1.kendaraan.merk);
//jika pake cara template literal:

console.log(`Pak ${dosenn1.nama} menggunakan mobil ${dosenn1.kendaraan.merk} dengan tipe ${dosenn1.kendaraan.tipe}`);

console.log(Object.keys(dosenn1));

console.log(dosenn1.jobFungsional);
dosenn1.jobFungsional = "Asisten Profesor";
console.log(dosenn1.jobFungsional);
// akses diatas kurang relevan karna kita pakai typeScript bukan Js

// objek destructuring
const {nidn, nama, alamatLengkap} = dosenn1;
console.log("Pak ${nama} merupakan dosen dengan NIDN ${nidn} beralamat di ${alamatLengkap}");

//karna ada deklarasi diatas dan kita akan membuat deklarasi baru jadii kita gunakan lixical scopp
// lexical scop
// objek destructuring dengan rest operator
{
    console.log(dosenn1);
    const {nama, alamatLengkap, ...Atributlain } = dosenn1;
    console.log(Atributlain);
}


{
    const mahasiswa = {nim:"42326021", nama:"Mita Arnelia Putri" };
    const pekerjaan = {status:"mahasiswa", institusi:"Universitas Peradaban"};

    // cloning objek
    const dosenbaru = { ...dosenn1 };
    console.log(dosenbaru);

    // memberi nama lain pada objek yang sama (menggunakan asiggment)
    const dosenbaruSekali = dosenn1;
    // menggabungkan dua objek menggunakan spread operator
    const mahasiswapekerjaan = {...mahasiswa, ...pekerjaan };
    console.log(mahasiswapekerjaan);
    console.log('Objek mahasiswapekerjaan: ${mahasiswapekerjaan}');
}
  return (
    <div>
        <h1 className="font-bold text-3xl">Pertemuan 8</h1>
      
    </div>
  )
}

export default pengenalanObject