/* Materi ringkas + contoh soal per bab (disusun mengikuti urutan Buku Siswa Matematika SMA/SMK Kelas X, Kemendikbudristek 2021) */
const BAB=(()=>{const{F,m}=U;return[
{s:'Eksponen & Logaritma',c:'#e63946',v:'eks',ic:'aⁿ',
intro:'Eksponen menuliskan perkalian berulang secara singkat, dan logaritma adalah kebalikannya: mencari pangkat. Keduanya dipakai untuk memodelkan pertumbuhan bakteri, bunga bank, dan peluruhan zat.',
konsep:[
{h:'Definisi eksponen',t:'Bilangan a dipangkatkan n berarti a dikalikan dengan dirinya sendiri sebanyak n kali.',f:[`a<sup>n</sup> = a × a × … × a (n faktor)`,`a<sup>0</sup> = 1, a ≠ 0`,`a<sup>−n</sup> = ${F(1,'a<sup>n</sup>')}`]},
{h:'Sifat-sifat eksponen',t:'Berlaku untuk basis yang sama. Hafalkan polanya: kali → pangkat dijumlah, bagi → dikurang, pangkat dari pangkat → dikali.',f:[`a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>`,`${F('a<sup>m</sup>','a<sup>n</sup>')} = a<sup>m−n</sup>`,`(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>`,`(ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup>`]},
{h:'Fungsi eksponen',t:'Bentuk f(x) = a · b<sup>x</sup>. Jika b > 1 terjadi pertumbuhan, jika 0 < b < 1 terjadi peluruhan. a adalah nilai awal.',f:[`f(x) = a · b<sup>x</sup>`,`Bunga majemuk: M<sub>t</sub> = M<sub>0</sub>(1 + i)<sup>t</sup>`]},
{h:'Bentuk akar',t:'Pangkat pecahan sama dengan akar. Penyebut berbentuk akar dirasionalkan dengan mengalikan bentuk sekawannya.',f:[`a<sup>m/n</sup> = <sup>n</sup>√a<sup>m</sup>`,`${F('a','√b')} = ${F('a√b','b')}`,`${F('a','b + √c')} = ${F('a(b − √c)','b² − c')}`]},
{h:'Logaritma',t:'Logaritma menjawab pertanyaan: "a dipangkatkan berapa agar hasilnya b?" Syarat: a > 0, a ≠ 1, b > 0.',f:[`<sup>a</sup>log b = c ⇔ a<sup>c</sup> = b`,`<sup>a</sup>log xy = <sup>a</sup>log x + <sup>a</sup>log y`,`<sup>a</sup>log ${F('x','y')} = <sup>a</sup>log x − <sup>a</sup>log y`,`<sup>a</sup>log x<sup>n</sup> = n · <sup>a</sup>log x`]}],
contoh:[
{j:'Menyederhanakan eksponen',q:`Sederhanakan ${F('2<sup>5</sup> × 2<sup>3</sup>','2<sup>4</sup>')}.`,st:[`Kerjakan pembilang dulu dengan sifat perkalian: ${m('2<sup>5</sup> × 2<sup>3</sup> = 2<sup>5+3</sup> = 2<sup>8</sup>')}.`,`Bagi dengan sifat pembagian: ${m(`${F('2<sup>8</sup>','2<sup>4</sup>')} = 2<sup>8−4</sup> = 2<sup>4</sup>`)}.`,`Hitung nilainya: ${m('2<sup>4</sup> = 16')}.`],ans:'16'},
{j:'Pertumbuhan bakteri',q:'Seorang peneliti mengamati 30 bakteri yang membelah menjadi dua setiap 30 menit. Berapa banyak bakteri setelah 3 jam?',st:[`Satu fase = 30 menit, jadi 3 jam = 6 fase. Misalkan x = banyak fase.`,`Setiap fase jumlahnya dikali 2, dengan nilai awal 30: ${m('f(x) = 30 · 2<sup>x</sup>')}.`,`Substitusi x = 6: ${m('f(6) = 30 · 2<sup>6</sup> = 30 · 64')}.`,`Banyak bakteri = ${m('1.920')}.`],ans:'1.920 bakteri'},
{j:'Peluruhan zat',q:'Sebuah zat 800 gram meluruh menjadi setengahnya setiap 5 tahun. Berapa massanya setelah 20 tahun?',st:[`Waktu paruh 5 tahun, jadi 20 tahun = 4 kali paruh.`,`Model peluruhan: ${m('M = 800 · (½)<sup>t/5</sup>')}, dengan b = ½ < 1.`,`${m('M = 800 · (½)<sup>4</sup> = 800 · ¹⁄₁₆')}.`,`Massa tersisa ${m('50 gram')}.`],ans:'50 gram'},
{j:'Menghitung logaritma',q:`Hitunglah ${m('<sup>2</sup>log 48 − <sup>2</sup>log 3 + <sup>2</sup>log 2')}.`,st:[`Gabungkan pengurangan: ${m('<sup>2</sup>log 48 − <sup>2</sup>log 3 = <sup>2</sup>log 16')}.`,`Gabungkan penjumlahan: ${m('<sup>2</sup>log 16 + <sup>2</sup>log 2 = <sup>2</sup>log 32')}.`,`Karena ${m('2<sup>5</sup> = 32')}, hasilnya ${m('5')}.`],ans:'5'}]},

{s:'Barisan & Deret',c:'#f77f00',v:'bar',ic:'Uₙ',
intro:'Barisan adalah daftar bilangan yang mengikuti pola. Deret adalah jumlah suku-suku barisan. Polanya bisa ditambah bilangan tetap (aritmetika) atau dikali bilangan tetap (geometri).',
konsep:[
{h:'Barisan aritmetika',t:'Selisih dua suku berurutan selalu sama, disebut beda (b).',f:[`b = U<sub>n</sub> − U<sub>n−1</sub>`,`U<sub>n</sub> = a + (n − 1)b`]},
{h:'Barisan geometri',t:'Perbandingan dua suku berurutan selalu sama, disebut rasio (r).',f:[`r = ${F('U<sub>n</sub>','U<sub>n−1</sub>')}`,`U<sub>n</sub> = a · r<sup>n−1</sup>`]},
{h:'Deret aritmetika',t:'Ide Gauss: pasangkan suku pertama dengan suku terakhir. Setiap pasangan jumlahnya sama.',f:[`S<sub>n</sub> = ${F('n','2')}(2a + (n − 1)b)`,`S<sub>n</sub> = ${F('n','2')}(a + U<sub>n</sub>)`]},
{h:'Deret geometri',t:'Gunakan rumus yang sesuai dengan besar rasio supaya hitungannya positif.',f:[`S<sub>n</sub> = ${F('a(r<sup>n</sup> − 1)','r − 1')}, r > 1`,`S<sub>n</sub> = ${F('a(1 − r<sup>n</sup>)','1 − r')}, r < 1`]},
{h:'Deret geometri tak hingga',t:'Jika −1 < r < 1, suku-sukunya makin kecil dan jumlahnya mendekati satu nilai tertentu (konvergen).',f:[`S<sub>∞</sub> = ${F('a','1 − r')}`]}],
contoh:[
{j:'Kursi di gedung pertunjukan',q:'Baris pertama sebuah gedung berisi 20 kursi, dan setiap baris di belakangnya bertambah 4 kursi. Ada berapa kursi di baris ke-15? Berapa total kursi dari 15 baris?',st:[`Polanya ditambah 4: barisan aritmetika dengan a = 20, b = 4.`,`${m('U<sub>15</sub> = 20 + (15 − 1) · 4 = 20 + 56 = 76')} kursi.`,`Total kursi: ${m(`S<sub>15</sub> = ${F(15,2)}(20 + 76) = ${F(15,2)} · 96`)}.`,`${m('S<sub>15</sub> = 720')} kursi.`],ans:'76 kursi; total 720 kursi'},
{j:'Melipat kertas',q:'Selembar kertas dilipat dua berkali-kali. Setiap lipatan membuat banyak lapisan menjadi dua kali lipat. Berapa lapisan setelah 8 kali lipatan?',st:[`Sebelum dilipat ada 1 lapisan, lalu 2, 4, 8, …: barisan geometri dengan r = 2.`,`Setelah n lipatan: ${m('L = 2<sup>n</sup>')}.`,`${m('L = 2<sup>8</sup> = 256')} lapisan.`],ans:'256 lapisan'},
{j:'Lintasan bola memantul',q:'Bola dijatuhkan dari ketinggian 6 m. Setiap memantul, tingginya menjadi ⅔ tinggi sebelumnya. Berapa panjang seluruh lintasan bola sampai berhenti?',st:[`Lintasan turun: 6 + 4 + ⁸⁄₃ + … dengan a = 6, r = ⅔.`,`${m(`S<sub>turun</sub> = ${F(6,'1 − ⅔')} = 18`)} m.`,`Lintasan naik: 4 + ⁸⁄₃ + … dengan a = 4: ${m(`S<sub>naik</sub> = ${F(4,'1 − ⅔')} = 12`)} m.`,`Total lintasan = 18 + 12 = ${m('30 m')}.`],ans:'30 m'}]},

{s:'Vektor',c:'#d9a400',v:'vek',ic:'→',
intro:'Vektor adalah besaran yang punya panjang dan arah, misalnya kecepatan, gaya, atau perpindahan. Di bidang koordinat, vektor ditulis dengan komponen x dan y.',
konsep:[
{h:'Notasi dan panjang vektor',t:'Vektor dari A ke B ditulis <b>AB</b>. Panjangnya dihitung dengan teorema Pythagoras.',f:[`<b>u</b> = (x, y) atau vektor kolom`,`|<b>u</b>| = √(x² + y²)`,`3D: |<b>u</b>| = √(x² + y² + z²)`]},
{h:'Jenis-jenis vektor',t:'Vektor negatif punya panjang sama tetapi arah berlawanan. Vektor ekuivalen punya panjang dan arah sama walau letaknya berbeda.',f:[`−<b>u</b> = (−x, −y)`,`Vektor satuan: û = ${F('<b>u</b>','|<b>u</b>|')}`,`<b>AB</b> = <b>b</b> − <b>a</b>`]},
{h:'Penjumlahan vektor',t:'Aturan segitiga: sambungkan pangkal <b>v</b> ke ujung <b>u</b>. Aturan jajargenjang: kedua vektor berpangkal sama, hasilnya diagonal.',f:[`<b>u</b> + <b>v</b> = (x₁ + x₂, y₁ + y₂)`]},
{h:'Pengurangan dan perkalian skalar',t:'Mengurangi berarti menambah vektor lawannya. Perkalian skalar k mengubah panjang vektor k kali; jika k negatif, arahnya berbalik.',f:[`<b>u</b> − <b>v</b> = <b>u</b> + (−<b>v</b>)`,`k<b>u</b> = (kx, ky)`]}],
contoh:[
{j:'Perpindahan pesawat',q:'Sebuah drone terbang dari titik A(1, 2) ke B(7, 10). Tentukan vektor perpindahan dan jaraknya.',st:[`Vektor perpindahan = ujung − pangkal: ${m('<b>AB</b> = (7 − 1, 10 − 2) = (6, 8)')}.`,`Jarak = panjang vektor: ${m('|<b>AB</b>| = √(6² + 8²) = √(36 + 64)')}.`,`${m('= √100 = 10')} satuan.`],ans:'(6, 8), jarak 10'},
{j:'Operasi campuran',q:`Jika <b>u</b> = (2, −1) dan <b>v</b> = (−3, 4), tentukan 2<b>u</b> − <b>v</b>.`,st:[`Perkalian skalar dulu: ${m('2<b>u</b> = (4, −2)')}.`,`Kurangkan komponen <b>v</b>: ${m('(4 − (−3), −2 − 4)')}.`,`Hasilnya ${m('(7, −6)')}.`],ans:'(7, −6)'},
{j:'Vektor satuan',q:`Tentukan vektor satuan dari <b>v</b> = (−5, 12).`,st:[`Hitung panjangnya: ${m('|<b>v</b>| = √(25 + 144) = 13')}.`,`Bagi setiap komponen dengan panjangnya: ${m(`û = (${F('−5',13)}, ${F(12,13)})`)}.`,`Cek: panjang û selalu 1.`],ans:'(−5/13, 12/13)'}]},

{s:'Trigonometri',c:'#5fa318',v:'tri',ic:'θ',
intro:'Trigonometri membandingkan panjang sisi-sisi segitiga siku-siku. Dengan perbandingan ini kita bisa mengukur tinggi gedung, pohon, atau piramida tanpa memanjatnya.',
konsep:[
{h:'Nama sisi segitiga siku-siku',t:'Terhadap sudut θ: sisi di hadapan θ disebut sisi depan, sisi yang mengapit θ (bukan miring) disebut sisi samping, dan sisi terpanjang disebut sisi miring.',f:[]},
{h:'Tiga perbandingan utama',t:'Cara mudah mengingatnya: SinDeMi, CosSaMi, TanDeSa.',f:[`sin θ = ${F('depan','miring')}`,`cos θ = ${F('samping','miring')}`,`tan θ = ${F('depan','samping')}`]},
{h:'Sudut istimewa',t:'Nilai untuk 30°, 45°, dan 60° berasal dari segitiga istimewa. Coba hafalkan polanya: sin naik ½√0, ½√1, ½√2, ½√3, ½√4.',f:[`sin 30° = ½, sin 45° = ½√2, sin 60° = ½√3`,`cos 30° = ½√3, cos 45° = ½√2, cos 60° = ½`,`tan 30° = ⅓√3, tan 45° = 1, tan 60° = √3`]},
{h:'Sudut elevasi dan depresi',t:'Sudut elevasi diukur dari garis mendatar ke atas, sudut depresi dari garis mendatar ke bawah. Tinggi benda = jarak mendatar × tan sudut.',f:[`tinggi = jarak × tan θ`]}],
contoh:[
{j:'Tinggi pohon',q:'Dina berdiri 12 m dari sebuah pohon dan melihat puncaknya dengan sudut elevasi 60°. Tinggi mata Dina 1,5 m. Berapa tinggi pohon?',st:[`Sisi samping = 12 m, sisi depan = t (dari mata ke puncak). Pakai tan.`,`${m(`tan 60° = ${F('t',12)}`)} → ${m('t = 12√3 ≈ 20,78')} m.`,`Tambahkan tinggi mata: ${m('20,78 + 1,5 ≈ 22,28')} m.`],ans:'≈ 22,28 m'},
{j:'Perbandingan dari satu nilai',q:'Diketahui sin θ = ³⁄₅ dengan θ sudut lancip. Tentukan cos θ dan tan θ.',st:[`sin θ = depan/miring, jadi depan = 3 dan miring = 5.`,`Cari sisi samping: ${m('√(5² − 3²) = √16 = 4')}.`,`${m(`cos θ = ${F(4,5)}`)} dan ${m(`tan θ = ${F(3,4)}`)}.`],ans:'cos θ = 4/5, tan θ = 3/4'},
{j:'Piramida',q:'Sebuah piramida beralas persegi bersisi 230 m. Sudut kemiringan sisinya terhadap tanah 52° (tan 52° ≈ 1,28). Perkirakan tinggi piramida.',st:[`Dari pusat alas ke tepi = setengah sisi = 115 m (sisi samping).`,`${m('tinggi = 115 × tan 52°')}.`,`${m('≈ 115 × 1,28 ≈ 147')} m.`],ans:'≈ 147 m'}]},

{s:'SPL & Pertidaksamaan',c:'#2a9d8f',v:'spl',ic:'x,y',
intro:'Sistem persamaan linear adalah beberapa persamaan linear yang harus dipenuhi bersamaan. Secara grafik, penyelesaiannya adalah titik potong garis-garisnya.',
konsep:[
{h:'SPLDV',t:'Dua persamaan dengan dua variabel. Penyelesaiannya adalah pasangan (x, y) yang memenuhi keduanya.',f:[`a₁x + b₁y = c₁`,`a₂x + b₂y = c₂`]},
{h:'Metode penyelesaian',t:'Grafik (cari titik potong), substitusi (nyatakan satu variabel lalu masukkan), eliminasi (samakan koefisien lalu jumlah/kurangkan), atau gabungan eliminasi-substitusi.',f:[]},
{h:'Banyak penyelesaian',t:'Dua garis bisa berpotongan (satu penyelesaian), sejajar (tidak ada penyelesaian), atau berimpit (tak hingga penyelesaian).',f:[`berpotongan: ${F('a₁','a₂')} ≠ ${F('b₁','b₂')}`,`sejajar: ${F('a₁','a₂')} = ${F('b₁','b₂')} ≠ ${F('c₁','c₂')}`]},
{h:'SPLTV',t:'Tiga persamaan dengan tiga variabel (x, y, z). Eliminasi satu variabel dari dua pasang persamaan sehingga menjadi SPLDV.',f:[]},
{h:'Pertidaksamaan linear dua variabel',t:'Gambar garis batasnya, lalu uji satu titik (biasanya (0, 0)). Jika titik uji memenuhi, daerah yang memuat titik itu adalah daerah penyelesaian.',f:[`ax + by ≤ c`]}],
contoh:[
{j:'Tiket pertunjukan',q:'Harga tiket dewasa dan anak berbeda. 2 tiket dewasa dan 3 tiket anak seharga Rp190.000, sedangkan 1 tiket dewasa dan 2 tiket anak seharga Rp110.000. Berapa harga masing-masing?',st:[`Misal dewasa = x, anak = y: ${m('2x + 3y = 190.000')} dan ${m('x + 2y = 110.000')}.`,`Kalikan persamaan kedua dengan 2: ${m('2x + 4y = 220.000')}.`,`Kurangkan: ${m('y = 30.000')}.`,`Substitusi: ${m('x = 110.000 − 60.000 = 50.000')}.`],ans:'Dewasa Rp50.000, anak Rp30.000'},
{j:'Metode substitusi',q:`Selesaikan ${m('y = 2x − 1')} dan ${m('3x + y = 14')}.`,st:[`y sudah dinyatakan dalam x, jadi substitusikan: ${m('3x + (2x − 1) = 14')}.`,`${m('5x = 15')} → ${m('x = 3')}.`,`${m('y = 2·3 − 1 = 5')}. Penyelesaian ${m('(3, 5)')}.`],ans:'(3, 5)'},
{j:'Daerah penyelesaian',q:`Apakah titik (2, 3) berada di daerah penyelesaian ${m('3x + 2y ≤ 12')}?`,st:[`Substitusi: ${m('3·2 + 2·3 = 12')}.`,`${m('12 ≤ 12')} bernilai benar.`,`Jadi titik (2, 3) termasuk daerah penyelesaian (tepat di garis batas).`],ans:'Ya, tepat di garis batas'}]},

{s:'Fungsi Kuadrat',c:'#1d6fd8',v:'kua',ic:'x²',
intro:'Grafik fungsi kuadrat berbentuk parabola, seperti lintasan bola basket atau air dari selang. Dari rumusnya kita bisa tahu titik tertinggi, titik jatuh, dan arah parabola.',
konsep:[
{h:'Bentuk umum',t:'Nilai a menentukan arah: a > 0 parabola terbuka ke atas (punya titik minimum), a < 0 terbuka ke bawah (punya titik maksimum).',f:[`f(x) = ax² + bx + c, a ≠ 0`]},
{h:'Sumbu simetri dan titik puncak',t:'Parabola simetris terhadap garis vertikal yang melalui titik puncak.',f:[`x<sub>p</sub> = ${F('−b','2a')}`,`y<sub>p</sub> = ${F('−D','4a')} = f(x<sub>p</sub>)`]},
{h:'Diskriminan',t:'D menentukan banyak titik potong dengan sumbu x: D > 0 dua titik, D = 0 menyinggung, D < 0 tidak memotong.',f:[`D = b² − 4ac`]},
{h:'Akar-akar persamaan kuadrat',t:'Bisa dicari dengan pemfaktoran, melengkapkan kuadrat, atau rumus ABC.',f:[`x<sub>1,2</sub> = ${F('−b ± √D','2a')}`]},
{h:'Mengonstruksi fungsi kuadrat',t:'Pilih bentuk yang sesuai dengan informasi yang diketahui.',f:[`Diketahui puncak (h, k): f(x) = a(x − h)² + k`,`Diketahui akar x₁, x₂: f(x) = a(x − x₁)(x − x₂)`]}],
contoh:[
{j:'Lintasan bola',q:'Tinggi bola (meter) setelah t detik dimodelkan h(t) = −5t² + 20t + 1. Kapan bola mencapai titik tertinggi, dan berapa tingginya?',st:[`a = −5 < 0, jadi parabola terbuka ke bawah dan punya titik maksimum.`,`${m(`t<sub>p</sub> = ${F('−20','2·(−5)')} = 2`)} detik.`,`${m('h(2) = −5·4 + 40 + 1 = 21')} m.`],ans:'Setelah 2 detik, tinggi 21 m'},
{j:'Rumus ABC',q:`Tentukan akar-akar ${m('2x² − 3x − 2 = 0')}.`,st:[`a = 2, b = −3, c = −2. ${m('D = 9 + 16 = 25')}.`,`${m(`x = ${F('3 ± 5',4)}`)}.`,`${m('x₁ = 2')} dan ${m('x₂ = −½')}.`],ans:'x = 2 atau x = −½'},
{j:'Menyusun fungsi dari puncak',q:'Sebuah parabola berpuncak di (1, −4) dan melalui (3, 0). Tentukan fungsinya.',st:[`Pakai bentuk puncak: ${m('f(x) = a(x − 1)² − 4')}.`,`Masukkan (3, 0): ${m('0 = a·4 − 4')} → ${m('a = 1')}.`,`${m('f(x) = (x − 1)² − 4 = x² − 2x − 3')}.`],ans:'f(x) = x² − 2x − 3'}]},

{s:'Statistika',c:'#7b2cbf',v:'sta',ic:'x̄',
intro:'Statistika membantu merangkum banyak data menjadi beberapa angka penting: di mana pusatnya (mean, median, modus), bagaimana letaknya (kuartil), dan seberapa menyebar (jangkauan, varian).',
konsep:[
{h:'Histogram dan frekuensi relatif',t:'Histogram menampilkan data kelompok sebagai batang yang saling menempel. Frekuensi relatif adalah frekuensi dibagi total data.',f:[`f<sub>relatif</sub> = ${F('f','n')}`]},
{h:'Ukuran pemusatan',t:'Mean adalah titik setimbang data, median nilai tengah setelah diurutkan, dan modus nilai yang paling sering muncul.',f:[`x̄ = ${F('Σx','n')}`,`Median data kelompok: Me = T<sub>b</sub> + ${F('½n − F','f')} · p`,`Modus data kelompok: Mo = T<sub>b</sub> + ${F('d₁','d₁ + d₂')} · p`]},
{h:'Ukuran penempatan (kuartil)',t:'Urutkan data. Letak Q₁ = n/4: jika bulat (m), Q₁ di antara data ke-m dan ke-(m+1); jika tidak bulat, bulatkan ke atas. Q₂ = median, Q₃ dicari dengan 3n/4.',f:[`Letak Q₁ = ${F('n',4)}, letak Q₃ = ${F('3n',4)}`]},
{h:'Ukuran penyebaran',t:'Makin kecil varian, makin seragam datanya. Simpangan baku adalah akar dari varian.',f:[`Jangkauan = x<sub>maks</sub> − x<sub>min</sub>`,`Jangkauan antarkuartil = Q₃ − Q₁`,`σ² = ${F('Σ(x − x̄)²','n')}`,`σ = √σ²`]}],
contoh:[
{j:'Nilai ulangan',q:'Nilai ulangan 8 siswa: 70, 85, 60, 90, 75, 85, 80, 95. Tentukan mean, median, dan modus.',st:[`Urutkan: 60, 70, 75, 80, 85, 85, 90, 95.`,`${m(`Mean = ${F(640,8)} = 80`)}.`,`n = 8 (genap): median = (80 + 85) : 2 = ${m('82,5')}.`,`85 muncul dua kali: modus = ${m('85')}.`],ans:'Mean 80, median 82,5, modus 85'},
{j:'Kuartil',q:'Tentukan Q₁ dan Q₃ dari data 12, 15, 11, 18, 20, 14, 16, 13, 19, 17 (n = 10).',st:[`Urutkan: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.`,`Letak Q₁ = 10/4 = 2,5 → bulatkan ke atas: data ke-3, ${m('Q₁ = 13')}.`,`Letak Q₃ = 30/4 = 7,5 → data ke-8, ${m('Q₃ = 18')}.`,`Jangkauan antarkuartil = 18 − 13 = ${m('5')}.`],ans:'Q₁ = 13, Q₃ = 18'},
{j:'Varian dan simpangan baku',q:'Tentukan varian dan simpangan baku dari data 4, 6, 8, 10, 12.',st:[`Mean = 40 : 5 = 8.`,`Selisih kuadrat: 16 + 4 + 0 + 4 + 16 = 40.`,`${m(`σ² = ${F(40,5)} = 8`)}.`,`${m('σ = √8 = 2√2 ≈ 2,83')}.`],ans:'σ² = 8, σ ≈ 2,83'}]},

{s:'Peluang',c:'#e0457b',v:'pel',ic:'P',
intro:'Peluang mengukur seberapa mungkin sebuah kejadian terjadi, dari 0 (mustahil) sampai 1 (pasti). Jika percobaan diulang sangat banyak kali, frekuensi relatifnya mendekati peluang teoretis.',
konsep:[
{h:'Ruang sampel dan peluang',t:'Ruang sampel S memuat semua hasil yang mungkin. Kejadian A adalah himpunan bagian dari S.',f:[`P(A) = ${F('n(A)','n(S)')}`,`0 ≤ P(A) ≤ 1`,`P(A') = 1 − P(A)`]},
{h:'Distribusi peluang',t:'Daftar semua nilai yang mungkin beserta peluangnya. Contoh: jumlah mata dua dadu punya nilai 2 sampai 12, dan jumlah 7 paling mungkin.',f:[`Σ P = 1`]},
{h:'Frekuensi harapan',t:'Perkiraan banyak kemunculan kejadian A jika percobaan dilakukan n kali.',f:[`F<sub>h</sub> = P(A) × n`]},
{h:'Aturan penjumlahan',t:'Dua kejadian saling lepas jika tidak bisa terjadi bersamaan. Jika bisa terjadi bersamaan, irisannya harus dikurangi agar tidak terhitung dua kali.',f:[`Saling lepas: P(A ∪ B) = P(A) + P(B)`,`Tidak saling lepas: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`]}],
contoh:[
{j:'Dua dadu',q:'Dua dadu dilempar. Berapa peluang jumlah mata dadu 7 atau 11?',st:[`n(S) = 36. Jumlah 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 cara.`,`Jumlah 11: (5,6), (6,5) → 2 cara.`,`Saling lepas: ${m(`P = ${F(6,36)} + ${F(2,36)} = ${F(8,36)} = ${F(2,9)}`)}.`],ans:'2/9'},
{j:'Kartu bridge',q:'Satu kartu diambil dari 52 kartu bridge. Berapa peluang terambil kartu merah atau As?',st:[`Ada 26 kartu merah dan 4 As, tetapi 2 As berwarna merah (tidak saling lepas).`,`${m(`P = ${F(26,52)} + ${F(4,52)} − ${F(2,52)} = ${F(28,52)}`)}.`,`Sederhanakan: ${m(F(7,13))}.`],ans:'7/13'},
{j:'Frekuensi harapan',q:'Dua koin dilempar 200 kali. Berapa kali diharapkan muncul tepat satu gambar?',st:[`S = {AA, AG, GA, GG}. Tepat satu gambar: AG, GA → P = ²⁄₄ = ½.`,`${m('F<sub>h</sub> = ½ × 200')}.`,`= ${m('100')} kali.`],ans:'100 kali'}]}
];})();
