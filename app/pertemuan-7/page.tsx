const Pertemuan7 = () => {
  const skor1 = [90, 80, 70, 60, 50];
  const skor2 = [90, 80, 70, 60, 50];
  const skor3 = new Array(40);
  const skor4 = [40];

  console.log(skor1[3]);
  console.log(skor2);
  console.log(skor3);
  console.log(skor4);

  console.log(typeof skor1);
  console.log(Array.isArray(skor1));
  console.log(skor1.length);
  console.log(skor1[skor1.length - 1]);

  skor1[2] = 75;
  console.log(skor1);
  skor1[2] = skor1[2] - 15;
  console.log(skor1);

  if (skor1[2] > 60) {
    console.log("LULUS");
  } else {
    console.log("TIDAK LULUS");
  }

  skor1[2] > 60 ? console.log("LULUS") : console.log("TIDAK LULUS");

  skor1.push(85);
  console.log(`skor1: ${skor1}`);

  let totalSkor1 = 0;

  for (let i = 0; i < skor1.length; i = i + 1) {
    totalSkor1 = totalSkor1 + skor1[i];
  }

  console.log(`Total Skor 1: ${totalSkor1}`);
  const rataRataSkor = totalSkor1 / skor1.length;
  console.log(`Rata-rata Skor 1: ${rataRataSkor}`);

  console.log(`skor2: ${skor2}`);
  let totalSkor2 = 0;
  for (const nilai of skor2) {
    totalSkor2 += nilai;
  }
  console.log(`Total Skor 2: ${totalSkor2}`);
  const rataRataSkor2 = totalSkor2 / skor2.length;
  console.log(`Rata-rata Skor 2: ${rataRataSkor2}`);

  const perkenalan = ["Salam", "nama", "saya", "Jowi"];

  //tanpa destructuring
  const salam = perkenalan[0];
  const nama = perkenalan[3];

  //dengan destructuring
  const [salam2, , , nama2] = perkenalan;
  const [salam3, , ...kataLain] = perkenalan;

  console.log(`salam3: ${salam3}`);
  console.log(`kataLain: ${kataLain}`);

  // Menambahkan elemen pada array menggunakan array spread
  const frameworks = ["reactjs", "nextjs", "yii2"];
  const newFrameworks = [...frameworks, "laravel", "rubyonrails"];
  console.log(`frameworks: ${frameworks}`);
  console.log(`newFrameworks: ${newFrameworks}`);

  // Menggabungkan dua buah array menggunakan array spread
  const car1 = ["Toyota", "Honda", "Nissan"];
  const car2 = ["Hyundai", "KIA", "Daewoo"];

  const allCar = [...car1, ...car2];
  console.log(allCar); // ["Toyota","Honda","Nissan“,"Hyundai","KIA","Daewoo"]

  return (
    <div>
      <h1 className="text-3xl font-bold">Pertemuan 7</h1>
    </div>
  );
};

export default Pertemuan7;