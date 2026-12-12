/* DATA MOTIF BATIK
   Dipakai halaman Motif (grid + popup) dan kotak pencarian.
   Tambah motif baru: salin satu blok { ... } lalu isi ulang.
   Isi makna ditulis ulang dari ringkasan "Baticks" (rujukan: Museum Sonobudoyo,
   Dinas Kebudayaan DIY, Batik Tulis Giriloyo, jurnal Agustina 2021, Hasanah & Ratyaningrum 2025)
   dan ringkasan Kraton Jogja tentang batik larangan. Nitik, Semen: Baticks (Zuhro 2021; Widodo 2007).
   Ciptoning: detik.com/jogja dan goodnewsfromindonesia.id (belum ada di Baticks). */
var MOTIF = [
  {
    id: 'parang-rusak',
    nama: 'Parang Rusak',
    singkat: 'Ombak yang tak pernah berhenti: teguh dan berani.',
    makna: 'Pola diagonal yang menyerupai ombak Laut Selatan menghantam karang (dikaitkan dengan kisah Panembahan Senopati di Parangtritis, dan juga dengan bentuk pedang) melambangkan keteguhan hati, semangat perjuangan, keberanian, konsistensi, dan kebijaksanaan seorang pemimpin. Parang Rusak ditetapkan sebagai motif larangan pertama oleh Sri Sultan Hamengku Buwono I pada 1785.',
    ciri: 'Garis diagonal berulang tanpa putus, berbentuk huruf S yang saling terkait seperti ombak. Di sela pola ada unsur belah ketupat yang disebut mlinjon. Ukuran pola menentukan jenisnya: Parang Rusak Barong, Parang Barong, Parang Gendreh, dan Parang Klithik.',
    guna: 'Termasuk batik larangan (Awisan Dalem) keraton. Jenis berpola besar seperti Parang Rusak Barong hanya untuk raja dan putra mahkota, sedangkan pola yang lebih kecil dipakai kalangan keluarga keraton menurut tingkatannya. Aturannya berlaku di lingkungan keraton. Di luar itu, Parang hadir di busana dan kerajinan masa kini.',
    gambar: 'motif-parang-rusak.jpg'
  },
  {
    id: 'kawung',
    nama: 'Kawung',
    singkat: 'Bulatan buah aren: suci, bijak, dan mengendalikan diri.',
    makna: 'Kawung dikenal sebagai simbol kesempurnaan, kemurnian, dan kesucian. Filosofinya berkaitan dengan konsep suwung (kosong), yaitu orang yang mampu mengendalikan hawa nafsu dan keinginan duniawi. Pesannya: kendalikan diri, jaga kesucian hati, bersikap bijaksana, dan rendah hati. Motif ini juga dikaitkan dengan tokoh Semar dalam pewayangan sebagai lambang kebijaksanaan.',
    ciri: 'Bulatan atau elips yang menyerupai buah kawung (aren atau kolang-kaling), tersusun geometris dan teratur mengelilingi satu pusat. Ada pula yang menafsirkannya sebagai bunga teratai.',
    guna: 'Termasuk batik larangan yang ditekankan pada masa Sri Sultan Hamengku Buwono VII; di keraton Yogyakarta boleh dikenakan Sentana Dalem. Motif ini diperkirakan sudah dikenal sejak abad ke-13, dengan bentuk serupa pada ukiran candi seperti Prambanan.',
    gambar: 'motif-kawung.jpg'
  },
  {
    id: 'sido-mukti',
    nama: 'Sido Mukti',
    singkat: 'Doa agar hidup bahagia, mulia, dan sejahtera.',
    makna: 'Sido berarti jadi atau terwujud, mukti berarti bahagia, mulia, sejahtera, dan berkecukupan. Motif ini adalah doa agar pemakainya hidup bahagia lahir dan batin, bukan hanya berkecukupan harta. Tiap ornamen punya pesan: kupu-kupu (kesabaran dalam proses menuju hidup lebih baik), singgasana (kehormatan dan tanggung jawab), meru atau gunungan (keteguhan), dan bunga (pertumbuhan menuju kebaikan).',
    ciri: 'Gabungan ornamen kupu-kupu, singgasana, meru, dan bunga, diisi isen-isen seperti sawut, cecekan, ukel, dan cecek pitu. Gaya klasiknya berwarna soga (cokelat). Motif ini berkembang di lingkungan keraton Surakarta dan berkaitan dengan motif Sido Mulyo.',
    guna: 'Dipakai pada pernikahan adat Jawa, misalnya siraman, kerikan, ijab, dan panggih. Kedua mempelai mengenakan kain bermotif sama yang disebut kain sawitan, sebagai harapan hidup selaras. Kini juga dibuat di sentra batik seperti Giriloyo, Imogiri, Bantul.',
    gambar: 'motif-sido-mukti.jpg'
  },
  {
    id: 'ceplok',
    nama: 'Ceplok',
    singkat: 'Pola geometris yang teratur: tekun, seimbang, selaras.',
    makna: 'Susunan yang berulang dan simetris menggambarkan ketekunan, kedisiplinan, dan ketelitian. Bentuknya yang seimbang melambangkan keharmonisan dan keselarasan, termasuk hubungan manusia dengan sesama, alam, dan nilai spiritual. Ceplok punya banyak variasi, jadi makna tiap kain bisa berbeda menurut daerah, pembuat, dan unsur yang dipakai.',
    ciri: 'Bentuk geometris yang teratur, simetris, dan diulang konsisten. Sebagian variasinya berbentuk bunga dengan kelopak simetris.',
    guna: 'Cocok untuk pakaian, kain, tas, dan aksesori masa kini, karena polanya mudah dipadukan dengan berbagai desain. Motif ini juga dipakai sebagai media belajar karakter seperti ketekunan, kesabaran, dan keharmonisan.',
    gambar: 'motif-ceplok.jpg'
  },
  {
    id: 'truntum',
    nama: 'Truntum',
    singkat: 'Bintang kecil di langit malam: cinta yang tumbuh kembali.',
    makna: 'Nama Truntum dikaitkan dengan tumaruntum (tumbuh kembali) dan nuntun (menuntun). Maknanya cinta kasih yang tulus, setia, dan terus tumbuh, sekaligus tuntunan orang tua kepada anak yang memasuki kehidupan rumah tangga. Menurut kisah yang diwariskan, motif ini diciptakan Kanjeng Ratu Kencana, permaisuri Sunan Paku Buwana III, yang terinspirasi bunga dan bintang di malam hari. Itu tradisi tutur, bukan catatan sejarah yang pasti.',
    ciri: 'Bunga tanjung kecil yang menyerupai bintang, tersebar teratur dan berulang. Latarnya gelap (cokelat soga hingga biru kehitaman), ornamennya putih kekuningan atau kuning. Motif ini berkembang di lingkungan keraton Surakarta.',
    guna: 'Secara tradisional dikenakan orang tua pengantin dalam pernikahan adat Jawa, sebagai simbol kasih sayang, tuntunan, dan harapan. Kini diterapkan juga pada busana, aksesori, dan kerajinan.',
    gambar: 'motif-truntum.jpg'
  },
  {
    id: 'ciptoning',
    nama: 'Ciptoning',
    singkat: 'Arjuna bertapa: menguasai diri, bijak, dan berwibawa.',
    makna: 'Nama Ciptoning dikaitkan dengan cipta hening atau cipta bening, yaitu cipta yang murni dan tidak tercampur nafsu duniawi, serta dengan Begawan Ciptoning Mintaraga, nama Arjuna saat bertapa dalam kisah wayang. Motif ini menggambarkan Arjuna yang mesu diri (menguasai diri), mengalahkan godaan dan hawa nafsu, sebagai lambang kebijaksanaan. Pemakainya diharapkan tampil berwibawa, sopan, bijaksana, bertata krama, dan meneladani semangat kesatria serta selalu ingat kepada Tuhan.',
    ciri: 'Bidang belah ketupat berbingkai motif parang. Tiap bidang berisi adegan wayang dari kisah Ciptoning, dan sudutnya dihiasi gurdha, lidah api, pohon hayat, meru, dan burung.',
    guna: 'Sumber yang dirujuk tidak menyebut acara atau pemakai tertentu. Yang ditekankan adalah harapan agar pemakainya berwibawa dan bijaksana seperti Arjuna dalam pertapaannya.',
    gambar: 'motif-ciptoning.jpg'
  },
  {
    id: 'nitik',
    nama: 'Nitik',
    singkat: 'Titik persegi tersusun seperti anyaman: teliti dan tekun.',
    makna: 'Titik-titik kecil yang disusun teratur menunjukkan bahwa keindahan lahir dari unsur kecil yang dikerjakan dengan ketelitian, keteraturan, keselarasan, dan ketekunan. Tiap variasi punya makna sendiri. Rengganis menggambarkan kecantikan, keluwesan, dan ketangkasan pemimpin perempuan. Jaya Kirana melambangkan kewibawaan yang cemerlang. Kuncup Kanthil mengingatkan manusia agar kemanthil, yaitu selalu berpegang pada sangkan paraning dumadi (asal dan tujuan hidup).',
    ciri: 'Pola geometris dari titik dan garis yang menyerupai kain tenun. Titiknya berbentuk persegi atau belah ketupat karena dibuat dengan canting cawang. Sebagian besar ragam hiasnya berasal dari bentuk flora. Nitik dikerjakan tanpa pola lengkap, hanya dengan garis bantu belah ketupat. Penelitian Zuhro (2021) mengidentifikasi sekitar 60 motif.',
    guna: 'Batik klasik tertua di Yogyakarta, terpengaruh kain patola India yang dikenal keraton sebagai kain cinde. Kainnya digemari kalangan keraton, dipakai raja dan bangsawan, dan dikenakan sebagian penari Bedhaya Ketawang. Kini dilestarikan pengrajin di Dusun Trimulyo, Bantul.',
    gambar: 'motif-nitik.jpg'
  },
  {
    id: 'semen',
    nama: 'Semen',
    singkat: 'Tunas yang tumbuh: kehidupan, kesuburan, dan alam yang selaras.',
    makna: 'Nama Semen dikaitkan dengan semi atau tunas, yaitu kehidupan yang terus tumbuh. Motif ini melambangkan pertumbuhan, kesuburan, kemakmuran, serta keselarasan manusia dengan alam. Pada Semen Rama gaya Yogyakarta, delapan unsur utamanya dihubungkan dengan ajaran kepemimpinan Asthabrata dalam Serat Rama: pohon hayat, meru, garuda, binatang, burung, pusaka, bangunan atau perahu, dan lidah api. Hubungan itu merupakan hasil kajian Widodo (2007), bukan satu-satunya tafsir semua motif Semen.',
    ciri: 'Susunan ornamen alam yang lebih bebas daripada motif geometris: tumbuhan, hewan, burung, gunung (meru), dan unsur lain. Gaya klasik Yogyakarta berwarna cokelat soga, biru wedel, hitam, dan putih.',
    guna: 'Semen Rama dipakai pada upacara panggih dan mitoni (tingkeban). Menurut Kraton Jogja, Semen Gedhe Sawat Gurdha dan Semen Gedhe Sawat Lar punya aturan pemakaian menurut garis keturunan dan kedudukan, sedangkan Semen tanpa gambar meru, garuda, dan sayap boleh dipakai siapa saja.',
    gambar: 'motif-semen.jpg'
  }
];
