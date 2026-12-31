"use client"
export default function Tugas1A() {
  const panjang = 10;
  const lebar = 5;
  const luas = panjang * lebar;
  const keliling = 2 * (panjang + lebar);

  console.log(`Persegi panjang dengan panjang sisi ${panjang} dan ${lebar} memiliki luas ${luas} dan keliling ${keliling}.`);

  return <p>1A - Cek Console</p>;
}