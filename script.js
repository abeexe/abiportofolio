/* ==========================================================================
   ABIMANYU ERWANTAMA — PORTFOLIO V2.0 INTERACTION, I18N & MOTION ENGINE
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. BILINGUAL DICTIONARY (EN Default / ID Bahasa Indonesia)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      skipLink: 'Skip to main content',
      preloaderStatus: 'CALIBRATING INTERFACE',
      navAbout: 'About',
      navTools: 'Tools',
      navAiTeam: 'AI Team',
      navWhatIDo: 'Expertise',
      navWork: 'Work',
      navTimeline: 'Timeline',
      navContact: 'Contact',
      heroStatus: 'OPEN TO INTERNSHIP OPPORTUNITIES',
      heroLocation: 'PONOROGO, EAST JAVA, INDONESIA',
      heroEyebrow: 'Politeknik Negeri Madiun — Teknologi Rekayasa Otomasi',
      heroRole: 'Automation Engineering Student.',
      btnExplore: 'Explore My Work',
      btnCv: 'Download CV',
      connectLabel: 'CONNECT //',
      scrollExplore: 'SCROLL TO EXPLORE',
      aboutIndex: '02 // PROFILE',
      aboutTitle: 'ABOUT ME',
      aboutStatement:
        'Engineering practical automation systems that bridge physical hardware, control logic, and web-based intelligence.',
      labelFullName: 'FULL NAME',
      labelBirthDate: 'BIRTH DATE',
      valueBirthDate: '19 June 2006',
      labelOrigin: 'ORIGIN',
      valueOrigin: 'Ponorogo, East Java',
      labelEducation: 'EDUCATION',
      labelMajor: 'MAJOR',
      aboutP1:
        'I am an Automation Engineering student at Politeknik Negeri Madiun, originally from Ponorogo, East Java, Indonesia.',
      aboutP2:
        'My interests focus on Industrial Automation, Industrial Internet of Things, embedded systems, and intelligent monitoring solutions.',
      aboutP3:
        'Through academic and personal projects, I have explored hardware-software integration, sensor data acquisition, industrial communication, electronics wiring, and web-based monitoring systems.',
      aboutP4:
        'I enjoy turning engineering concepts into practical solutions through technology and continuous learning.',
      toolsIndex: '03 // SOFTWARE & PLATFORMS',
      toolsTitle: 'I DO',
      toolsSubtitle:
        'Tools I use to design, develop, simulate, and build engineering solutions.',
      toolsInteractionHint:
        'Hover or tap any application icon to inspect its name and category.',
      aiIndex: '04 // DIGITAL WORKFLOW',
      aiTitle: 'MY BEST TEAM',
      aiSubtitle:
        'AI-powered tools that support my learning, creativity, research, and development workflow.',
      whatIDoIndex: '05 // CORE DOMAINS',
      whatIDoTitle: 'WHAT I DO',
      whatIDoSubtitle:
        'Technical domains explored across coursework, laboratory prototyping, and hardware-software projects.',
      workIndex: '06 // PORTFOLIO ARCHIVE',
      workTitle: 'SELECTED WORK',
      workSubtitle:
        'Engineering and automation projects. Select any project to inspect system architecture, hardware, software, and documentation.',
      timelineIndex: '07 // ACADEMIC & ACTIVITIES',
      timelineTitle: 'TIMELINE',
      timelineSubtitle:
        'Academic foundation, student organization involvement, and expandable records for upcoming experiences and certificates.',
      contactIndex: '08 // INITIATE COLLABORATION',
      contactTitleHtml:
        'LET&rsquo;S BUILD<br>SOMETHING<br>TOGETHER<span class="accent-dot">.</span>',
      contactDesc:
        'Open to internship opportunities, engineering collaboration, and industrial automation projects.',
      btnContactEmail: 'Contact via Email',
      btnCopyEmail: 'Copy Email',
      directEmailLabel: 'DIRECT EMAIL',
      backToTop: 'BACK TO TOP ↑',
      modalClose: 'CLOSE',
      modalHeadingOverview: '01 // Overview',
      modalHeadingObjectives: '02 // Objectives',
      modalHeadingArchitecture: '03 // System Architecture',
      modalHeadingHardware: '04 // Hardware',
      modalHeadingSoftware: '05 // Software',
      modalHeadingContribution: '06 // My Contribution',
      modalHeadingDocs: '07 // Project Documentation',
      modalHeadingGallery: '08 // Gallery',
      modalPrev: 'Previous',
      modalNext: 'Next',
      viewDetails: 'View Details',
      localSpec: 'Local Spec',
      githubBtn: 'View GitHub Repository',
      githubTodo: 'GitHub Repository: Not publicly linked',
      toastLang: 'Language switched to English.',
      toastSoundOn: 'Interface sound effects enabled.',
      toastSoundOff: 'Interface sound effects muted.',
      toastEmailCopied: 'Email copied: abiroots22@gmail.com',
      toastCvMissing: 'CV file not found yet — place your PDF at assets/documents/cv.pdf',
      toastCvDownload: 'Downloading CV (assets/documents/cv.pdf)'
    },
    id: {
      skipLink: 'Lompat ke konten utama',
      preloaderStatus: 'MENYIAPKAN ANTARMUKA',
      navAbout: 'Tentang',
      navTools: 'Aplikasi',
      navAiTeam: 'Tim AI',
      navWhatIDo: 'Keahlian',
      navWork: 'Proyek',
      navTimeline: 'Linimasa',
      navContact: 'Kontak',
      heroStatus: 'TERBUKA UNTUK KESEMPATAN MAGANG',
      heroLocation: 'PONOROGO, JAWA TIMUR, INDONESIA',
      heroEyebrow: 'Politeknik Negeri Madiun — Teknologi Rekayasa Otomasi',
      heroRole: 'Mahasiswa Teknologi Rekayasa Otomasi.',
      btnExplore: 'Lihat Karya Saya',
      btnCv: 'Unduh CV',
      connectLabel: 'TERHUBUNG //',
      scrollExplore: 'GULIR KE BAWAH',
      aboutIndex: '02 // PROFIL',
      aboutTitle: 'TENTANG SAYA',
      aboutStatement:
        'Merancang sistem otomasi praktis yang menghubungkan perangkat keras fisik, logika kendali, dan sistem monitoring berbasis web.',
      labelFullName: 'NAMA LENGKAP',
      labelBirthDate: 'TANGGAL LAHIR',
      valueBirthDate: '19 Juni 2006',
      labelOrigin: 'ASAL DAERAH',
      valueOrigin: 'Ponorogo, Jawa Timur',
      labelEducation: 'PENDIDIKAN',
      labelMajor: 'PROGRAM STUDI',
      aboutP1:
        'Saya merupakan mahasiswa Teknologi Rekayasa Otomasi di Politeknik Negeri Madiun yang berasal dari Ponorogo, Jawa Timur.',
      aboutP2:
        'Saya memiliki ketertarikan pada bidang otomasi industri, Industrial Internet of Things, embedded systems, dan pengembangan sistem monitoring cerdas.',
      aboutP3:
        'Melalui berbagai proyek akademik dan pengembangan mandiri, saya telah mempelajari integrasi hardware dan software, akuisisi data sensor, komunikasi industri, wiring elektronika, serta sistem monitoring berbasis web.',
      aboutP4:
        'Saya senang mengembangkan konsep teknik menjadi solusi praktis melalui teknologi dan proses pembelajaran berkelanjutan.',
      toolsIndex: '03 // PERANGKAT LUNAK & PLATFORM',
      toolsTitle: 'I DO',
      toolsSubtitle:
        'Perangkat lunak dan aplikasi yang saya gunakan untuk merancang, mengembangkan, menyimulasikan, dan membangun solusi teknik.',
      toolsInteractionHint:
        'Arahkan kursor atau ketuk ikon aplikasi mana saja untuk melihat nama dan kategorinya.',
      aiIndex: '04 // ALUR KERJA DIGITAL',
      aiTitle: 'MY BEST TEAM',
      aiSubtitle:
        'Alat berbasis AI yang mendukung alur belajar, kreativitas, riset, dan pengembangan saya.',
      whatIDoIndex: '05 // BIDANG KEAHLIAN',
      whatIDoTitle: 'WHAT I DO',
      whatIDoSubtitle:
        'Bidang teknis yang dipelajari melalui perkuliahan, praktik laboratorium, dan proyek integrasi hardware-software.',
      workIndex: '06 // ARSIP PORTOFOLIO',
      workTitle: 'SELECTED WORK',
      workSubtitle:
        'Proyek rekayasa dan otomasi pilihan. Klik proyek mana saja untuk melihat arsitektur sistem, hardware, software, dan dokumentasinya.',
      timelineIndex: '07 // AKADEMIK & ORGANISASI',
      timelineTitle: 'LINIMASA',
      timelineSubtitle:
        'Riwayat pendidikan, aktivitas organisasi kemahasiswaan, serta slot tambahan untuk pengalaman dan sertifikat mendatang.',
      contactIndex: '08 // MULAI KOLABORASI',
      contactTitleHtml:
        'MARI BANGUN<br>SESUATU<br>BERSAMA<span class="accent-dot">.</span>',
      contactDesc:
        'Terbuka untuk kesempatan magang, kolaborasi teknik, dan proyek otomasi industri.',
      btnContactEmail: 'Hubungi via Email',
      btnCopyEmail: 'Salin Email',
      directEmailLabel: 'EMAIL LANGSUNG',
      backToTop: 'KEMBALI KE ATAS ↑',
      modalClose: 'TUTUP',
      modalHeadingOverview: '01 // Ringkasan',
      modalHeadingObjectives: '02 // Tujuan',
      modalHeadingArchitecture: '03 // Arsitektur Sistem',
      modalHeadingHardware: '04 // Perangkat Keras',
      modalHeadingSoftware: '05 // Perangkat Lunak',
      modalHeadingContribution: '06 // Kontribusi Saya',
      modalHeadingDocs: '07 // Dokumentasi Proyek',
      modalHeadingGallery: '08 // Galeri',
      modalPrev: 'Sebelumnya',
      modalNext: 'Berikutnya',
      viewDetails: 'Lihat Detail',
      localSpec: 'Spesifikasi Lokal',
      githubBtn: 'Buka Repositori GitHub',
      githubTodo: 'Repositori GitHub: Belum dipublikasikan',
      toastLang: 'Bahasa diubah ke Bahasa Indonesia.',
      toastSoundOn: 'Efek suara antarmuka diaktifkan.',
      toastSoundOff: 'Efek suara antarmuka dimatikan.',
      toastEmailCopied: 'Email disalin: abiroots22@gmail.com',
      toastCvMissing: 'File CV belum tersedia — letakkan PDF Anda di assets/documents/cv.pdf',
      toastCvDownload: 'Mengunduh CV (assets/documents/cv.pdf)'
    }
  };

  /* ------------------------------------------------------------------------
     2. DATA: "I DO." APPLICATIONS (12 Tools in 4 Categories)
     ------------------------------------------------------------------------ */
  const TOOL_CATEGORIES = [
    {
      title: { en: 'Industrial Automation', id: 'Otomasi Industri' },
      items: [
        { name: 'Haiwell SCADA', initials: 'HW', src: 'assets/logos/applications/haiwell-scada.png' },
        { name: 'Haiwell Cloud', initials: 'HWC', src: 'assets/logos/applications/haiwell-cloud.png' },
        { name: 'CX-One', initials: 'CX', src: 'assets/logos/applications/cx-one.png' },
        { name: 'E-TAP', initials: 'ETAP', src: 'assets/logos/applications/etap.png' }
      ]
    },
    {
      title: { en: 'Engineering & Simulation', id: 'Rekayasa & Simulasi' },
      items: [
        { name: 'AutoCAD', initials: 'ACAD', src: 'https://cdn.simpleicons.org/autodesk/0696D7' },
        { name: 'SketchUp', initials: 'SKP', src: 'https://cdn.simpleicons.org/sketchup' },
        { name: 'Proteus', initials: 'PRT', src: 'assets/logos/applications/proteus.png' },
        { name: 'PSIM', initials: 'PSIM', src: 'assets/logos/applications/psim.png' }
      ]
    },
    {
      title: { en: 'Development', id: 'Pengembangan' },
      items: [
        { name: 'Arduino IDE', initials: 'ARD', src: 'https://cdn.simpleicons.org/arduino' },
        { name: 'Visual Studio Code', initials: 'VS', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' }
      ]
    },
    {
      title: { en: 'Productivity & Design', id: 'Produktivitas & Desain' },
      items: [
        { name: 'Microsoft Word', initials: 'WORD', src: 'https://api.iconify.design/vscode-icons/file-type-word.svg' },
        { name: 'Canva', initials: 'CNV', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     3. DATA: "MY BEST TEAM." (8 AI Tools)
     ------------------------------------------------------------------------ */
  const AI_TOOLS = [
    { name: 'Claude AI', initials: 'CLD', src: 'https://cdn.simpleicons.org/claude' },
    { name: 'Antigravity', initials: 'AG', src: 'assets/logos/ai-tools/antigravity.png' },
    { name: 'Midjourney', initials: 'MJ', src: 'assets/logos/ai-tools/midjourney.png' },
    { name: 'ChatGPT', initials: 'GPT', src: 'assets/logos/ai-tools/chatgpt.png' },
    { name: 'DeepSeek', initials: 'DS', src: 'https://cdn.simpleicons.org/deepseek' },
    { name: 'Qwen', initials: 'QW', src: 'https://cdn.simpleicons.org/qwen' },
    { name: 'GPAI', initials: 'GPAI', src: 'assets/logos/ai-tools/gpai.png' },
    { name: 'Gemini', initials: 'GMN', src: 'https://cdn.simpleicons.org/googlegemini' }
  ];

  /* ------------------------------------------------------------------------
     4. DATA: "WHAT I DO." (9 Areas — Bilingual)
     ------------------------------------------------------------------------ */
  const EXPERTISE_AREAS = [
    {
      num: '01',
      icon: 'wifi',
      title: { en: 'Industrial Internet of Things', id: 'Industrial Internet of Things' },
      desc: {
        en: 'Connecting embedded field nodes to cloud dashboards and local web interfaces for continuous remote telemetry.',
        id: 'Menghubungkan node perangkat lapangan ke dashboard cloud maupun antarmuka web lokal untuk telemetri jarak jauh.'
      },
      tools: ['ESP32', 'Wi-Fi', 'Blynk', 'REST API']
    },
    {
      num: '02',
      icon: 'factory',
      title: { en: 'Industrial Automation', id: 'Otomasi Industri' },
      desc: {
        en: 'Designing integrated electro-mechanical and control workflows that automate repetitive processes safely and reliably.',
        id: 'Merancang alur kendali elektro-mekanik terintegrasi untuk mengotomatiskan proses secara aman dan andal.'
      },
      tools: ['Sequential Logic', 'Actuators', 'Safety Interlocks']
    },
    {
      num: '03',
      icon: 'cpu',
      title: { en: 'PLC Programming', id: 'Pemrograman PLC' },
      desc: {
        en: 'Developing ladder logic sequences, timer/counter routines, and discrete I/O control using industrial PLC environments.',
        id: 'Menyusun logika ladder, rutinitas timer/counter, dan kendali I/O diskrit pada lingkungan pemrograman PLC industri.'
      },
      tools: ['CX-One', 'Ladder Logic', 'Industrial I/O']
    },
    {
      num: '04',
      icon: 'monitor-dot',
      title: { en: 'SCADA Systems', id: 'Sistem SCADA' },
      desc: {
        en: 'Building supervisory operator screens, alarm states, and process data visualization for industrial monitoring.',
        id: 'Membangun tampilan supervisi operator, status alarm, dan visualisasi data proses untuk pemantauan industri.'
      },
      tools: ['Haiwell SCADA', 'Haiwell Cloud', 'HMI Visualization']
    },
    {
      num: '05',
      icon: 'circuit-board',
      title: { en: 'Embedded Systems', id: 'Sistem Tertanam (Embedded)' },
      desc: {
        en: 'Writing microcontroller firmware for real-time sensor polling, Fuzzy Sugeno inference, and solid-state power switching.',
        id: 'Menulis firmware mikrokontroler untuk pembacaan sensor real-time, inferensi Fuzzy Sugeno, dan pensaklaran daya.'
      },
      tools: ['ESP32', 'Arduino IDE', 'Fuzzy Sugeno', 'C / C++']
    },
    {
      num: '06',
      icon: 'zap',
      title: { en: 'Electronics & Wiring', id: 'Elektronika & Wiring' },
      desc: {
        en: 'Assembling clean electrical circuits, 48V battery protection interfaces, relay/SSR drivers, and schematic layouts.',
        id: 'Merangkai jalur kelistrikan, antarmuka proteksi baterai 48V, driver relay/SSR, dan skema rangkaian elektronika.'
      },
      tools: ['Proteus', 'PSIM', 'E-TAP', 'SSR / JK-BMS']
    },
    {
      num: '07',
      icon: 'radar',
      title: { en: 'Sensor Integration', id: 'Integrasi Sensor' },
      desc: {
        en: 'Interfacing and calibrating current, temperature, moisture, ultrasonic, thermocouple, and infrared sensors.',
        id: 'Mengintegrasikan dan mengkalibrasi sensor arus, suhu, kelembapan tanah, ultrasonik, termokopel, dan inframerah.'
      },
      tools: ['ACS712', 'ADS1115', 'DS18B20', 'DHT22']
    },
    {
      num: '08',
      icon: 'network',
      title: { en: 'Industrial Communication', id: 'Komunikasi Industri' },
      desc: {
        en: 'Implementing noise-resistant RS485 differential serial buses and structured JSON telemetry payloads.',
        id: 'Mengimplementasikan jalur serial diferensial RS485 yang tahan derau serta pertukaran data terstruktur JSON.'
      },
      tools: ['RS485', 'MAX485', 'JSON', 'REST API']
    },
    {
      num: '09',
      icon: 'layout-dashboard',
      title: { en: 'Web-based Monitoring', id: 'Monitoring Berbasis Web' },
      desc: {
        en: 'Crafting lightweight browser dashboards with HTML, CSS, and JavaScript to inspect live system telemetry.',
        id: 'Membuat dashboard web ringan menggunakan HTML, CSS, dan JavaScript untuk memantau telemetri sistem secara langsung.'
      },
      tools: ['HTML5', 'CSS3', 'JavaScript', 'Live Telemetry']
    },
    {
      num: '10',
      icon: 'box',
      title: { en: '3D Animation with AI', id: 'Animasi 3D dengan AI' },
      desc: {
        en: 'Turning ideas and storylines into 3D animated videos with the help of AI, from scene concepts and motion to voice-over and subtitles.',
        id: 'Mengubah ide dan alur cerita menjadi video animasi 3D dengan bantuan AI, mulai dari konsep adegan dan gerak hingga narasi suara dan subtitle.'
      },
      tools: ['AI Tools', '3D Animation', 'Voice-over', 'Subtitle']
    }
  ];

  /* ------------------------------------------------------------------------
     5. DATA: SELECTED WORK (6 Projects — Bilingual, Factual)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'smart-ev-charger',
      index: '01',
      title: { en: "SMART EV BATTERY CHARGING SYSTEM", id: "SMART EV BATTERY CHARGING SYSTEM" },
      category: { en: "Capstone Design", id: "Capstone Design" },
      statusLabel: { en: "Team Project", id: "Proyek Tim" },
      image: window.FOTO['smart-charger'],
      schematicType: 'charger',
      shortDescription: { en: "A 48V battery charging system (13S22P, 44Ah) based on ESP32 with dual-source monitoring, automatic protection, and a local web dashboard.", id: "Sistem charger baterai 48V (13S22P, 44Ah) berbasis ESP32 dengan pemantauan dual-source, proteksi otomatis, dan dashboard web lokal." },
      tags: ['ESP32', 'JK-BMS BLE', 'SSR', 'ACS712', 'DS18B20', 'LittleFS', 'Web Dashboard', 'MATLAB/Simulink'],
      overview: { en: "A capstone design project: a 48V battery charging system (13S22P, 44Ah) based on ESP32. It monitors from two sources, physical sensors (ACS712, voltage divider with Zener, DS18B20) and internal JK-BMS data over BLE.", id: "Proyek capstone design berupa sistem charger baterai 48V (13S22P, 44Ah) berbasis ESP32. Pemantauannya dual-source, yaitu dari sensor fisik (ACS712, voltage divider + Zener, DS18B20) dan data internal JK-BMS via BLE." },
      objectives: { en: "Charge the battery safely with automatic threshold protection: 52–55.5V voltage, 3.2A maximum current, 45°C maximum temperature, and 100% SOC.", id: "Mengisi baterai dengan aman memakai proteksi otomatis metode threshold: tegangan 52–55,5V, arus maksimal 3,2A, suhu maksimal 45°C, dan SOC 100%." },
      architecture: { en: "The ESP32 controls a Solid State Relay with latching protection, auto-recovery, and fail-safe (8-second BLE timeout), plus no-load detection and a relay-driven 5V DC cooling fan (active above 30°C). A local Wi-Fi access point serves a web dashboard with real-time JSON, charts, CSV datalogging in LittleFS, and two-point calibration.", id: "ESP32 mengontrol Solid State Relay dengan latching protection, auto-recovery, dan fail-safe (BLE timeout 8 detik), dilengkapi deteksi beban nol dan kipas DC 5V berbasis relay (aktif di atas 30°C). Access Point Wi-Fi lokal menyajikan dashboard web dengan JSON real-time, grafik, datalog CSV di LittleFS, dan kalibrasi 2 titik." },
      hardware: ['ESP32', 'JK-BMS', 'ACS712', 'Voltage Divider + 3.3V Zener', 'DS18B20', 'Solid State Relay', 'Relay + 5V DC Fan', 'Fuse', 'MBRF20100 Schottky Diode'],
      software: ['C++ / Arduino', 'NimBLE-Arduino', 'Wi-Fi Access Point', 'LittleFS & Preferences', 'HTML, CSS, JavaScript', 'MATLAB/Simulink (CC-CV & Buck Converter)'],
      contribution: { en: "Developed as a team capstone design project in Automation Engineering Technology (Group 2).", id: "Dikerjakan sebagai proyek capstone design tim Teknologi Rekayasa Otomasi (Kelompok 2)." },
      documentation: { en: "Test results: sensor error of 0.80% for voltage and 2.36% for current (0.07% at 3A).", id: "Hasil pengujian: error sensor tegangan 0,80% dan arus 2,36% (0,07% pada 3A)." },
      photos: [
        { src: window.FOTO['charger-dashboard'], caption: { en: "Charging dashboard", id: "Dashboard pengisian" } },
        { src: window.FOTO['charger-battery'], caption: { en: "Battery monitoring (BMS)", id: "Monitoring baterai (BMS)" } },
        { src: window.FOTO['charger-enclosure'], caption: { en: "Controller box", id: "Rangkaian dalam box kontrol" } },
        { src: window.FOTO['charger-board'], caption: { en: "Charger circuit board", id: "Rangkaian charger" } },
        { src: window.FOTO['charger-splash'], caption: { en: "Dashboard opening screen", id: "Tampilan awal dashboard" } }
      ],
      galleryNotes: { en: [], id: [] },
      github: null
    },
    {
      id: 'smart-watering',
      index: '02',
      title: {
        en: 'AUTOMATIC PLANT WATERING SYSTEM USING FUZZY LOGIC',
        id: 'SISTEM PENYIRAMAN TANAMAN OTOMATIS BERBASIS FUZZY LOGIC'
      },
      category: { en: 'Automation & Control', id: 'Otomasi & Kendali' },
      statusLabel: { en: 'IoT Prototype', id: 'Prototipe IoT' },
      image: window.FOTO['smart-watering'],
      schematicType: 'watering',
      shortDescription: {
        en: 'An IoT-based automatic plant watering system that uses Sugeno Fuzzy Logic to set the watering duration from soil moisture and temperature.',
        id: 'Sistem penyiraman tanaman otomatis berbasis IoT yang menentukan durasi siram dari kelembapan tanah dan suhu dengan Fuzzy Logic Sugeno.'
      },
      tags: ['ESP32', 'Fuzzy Sugeno', 'DHT22', 'Soil Moisture', 'Relay', 'Water Pump', 'IoT Monitoring', 'JSON'],
      overview: {
        en: 'I developed an automatic plant watering system based on IoT and Fuzzy Logic as one of my projects in Automation & Control.',
        id: 'Saya mengembangkan sistem penyiraman tanaman otomatis berbasis IoT dan Fuzzy Logic sebagai salah satu proyek saya di bidang Otomasi & Kendali.'
      },
      objectives: {
        en: 'Determine the watering duration automatically from two inputs, soil moisture and the temperature above the soil surface, for smarter and more efficient watering.',
        id: 'Menentukan durasi penyiraman secara otomatis dari dua masukan, yaitu kelembapan tanah dan suhu di atas permukaan tanah, agar penyiraman lebih cerdas dan efisien.'
      },
      architecture: {
        en: 'Sensor readings are processed on the ESP32 with Sugeno Fuzzy Logic. A relay switches the water pump, and a diode protects against back EMF from the pump motor. The ESP32 sends sensor readings and system conditions as JSON to a website for real-time monitoring.',
        id: 'Data sensor diolah ESP32 dengan Fuzzy Logic Sugeno. Relay menjadi saklar elektronik pompa air, dan dioda melindungi dari back EMF motor pompa. ESP32 mengirim data sensor dan kondisi sistem berformat JSON ke website untuk pemantauan real-time.'
      },
      hardware: ['ESP32', 'Soil Moisture Sensor', 'DHT22', 'Relay', 'Protection Diode', 'Water Pump', 'OLED Display'],
      software: ['Sugeno Fuzzy Logic', 'Web-based IoT Monitoring', 'JSON Data Communication'],
      contribution: {
        en: 'This project gave me hands-on experience integrating sensors, microcontrollers, electronic circuits, control systems, Fuzzy Logic, and IoT into one automated watering solution.',
        id: 'Proyek ini memberi saya pengalaman langsung mengintegrasikan sensor, mikrokontroler, rangkaian elektronik, sistem kendali, Fuzzy Logic, dan IoT menjadi satu solusi penyiraman otomatis.'
      },
      documentation: {
        en: 'Photos of the prototype, wiring, on-device display, and web monitoring are shown in the gallery.',
        id: 'Foto prototipe, wiring, layar perangkat, dan monitoring web ditampilkan di galeri.'
      },
      photos: [
        { src: window.FOTO['watering-demo'], caption: { en: 'Presentation and web monitoring', id: 'Presentasi dan monitoring web' } },
        { src: window.FOTO['watering-prototype'], caption: { en: 'Prototype from above', id: 'Prototipe tampak atas' } },
        { src: window.FOTO['watering-wiring'], caption: { en: 'Relay and wiring', id: 'Relay dan wiring' } },
        { src: window.FOTO['watering-oled'], caption: { en: 'Watering info on the OLED display', id: 'Info siram di layar OLED' } }
      ],
      galleryNotes: { en: [], id: [] },
      github: null
    },
    {
      id: 'rs485-communication',
      index: '03',
      title: { en: "INDUSTRIAL COMMUNICATION USING RS485", id: "INDUSTRIAL COMMUNICATION USING RS485" },
      category: { en: "Industrial Communication & IoT", id: "Komunikasi Industri & IoT" },
      statusLabel: { en: "Team Project", id: "Proyek Tim" },
      image: window.FOTO['rs485-project'],
      schematicType: 'rs485',
      shortDescription: { en: "A team project for industrial monitoring and automation using ESP32 and RS485 communication, with a real-time web dashboard.", id: "Proyek tim untuk monitoring dan otomasi industri menggunakan ESP32 dan komunikasi RS485, lengkap dengan dashboard web real-time." },
      tags: ['ESP32', 'RS485', 'MAX485', 'FSM', 'Web Dashboard', 'REST API', 'JSON'],
      overview: { en: "I worked on a team project to develop an industrial monitoring and automation system using ESP32 and RS485 communication. The system collects real-time sensor data and displays it through an interactive web dashboard.", id: "Saya mengerjakan proyek tim untuk mengembangkan sistem monitoring dan otomasi industri menggunakan ESP32 dan komunikasi RS485. Sistem mengumpulkan data sensor secara real-time dan menampilkannya di dashboard web interaktif." },
      objectives: { en: "Collect and process data from ultrasonic, thermocouple, and IR sensors in real time, with reliable communication between devices.", id: "Mengumpulkan dan mengolah data sensor ultrasonik, termokopel, dan IR secara real-time dengan komunikasi antarperangkat yang andal." },
      architecture: { en: "RS485 master-slave communication with DE/RE pin control. A non-blocking Finite State Machine polls the sensors, and a web server on the ESP32 serves the dashboard through REST API and JSON endpoints without page reloads. Emergency Stop, activity logging, runtime history, and historical data charts support monitoring.", id: "Komunikasi master-slave RS485 dengan kontrol pin DE/RE. Finite State Machine non-blocking melakukan polling sensor, dan web server pada ESP32 menyajikan dashboard lewat endpoint REST API dan JSON tanpa memuat ulang halaman. Emergency Stop, log aktivitas, riwayat runtime, dan visualisasi data historis mendukung pemantauan." },
      hardware: ['ESP32', 'MAX485', 'Ultrasonic Sensor', 'Thermocouple', 'IR Sensor', 'Relay', 'Indicator Lamps', 'Conveyor'],
      software: ['C/C++', 'Arduino Framework', 'HTML, CSS, JavaScript', 'Wi-Fi, HTTP, REST API, JSON'],
      contribution: { en: "This project strengthened my practical experience in embedded systems, industrial communication, IoT, web-based monitoring, and automation engineering.", id: "Proyek ini memperkuat pengalaman praktis saya di bidang sistem tertanam, komunikasi industri, IoT, monitoring berbasis web, dan teknik otomasi." },
      documentation: { en: "Photos of the finished miniature and the development process are shown in the gallery.", id: "Foto miniatur jadi dan proses pengerjaannya ditampilkan di galeri." },
      photos: [
        { src: window.FOTO['rs485-board'], caption: { en: "Miniature RS485 data communication system", id: "Miniatur sistem komunikasi data RS485" } },
        { src: window.FOTO['rs485-development'], caption: { en: "Wiring and programming process", id: "Proses wiring dan pemrograman" } }
      ],
      galleryNotes: { en: [], id: [] },
      github: null
    },
    {
      id: 'video-project',
      index: '04',
      // GANTI: judul dan ringkasan di bawah ini masih sementara
      title: { en: 'VIDEO PROJECT', id: 'PROYEK VIDEO' },
      category: { en: 'Video', id: 'Video' },
      statusLabel: { en: 'On YouTube', id: 'Di YouTube' },
      image: 'https://i.ytimg.com/vi/51ttYO5h8iw/hqdefault.jpg',
      schematicType: 'video',
      shortDescription: { en: 'Watch this project on YouTube.', id: 'Tonton proyek ini di YouTube.' },
      tags: ['Video', 'YouTube'],
      overview: { en: 'This project is presented as a video on YouTube.', id: 'Proyek ini ditampilkan dalam bentuk video di YouTube.' },
      objectives: { en: 'A summary will be added.', id: 'Ringkasan akan ditambahkan.' },
      architecture: { en: 'See the video for how it works.', id: 'Lihat video untuk cara kerjanya.' },
      hardware: ['-'],
      software: ['-'],
      contribution: { en: 'Details will be added.', id: 'Rincian akan ditambahkan.' },
      documentation: { en: 'The video is the project documentation.', id: 'Video ini menjadi dokumentasi proyek.' },
      galleryNotes: { en: ['Video: https://youtu.be/51ttYO5h8iw'], id: ['Video: https://youtu.be/51ttYO5h8iw'] },
      github: null,
      video: 'https://youtu.be/51ttYO5h8iw'
    },
    {
      id: 'vending-machine',
      index: '05',
      title: {
        en: 'VENDING MACHINE',
        id: 'VENDING MACHINE'
      },
      category: {
        en: 'Automation & Mechatronics',
        id: 'Otomasi & Mekatronika'
      },
      statusLabel: { en: 'Student Project', id: 'Proyek Kuliah' },
      image: 'assets/images/projects/vending-machine.jpg',
      schematicType: 'vending',
      shortDescription: {
        en: 'First-semester Arduino vending machine with web access, RFID, sensors and 360° servos.',
        id: 'Vending machine berbasis Arduino dari proyek semester 1, dengan akses web, RFID, sensor, dan servo 360°.'
      },
      tags: ['Automation', 'Mechatronics', 'Arduino', 'RFID', 'Web'],
      overview: {
        en: 'My first project, built in semester 1: an Arduino-based vending machine operated via the web.',
        id: 'Proyek pertama saya di semester 1: vending machine berbasis Arduino yang dijalankan via web.'
      },
      objectives: {
        en: 'Build an automatic vending machine that works through a web interface.',
        id: 'Membuat vending machine otomatis yang bekerja lewat antarmuka web.'
      },
      architecture: {
        en: 'Arduino controller with RFID, ultrasonic and infrared sensors, and 360° servo actuators.',
        id: 'Pengendali Arduino dengan RFID, sensor ultrasonik dan infrared, serta aktuator servo 360°.'
      },
      hardware: ['Arduino', 'Servo 360°', 'Ultrasonic sensor', 'Infrared sensor', 'RFID'],
      software: ['Arduino IDE', 'VS Code'],
      contribution: {
        en: 'Worked on both the hardware and the software.',
        id: 'Mengerjakan bagian hardware dan software.'
      },
      documentation: {
        en: 'Photos are not available yet.',
        id: 'Foto belum tersedia.'
      },
      galleryNotes: {
        en: ['—'],
        id: ['Letakkan thumbnail di assets/images/projects/vending-machine.jpg']
      },
      github: null
    },
    {
      id: 'automatic-trolley',
      index: '06',
      title: {
        en: 'AUTOMATIC TROLLEY',
        id: 'AUTOMATIC TROLLEY'
      },
      category: {
        en: 'Autonomous / Automated System',
        id: 'Sistem Otomatis / Kendali Gerak'
      },
      statusLabel: { en: 'Student Project', id: 'Proyek Kuliah' },
      image: 'assets/images/projects/automatic-trolley.jpg',
      schematicType: 'trolley',
      shortDescription: {
        en: 'Follower trolley for malls, built with Arduino, ultrasonic and infrared sensors.',
        id: 'Troli follower untuk di mall, menggunakan Arduino, sensor ultrasonik, dan infrared.'
      },
      tags: ['Automation', 'Drive Control', 'Arduino', 'Ultrasonic', 'Infrared'],
      overview: {
        en: 'An automatic trolley that follows its user, designed for shopping in malls.',
        id: 'Troli otomatis yang mengikuti penggunanya, dirancang untuk belanja di mall.'
      },
      objectives: {
        en: 'Build a trolley that follows shoppers in a mall.',
        id: 'Membuat troli yang mengikuti pengunjung di mall.'
      },
      architecture: {
        en: 'Arduino controller, ultrasonic and infrared sensors, powered by a 12 V motorcycle battery.',
        id: 'Pengendali Arduino, sensor ultrasonik dan infrared, catu daya aki motor 12 V.'
      },
      hardware: ['Arduino', 'Ultrasonic sensor', 'Infrared sensor', '12 V motorcycle battery'],
      software: ['Arduino IDE'],
      contribution: {
        en: 'Worked on the software, design and control logic.',
        id: 'Mengerjakan bagian software, desain, dan logika.'
      },
      documentation: {
        en: 'Photos are not available yet.',
        id: 'Foto belum tersedia.'
      },
      galleryNotes: {
        en: ['—'],
        id: ['Letakkan thumbnail di assets/images/projects/automatic-trolley.jpg']
      },
      github: null
    }
  ];

  /* ------------------------------------------------------------------------
     6. DATA: TIMELINE (Education, Organization, Experience — Bilingual)
     ------------------------------------------------------------------------ */
  const TIMELINE_ITEMS = [
    {
      type: { en: 'EDUCATION', id: 'PENDIDIKAN' },
      period: { en: '2024 – 2028 · Semester 5', id: '2024 – 2028 · Semester 5' },
      title: { en: 'Politeknik Negeri Madiun', id: 'Politeknik Negeri Madiun' },
      role: { en: 'Major: Teknologi Rekayasa Otomasi', id: 'Program Studi: Teknologi Rekayasa Otomasi' },
      desc: {
        en: 'Vocational automation engineering curriculum covering Industrial Automation, PLC Programming, SCADA Systems, Embedded Systems, Electronics & Wiring, Sensor Integration, and Web-based Monitoring.',
        id: 'Kurikulum rekayasa otomasi terapan yang mencakup Otomasi Industri, Pemrograman PLC, Sistem SCADA, Embedded Systems, Elektronika & Wiring, Integrasi Sensor, dan Monitoring Berbasis Web.'
      },
      editable: false
    },
    {
      type: { en: 'ORGANIZATION', id: 'ORGANISASI' },
      period: { en: '2024 – 2026', id: '2024 – 2026' },
      title: {
        en: 'Himpunan Mahasiswa Teknologi Rekayasa Otomasi (Hima Tekto)',
        id: 'Himpunan Mahasiswa Teknologi Rekayasa Otomasi (Hima Tekto)'
      },
      role: {
        en: 'Division: Sosial Masyarakat dan Agama (Sosma)',
        id: 'Divisi: Sosial Masyarakat dan Agama (Sosma)'
      },
      desc: {
        en: 'Contributing to community outreach, social engagement, and religious programs within the Automation Engineering Technology student association.',
        id: 'Berkontribusi dalam program pengabdian masyarakat, kegiatan sosial, dan keagamaan di lingkungan himpunan mahasiswa Teknologi Rekayasa Otomasi.'
      },
      editable: false
    },
    {
      type: { en: 'EXPERIENCE / LEADERSHIP', id: 'PENGALAMAN / KEPEMIMPINAN' },
      period: { en: '27 March 2026', id: '27 Maret 2026' },
      title: { en: 'Buka Bersama Hima Tekto', id: 'Buka Bersama Hima Tekto' },
      role: {
        en: 'Koordinator Program Kerja (Program Coordinator)',
        id: 'Koordinator Program Kerja'
      },
      desc: {
        en: 'Coordinated event execution, cross-division scheduling, and operational logistics for the Hima Tekto annual program.',
        id: 'Mengkoordinasikan pelaksanaan acara, penjadwalan lintas divisi, serta logistik operasional program kerja tahunan Hima Tekto.'
      },
      editable: false
    }
  ];

  /* ------------------------------------------------------------------------
     7. APPLICATION STATE
     ------------------------------------------------------------------------ */
  let currentLang = 'en';
  let currentProjectIndex = 0;
  let lastFocusedTrigger = null;
  let toastTimer = null;

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 4200);
  }

  /* ------------------------------------------------------------------------
     8. IMAGE FALLBACK HELPERS (Zero broken images)
     ------------------------------------------------------------------------ */
  function attachImageFallback(imgElement, containerElement) {
    if (!imgElement || !containerElement) return;
    const markMissing = () => containerElement.classList.add('has-fallback');
    const markLoaded = () => {
      if (imgElement.naturalWidth > 0) {
        containerElement.classList.remove('has-fallback');
      } else {
        markMissing();
      }
    };
    imgElement.addEventListener('error', markMissing);
    imgElement.addEventListener('load', markLoaded);
    if (imgElement.complete) {
      if (imgElement.naturalWidth === 0) markMissing();
      else markLoaded();
    }
  }

  function getSchematicSVG(type) {
    const schematics = {
      video: `<svg class="schematic__svg" viewBox="0 0 360 120" fill="none" aria-hidden="true"><rect x="120" y="22" width="120" height="76" rx="12" stroke="currentColor" stroke-width="1.5"/><path d="M168 44L198 60L168 76Z" stroke="currentColor" stroke-width="1.5"/></svg>`,
      charger: `
        <svg class="schematic__svg" viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="20" y="34" width="64" height="52" stroke="currentColor" stroke-width="1.5"/>
          <text x="32" y="64" fill="currentColor" font-family="monospace" font-size="11">48V EV</text>
          <path d="M84 60H140" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
          <rect x="140" y="28" width="80" height="64" stroke="currentColor" stroke-width="1.5"/>
          <text x="155" y="56" fill="currentColor" font-family="monospace" font-size="11">ESP32</text>
          <text x="149" y="72" fill="currentColor" font-family="monospace" font-size="9">JK-BMS/SSR</text>
          <path d="M220 60H276" stroke="currentColor" stroke-width="1.5"/>
          <rect x="276" y="34" width="64" height="52" stroke="currentColor" stroke-width="1.5"/>
          <text x="288" y="64" fill="currentColor" font-family="monospace" font-size="11">WEB UI</text>
        </svg>`,
      watering: `
        <svg class="schematic__svg" viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M25 90 Q 90 90 135 55 T 235 30 H 335" stroke="currentColor" stroke-width="1.5"/>
          <line x1="25" y1="95" x2="335" y2="95" stroke="currentColor" stroke-width="1" stroke-opacity="0.4"/>
          <circle cx="135" cy="55" r="4" fill="currentColor"/>
          <circle cx="235" cy="30" r="4" fill="currentColor"/>
          <text x="28" y="28" fill="currentColor" font-family="monospace" font-size="10">FUZZY SUGENO INFERENCE</text>
          <text x="230" y="78" fill="currentColor" font-family="monospace" font-size="9">DHT22 + SOIL -&gt; PUMP</text>
        </svg>`,
      rs485: `
        <svg class="schematic__svg" viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <line x1="30" y1="45" x2="330" y2="45" stroke="currentColor" stroke-width="1.75"/>
          <line x1="30" y1="55" x2="330" y2="55" stroke="currentColor" stroke-width="1.75" stroke-dasharray="5 3"/>
          <rect x="45" y="72" width="60" height="28" stroke="currentColor" stroke-width="1.2"/>
          <rect x="150" y="72" width="60" height="28" stroke="currentColor" stroke-width="1.2"/>
          <rect x="255" y="72" width="60" height="28" stroke="currentColor" stroke-width="1.2"/>
          <line x1="75" y1="55" x2="75" y2="72" stroke="currentColor" stroke-width="1.2"/>
          <line x1="180" y1="55" x2="180" y2="72" stroke="currentColor" stroke-width="1.2"/>
          <line x1="285" y1="55" x2="285" y2="72" stroke="currentColor" stroke-width="1.2"/>
          <text x="53" y="90" fill="currentColor" font-family="monospace" font-size="9">MAX485</text>
          <text x="158" y="90" fill="currentColor" font-family="monospace" font-size="9">NODE 02</text>
          <text x="261" y="90" fill="currentColor" font-family="monospace" font-size="9">REST/JSON</text>
          <text x="30" y="30" fill="currentColor" font-family="monospace" font-size="10">RS485 DIFFERENTIAL BUS (A/B)</text>
        </svg>`,
      bionics: `
        <svg class="schematic__svg" viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="180" cy="86" r="10" stroke="currentColor" stroke-width="1.5"/>
          <path d="M172 80 L145 44 L136 22" stroke="currentColor" stroke-width="1.5"/>
          <path d="M176 76 L167 34 L165 14" stroke="currentColor" stroke-width="1.5"/>
          <path d="M182 76 L186 32 L188 12" stroke="currentColor" stroke-width="1.5"/>
          <path d="M188 78 L207 39 L214 20" stroke="currentColor" stroke-width="1.5"/>
          <path d="M190 88 L224 72 L238 58" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="145" cy="44" r="3" fill="currentColor"/>
          <circle cx="167" cy="34" r="3" fill="currentColor"/>
          <circle cx="186" cy="32" r="3" fill="currentColor"/>
          <circle cx="207" cy="39" r="3" fill="currentColor"/>
          <text x="22" y="106" fill="currentColor" font-family="monospace" font-size="9">LANDMARK KINEMATICS // BIONICS</text>
        </svg>`,
      vending: `
        <svg class="schematic__svg" viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="135" y="16" width="90" height="88" stroke="currentColor" stroke-width="1.5"/>
          <rect x="147" y="26" width="44" height="44" stroke="currentColor" stroke-width="1"/>
          <rect x="198" y="26" width="16" height="24" stroke="currentColor" stroke-width="1"/>
          <rect x="147" y="78" width="66" height="16" stroke="currentColor" stroke-width="1"/>
          <text x="22" y="104" fill="currentColor" font-family="monospace" font-size="9">ARDUINO // RFID // SERVO</text>
        </svg>`,
      trolley: `
        <svg class="schematic__svg" viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M35 84 H290" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
          <rect x="115" y="34" width="110" height="40" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="138" cy="84" r="11" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="202" cy="84" r="11" stroke="currentColor" stroke-width="1.5"/>
          <path d="M225 54 H275 L267 48 M275 54 L267 60" stroke="currentColor" stroke-width="1.5"/>
          <text x="22" y="108" fill="currentColor" font-family="monospace" font-size="9">FOLLOWER TROLLEY // ARDUINO</text>
        </svg>`
    };
    return schematics[type] || schematics.charger;
  }

  /* ------------------------------------------------------------------------
     9. RENDER DYNAMIC SECTIONS ("I DO", "MY BEST TEAM", "WHAT I DO", WORK, TIMELINE)
     ------------------------------------------------------------------------ */
  function clearSelectedLogos(exceptEl) {
    document.querySelectorAll('.tool-card.is-selected, .ai-card.is-selected').forEach((el) => {
      if (el !== exceptEl) el.classList.remove('is-selected');
    });
  }

  function renderTools(isInitial) {
    const grid = document.getElementById('toolsGrid');
    if (!grid) return;

    grid.innerHTML = TOOL_CATEGORIES.map((group) => {
      const groupTitle = group.title[currentLang];
      return `
        <div class="tool-group ${isInitial ? 'reveal-up' : ''}">
          <div class="tool-group__header">
            <h3 class="tool-group__title">${groupTitle}</h3>
            <span class="tool-group__count">0${group.items.length}</span>
          </div>
          <div class="tool-group__grid">
            ${group.items
              .map(
                (item) => `
                <button
                  type="button"
                  class="tool-card"
                  aria-label="${item.name} — ${groupTitle}"
                  data-cursor="interactive"
                >
                  <span class="tool-tooltip" role="tooltip">
                    <strong>${item.name}</strong>
                    <span class="tool-tooltip__cat">${groupTitle}</span>
                  </span>
                  <div class="tool-card__icon-box">
                    <img
                      src="${item.src}"
                      alt="${item.name}"
                      class="tool-card__img"
                      loading="lazy"
                      decoding="async"
                    >
                    <span class="tool-card__monogram" aria-hidden="true">${item.initials}</span>
                  </div>
                </button>`
              )
              .join('')}
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.tool-card').forEach((card) => {
      const img = card.querySelector('.tool-card__img');
      attachImageFallback(img, card);
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasSelected = card.classList.contains('is-selected');
        clearSelectedLogos(card);
        card.classList.toggle('is-selected', !wasSelected);
      });
    });
  }

  function renderAiTeam() {
    const grid = document.getElementById('aiTeamGrid');
    if (!grid) return;

    const aiCategoryLabel = currentLang === 'id' ? 'Asisten & Alat AI' : 'AI Workflow Partner';

    grid.innerHTML = AI_TOOLS.map(
      (tool) => `
      <button
        type="button"
        class="ai-card"
        aria-label="${tool.name}"
        data-cursor="interactive"
      >
        <span class="tool-tooltip" role="tooltip">
          <strong>${tool.name}</strong>
          <span class="tool-tooltip__cat">${aiCategoryLabel}</span>
        </span>
        <img
          src="${tool.src}"
          alt="${tool.name}"
          class="ai-card__img"
          loading="lazy"
          decoding="async"
        >
        <span class="ai-card__monogram" aria-hidden="true">${tool.initials}</span>
      </button>`
    ).join('');

    grid.querySelectorAll('.ai-card').forEach((card) => {
      const img = card.querySelector('.ai-card__img');
      attachImageFallback(img, card);
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasSelected = card.classList.contains('is-selected');
        clearSelectedLogos(card);
        card.classList.toggle('is-selected', !wasSelected);
      });
    });
  }

  function renderExpertise(isInitial) {
    const grid = document.getElementById('expertiseGrid');
    if (!grid) return;

    grid.innerHTML = EXPERTISE_AREAS.map(
      (area) => `
      <article class="expertise-card ${isInitial ? 'reveal-up' : ''}">
        <div class="expertise-card__top">
          <span class="expertise-card__num">${area.num}</span>
          <i data-lucide="${area.icon}" class="expertise-card__icon" aria-hidden="true"></i>
        </div>
        <h3 class="expertise-card__title">${area.title[currentLang]}</h3>
        <p class="expertise-card__desc">${area.desc[currentLang]}</p>
        <ul class="expertise-card__tools">
          ${area.tools.map((tool) => `<li>${tool}</li>`).join('')}
        </ul>
      </article>`
    ).join('');
  }

  function renderProjects(isInitial) {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    grid.innerHTML = PROJECTS.map((project) => {
      const repoBadge = project.video
        ? `<a href="${project.video}" target="_blank" rel="noopener noreferrer" class="project-repo-link" data-cursor="interactive">
             <span>${currentLang === 'id' ? 'Tonton Video' : 'Watch Video'}</span>
             <i data-lucide="arrow-up-right" style="width:14px;height:14px;"></i>
           </a>`
        : project.github
        ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-repo-link" data-cursor="interactive" aria-label="GitHub repository for ${project.title[currentLang]}">
             <span>GitHub</span>
             <i data-lucide="arrow-up-right" style="width:14px;height:14px;"></i>
           </a>`
        : `<span class="project-repo-link" style="opacity:0.6;">${t('localSpec')}</span>`;

      return `
        <article class="project-card ${isInitial ? 'reveal-up' : ''}" data-project-id="${project.id}">
          <div class="project-card__media" data-cursor="interactive" data-cursor-text="VIEW">
            <img
              src="${project.image}"
              alt="${project.title[currentLang]}"
              class="project-card__img"
              loading="lazy"
              decoding="async"
            >
            <div class="project-card__schematic" aria-hidden="true">
              <div class="schematic__head">
                <span>SCHEMATIC // ${project.index}</span>
                <span>IMAGE PLACEHOLDER</span>
              </div>
              ${getSchematicSVG(project.schematicType)}
              <div class="schematic__foot">
                <span>Add photo:</span>
                <code>${project.image}</code>
              </div>
            </div>
            <span class="project-card__badge">PRJ.${project.index}</span>
          </div>

          <div class="project-card__body">
            <div class="project-card__meta">
              <span>${project.category[currentLang]}</span>
              <span>${project.statusLabel[currentLang]}</span>
            </div>
            <h3 class="project-card__title">${project.title[currentLang]}</h3>
            <p class="project-card__desc">${project.shortDescription[currentLang]}</p>
            <ul class="project-card__tags">
              ${project.tags.slice(0, 6).map((tag) => `<li>${tag}</li>`).join('')}
              ${project.tags.length > 6 ? `<li>+${project.tags.length - 6}</li>` : ''}
            </ul>
            <div class="project-card__actions">
              <button
                type="button"
                class="project-detail-btn"
                data-open-project="${project.id}"
                data-cursor="interactive"
                data-cursor-text="VIEW"
              >
                <span>${t('viewDetails')}</span>
                <i data-lucide="arrow-up-right"></i>
              </button>
              ${repoBadge}
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      const media = card.querySelector('.project-card__media');
      const img = card.querySelector('.project-card__img');
      attachImageFallback(img, media);

      media.addEventListener('click', () => {
        const id = card.getAttribute('data-project-id');
        openProjectModal(id, card.querySelector('.project-detail-btn'));
      });
    });

    grid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectModal(btn.getAttribute('data-open-project'), btn);
      });
    });
  }

  function renderTimeline(isInitial) {
    const list = document.getElementById('timelineList');
    if (!list) return;

    list.innerHTML = TIMELINE_ITEMS.map(
      (item) => `
      <article class="timeline-item ${item.editable ? 'timeline-item--editable' : ''} ${isInitial ? 'reveal-up' : ''}">
        <div class="timeline-item__meta">
          <span class="timeline-item__type">${item.type[currentLang]}</span>
          <span class="timeline-item__period">${item.period[currentLang]}</span>
        </div>
        <div class="timeline-item__content">
          <h3 class="timeline-item__title">${item.title[currentLang]}</h3>
          <p class="timeline-item__role">${item.role[currentLang]}</p>
          <p class="timeline-item__desc">${item.desc[currentLang]}</p>
        </div>
      </article>`
    ).join('');
  }

  /* ------------------------------------------------------------------------
     10. BILINGUAL SWITCHING ENGINE
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, isInitial = false) {
    currentLang = lang === 'id' ? 'id' : 'en';
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[currentLang][key] !== undefined) {
        el.textContent = I18N[currentLang][key];
      }
    });

    const contactTitle = document.getElementById('contactTitle');
    if (contactTitle) {
      contactTitle.innerHTML = t('contactTitleHtml');
    }

    const langBtn = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');
    if (langBtn) {
      langBtn.setAttribute('aria-pressed', String(currentLang === 'id'));
    }
    if (langLabel) {
      langLabel.textContent = currentLang === 'en' ? 'EN / ID' : 'ID / EN';
    }

    renderTools(isInitial);
    renderAiTeam();
    renderExpertise(isInitial);
    renderProjects(isInitial);
    renderTimeline(isInitial);

    const modal = document.getElementById('projectModal');
    if (modal && modal.classList.contains('is-open')) {
      populateModal(PROJECTS[currentProjectIndex]);
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }

    try {
      localStorage.setItem('abe-portfolio-lang', currentLang);
    } catch {
      // Ignore storage restriction
    }
  }

  function initLanguage() {
    let saved = 'en';
    try {
      const stored = localStorage.getItem('abe-portfolio-lang');
      if (stored === 'en' || stored === 'id') saved = stored;
    } catch {
      // Ignore storage restriction
    }

    applyLanguage(saved, true);

    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextLang = currentLang === 'en' ? 'id' : 'en';
        applyLanguage(nextLang, false);
        showToast(t('toastLang'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. SOUND ENGINE (Default OFF, Activates only on user interaction)
     ------------------------------------------------------------------------ */
  const soundState = {
    enabled: false,
    ctx: null,
    hoverAudioAvailable: false,
    clickAudioAvailable: false,
    hoverAudio: null,
    clickAudio: null,
    checkedFiles: false
  };

  function ensureAudioContext() {
    if (!soundState.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) soundState.ctx = new AudioCtx();
    }
    if (soundState.ctx && soundState.ctx.state === 'suspended') {
      soundState.ctx.resume().catch(() => {});
    }
  }

  async function probeOptionalAudioFiles() {
    if (soundState.checkedFiles) return;
    soundState.checkedFiles = true;

    if (window.location.protocol.startsWith('http')) {
      try {
        const [hoverRes, clickRes] = await Promise.all([
          fetch('assets/sounds/hover.mp3', { method: 'HEAD' }),
          fetch('assets/sounds/click.mp3', { method: 'HEAD' })
        ]);
        if (hoverRes.ok) {
          soundState.hoverAudio = new Audio('assets/sounds/hover.mp3');
          soundState.hoverAudio.volume = 0.18;
          soundState.hoverAudioAvailable = true;
        }
        if (clickRes.ok) {
          soundState.clickAudio = new Audio('assets/sounds/click.mp3');
          soundState.clickAudio.volume = 0.22;
          soundState.clickAudioAvailable = true;
        }
      } catch {
        // Fall back silently to Web Audio API
      }
    }
  }

  function playSynthTone(type) {
    if (!soundState.enabled) return;
    ensureAudioContext();
    const ctx = soundState.ctx;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.025);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.018, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.04);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.03, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    }
  }

  function playUiSound(type) {
    if (!soundState.enabled) return;
    if (type === 'hover' && soundState.hoverAudioAvailable && soundState.hoverAudio) {
      soundState.hoverAudio.currentTime = 0;
      soundState.hoverAudio.play().catch(() => playSynthTone('hover'));
      return;
    }
    if (type === 'click' && soundState.clickAudioAvailable && soundState.clickAudio) {
      soundState.clickAudio.currentTime = 0;
      soundState.clickAudio.play().catch(() => playSynthTone('click'));
      return;
    }
    playSynthTone(type);
  }

  function initSound() {
    const toggleBtn = document.getElementById('soundToggle');
    const labelEl = document.getElementById('soundLabel');
    if (!toggleBtn) return;

    const updateSoundUI = () => {
      toggleBtn.setAttribute('aria-pressed', String(soundState.enabled));
      if (labelEl) {
        labelEl.textContent = soundState.enabled ? 'SND: ON' : 'SND: OFF';
      }
      const iconWrap = document.getElementById('soundIconWrap');
      if (iconWrap) {
        iconWrap.innerHTML = `<i data-lucide="${soundState.enabled ? 'volume-2' : 'volume-x'}" class="control-btn__icon"></i>`;
        if (window.lucide) window.lucide.createIcons();
      }
    };

    toggleBtn.addEventListener('click', () => {
      soundState.enabled = !soundState.enabled;
      if (soundState.enabled) {
        ensureAudioContext();
        probeOptionalAudioFiles();
        playSynthTone('click');
        showToast(t('toastSoundOn'));
      } else {
        showToast(t('toastSoundOff'));
      }
      updateSoundUI();
    });

    let lastHovered = null;
    document.addEventListener('pointerenter', (e) => {
      if (!soundState.enabled || !(e.target instanceof Element)) return;
      const target = e.target.closest('a, button, .project-card');
      if (target && target !== lastHovered) {
        lastHovered = target;
        playUiSound('hover');
      }
    }, true);

    document.addEventListener('click', (e) => {
      if (!soundState.enabled || !(e.target instanceof Element)) return;
      const target = e.target.closest('a, button');
      if (target && target !== toggleBtn) {
        playUiSound('click');
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. THEME TOGGLE (Dark / Light Mode)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');
    const labelEl = document.getElementById('themeLabel');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      root.setAttribute('data-theme', theme);
      const isLight = theme === 'light';
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(isLight));
        const iconWrap = document.getElementById('themeIconWrap');
        if (iconWrap) {
          iconWrap.innerHTML = `<i data-lucide="${isLight ? 'moon' : 'sun'}" class="control-btn__icon"></i>`;
          if (window.lucide) window.lucide.createIcons();
        }
      }
      if (labelEl) labelEl.textContent = isLight ? 'DARK' : 'LIGHT';
      if (metaTheme) metaTheme.setAttribute('content', isLight ? '#F7F9FC' : '#07090F');
      try {
        localStorage.setItem('abe-portfolio-theme', theme);
      } catch {
        // Ignore storage restriction
      }
    };

    let savedTheme = 'dark';
    try {
      const stored = localStorage.getItem('abe-portfolio-theme');
      if (stored === 'light' || stored === 'dark') savedTheme = stored;
    } catch {
      // Ignore storage restriction
    }

    applyTheme(savedTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ------------------------------------------------------------------------
     13. CUSTOM DESKTOP CURSOR
     ------------------------------------------------------------------------ */
  function initCursor() {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const cursor = document.getElementById('customCursor');
    const cursorLabel = document.getElementById('cursorLabel');
    if (!cursor) return;

    document.body.classList.add('has-custom-cursor');

    const dot = cursor.querySelector('.cursor__dot');
    const ring = cursor.querySelector('.cursor__ring');

    let setDotX, setDotY, setRingX, setRingY;
    if (window.gsap) {
      setDotX = window.gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
      setDotY = window.gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
      setRingX = window.gsap.quickTo(ring, 'x', { duration: 0.24, ease: 'power3.out' });
      setRingY = window.gsap.quickTo(ring, 'y', { duration: 0.24, ease: 'power3.out' });
    } else {
      setDotX = (x) => { dot.style.transform = `translate3d(${x}px, ${dot._y || 0}px, 0)`; dot._x = x; };
      setDotY = (y) => { dot.style.transform = `translate3d(${dot._x || 0}px, ${y}px, 0)`; dot._y = y; };
      setRingX = (x) => { ring.style.transform = `translate3d(${x}px, ${ring._y || 0}px, 0)`; ring._x = x; };
      setRingY = (y) => { ring.style.transform = `translate3d(${ring._x || 0}px, ${y}px, 0)`; ring._y = y; };
    }

    window.addEventListener('pointermove', (e) => {
      cursor.classList.add('is-visible');
      setDotX(e.clientX);
      setDotY(e.clientY);
      setRingX(e.clientX);
      setRingY(e.clientY);

      const interactive = e.target.closest('[data-cursor="interactive"], a, button');
      if (interactive) {
        cursor.classList.add('is-active');
        const text = interactive.getAttribute('data-cursor-text');
        if (text && cursorLabel) {
          cursorLabel.textContent = text;
          cursor.classList.add('has-label');
        } else {
          cursor.classList.remove('has-label');
        }
      } else {
        cursor.classList.remove('is-active', 'has-label');
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible', 'is-active', 'has-label');
    });

    document.addEventListener('click', () => {
      cursor.classList.remove('is-active', 'has-label');
    });
  }

  /* ------------------------------------------------------------------------
     14. NAVIGATION, SCROLLSPY & TOOL POPOVER DISMISSAL
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    const navLinks = document.querySelectorAll('.nav__link');
    const sections = document.querySelectorAll('main > section[id]');

    const setDrawerState = (open) => {
      if (!menuToggle || !drawer) return;
      menuToggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    };

    if (menuToggle && drawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setDrawerState(!isOpen);
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerState(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawerState(false);
        }
      });
    }

    // Dismiss selected tool/AI tooltip on outside click
    document.addEventListener('click', () => clearSelectedLogos(null));

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('data-section') === id);
              });
            }
          });
        },
        { rootMargin: '-38% 0px -50% 0px', threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     15. PROJECT DETAIL MODAL (Bilingual)
     ------------------------------------------------------------------------ */
  function populateModal(project) {
    const mediaEl = document.getElementById('modalMedia');
    const tagsEl = document.getElementById('modalTags');
    const hwEl = document.getElementById('modalHardware');
    const swEl = document.getElementById('modalSoftware');
    const galleryEl = document.getElementById('modalGallery');
    const repoEl = document.getElementById('modalRepoWrap');

    document.getElementById('modalIndex').textContent = `PROJECT ${project.index}`;
    document.getElementById('modalCategory').textContent = project.category[currentLang];
    document.getElementById('modalYear').textContent = project.statusLabel[currentLang];
    document.getElementById('modalTitle').textContent = project.title[currentLang];
    document.getElementById('modalOverview').textContent = project.overview[currentLang];
    document.getElementById('modalObjectives').textContent = project.objectives[currentLang];
    document.getElementById('modalArchitecture').textContent = project.architecture[currentLang];
    document.getElementById('modalContribution').textContent = project.contribution[currentLang];
    document.getElementById('modalDocumentation').textContent = project.documentation[currentLang];

    tagsEl.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join('');
    hwEl.innerHTML = project.hardware.map((item) => `<li>${item}</li>`).join('');
    swEl.innerHTML = project.software.map((item) => `<li>${item}</li>`).join('');
    galleryEl.innerHTML = project.photos
      ? project.photos.map((p) => `<figure class="modal__gallery-item"><button type="button" class="foto-btn" aria-label="${p.caption[currentLang]}" style="display:block;width:100%;padding:0;border:0;background:none;cursor:zoom-in"><img src="${p.src}" alt="${p.caption[currentLang]}" loading="lazy" style="width:100%;aspect-ratio:3/4;object-fit:contain;display:block;margin-bottom:.5rem"></button><figcaption>${p.caption[currentLang]}</figcaption></figure>`).join('')
      : project.galleryNotes[currentLang]
      .map((note, idx) => `<div class="modal__gallery-item"><strong>NOTE 0${idx + 1}</strong><br>${note}</div>`)
      .join('');

    galleryEl.querySelectorAll('.foto-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const big = document.createElement('dialog');
        big.style.cssText = 'margin:auto;padding:0;border:0;background:none;max-width:95vw;max-height:95vh;cursor:zoom-out';
        const img = btn.querySelector('img').cloneNode();
        img.style.cssText = 'display:block;max-width:95vw;max-height:95vh';
        big.append(img);
        big.addEventListener('click', () => big.close());
        big.addEventListener('close', () => big.remove());
        big.addEventListener('keydown', (e) => e.stopPropagation());
        document.body.append(big);
        big.showModal();
      });
    });

    mediaEl.innerHTML = `
      <img src="${project.image}" alt="${project.title[currentLang]}" class="modal__img" loading="eager">
      <div class="project-card__schematic" style="position:relative;width:100%;height:100%;display:none;" aria-hidden="true">
        <div class="schematic__head">
          <span>SCHEMATIC // ${project.index}</span>
          <span>${project.image}</span>
        </div>
        ${getSchematicSVG(project.schematicType)}
        <div class="schematic__foot">
          <span>Image slot</span>
          <code>${project.image}</code>
        </div>
      </div>
    `;

    const modalImg = mediaEl.querySelector('.modal__img');
    const modalSchematic = mediaEl.querySelector('.project-card__schematic');
    const showModalFallback = () => {
      modalImg.style.display = 'none';
      modalSchematic.style.display = 'flex';
    };
    modalImg.addEventListener('error', showModalFallback);
    if (modalImg.complete && modalImg.naturalWidth === 0) showModalFallback();

    if (project.video) {
      repoEl.innerHTML = `<a href="${project.video}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm" data-cursor="interactive"><span>${currentLang === 'id' ? 'Tonton Video' : 'Watch Video'}</span><i data-lucide="arrow-up-right" class="btn__icon"></i></a>`;
    } else if (project.github) {
      repoEl.innerHTML = `
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm" data-cursor="interactive">
          <span>${t('githubBtn')}</span>
          <i data-lucide="arrow-up-right" class="btn__icon"></i>
        </a>
      `;
    } else {
      repoEl.innerHTML = `<span class="todo-note" style="margin-left:0;">${t('githubTodo')}</span>`;
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function openProjectModal(projectId, triggerEl) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    currentProjectIndex = idx;
    lastFocusedTrigger = triggerEl || document.activeElement;

    const modal = document.getElementById('projectModal');
    const panel = document.getElementById('modalPanel');
    const body = document.getElementById('modalBody');
    if (!modal) return;

    populateModal(PROJECTS[currentProjectIndex]);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const cursor = document.getElementById('customCursor');
    if (cursor) cursor.classList.remove('is-active', 'has-label');

    if (body) body.scrollTop = 0;
    if (panel) panel.focus();
    if (window.lenis) window.lenis.stop();
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal || !modal.classList.contains('is-open')) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (window.lenis) window.lenis.start();

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function initModal() {
    const backdrop = document.getElementById('modalBackdrop');
    const closeBtn = document.getElementById('modalCloseBtn');
    const prevBtn = document.getElementById('modalPrevBtn');
    const nextBtn = document.getElementById('modalNextBtn');
    const body = document.getElementById('modalBody');

    if (backdrop) backdrop.addEventListener('click', closeProjectModal);
    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentProjectIndex = (currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
        populateModal(PROJECTS[currentProjectIndex]);
        if (body) body.scrollTop = 0;
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentProjectIndex = (currentProjectIndex + 1) % PROJECTS.length;
        populateModal(PROJECTS[currentProjectIndex]);
        if (body) body.scrollTop = 0;
      });
    }

    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('projectModal');
      if (!modal || !modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeProjectModal();
      if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
      if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
    });
  }

  /* ------------------------------------------------------------------------
     16. COPY EMAIL & DOWNLOAD CV HANDLERS
     ------------------------------------------------------------------------ */
  function initContactActions() {
    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = 'abiroots22@gmail.com';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const temp = document.createElement('textarea');
            temp.value = email;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            temp.remove();
          }
          showToast(t('toastEmailCopied'));
        } catch {
          showToast(email);
        }
      });
    }

    const cvBtn = document.getElementById('downloadCvBtn');
    if (cvBtn) {
      cvBtn.addEventListener('click', async () => {
        const cvPath = 'assets/documents/cv.pdf';
        if (window.location.protocol.startsWith('http')) {
          try {
            const res = await fetch(cvPath, { method: 'HEAD' });
            if (!res.ok) {
              showToast(t('toastCvMissing'));
              return;
            }
          } catch {
            showToast(t('toastCvMissing'));
            return;
          }
        }
        const link = document.createElement('a');
        link.href = cvPath;
        link.download = 'ABIMANYU_ERWANTAMA_CV.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast(t('toastCvDownload'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     17. GSAP INTRO PRELOADER & SCROLL ANIMATIONS
     ------------------------------------------------------------------------ */
  function playHeroEntrance() {
    if (!window.gsap || window.PageBuilder) return;
    const gsap = window.gsap;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-title-line', {
      yPercent: 110,
      duration: 0.85,
      stagger: 0.1
    })
      .from(
        '.hero-reveal',
        {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.055
        },
        '-=0.55'
      )
      .from(
        '.hero-image-reveal',
        {
          y: 26,
          opacity: 0,
          scale: 0.97,
          duration: 0.8
        },
        '-=0.65'
      );
  }

  function initScrollAnimations() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.PageBuilder) return;

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      window.gsap.utils.toArray('.reveal-up').forEach((el) => {
        window.gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        });
      });
    }
  }

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const percent = document.getElementById('preloaderPercent');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!preloader) {
      playHeroEntrance();
      return;
    }

    if (prefersReduced || !window.gsap) {
      preloader.style.display = 'none';
      document.body.classList.remove('is-loading');
      playHeroEntrance();
      return;
    }

    document.body.classList.add('is-loading');
    const gsap = window.gsap;
    const progress = { val: 0 };
    let preloaderFinished = false;

    const finishPreloader = () => {
      if (preloaderFinished) return;
      preloaderFinished = true;
      preloader.style.display = 'none';
      document.body.classList.remove('is-loading');
      playHeroEntrance();
    };

    setTimeout(finishPreloader, 2400);

    const tl = gsap.timeline({ onComplete: finishPreloader });
    tl.from('.preloader__letter, .preloader__dot', {
      y: 24,
      opacity: 0,
      duration: 0.42,
      stagger: 0.08,
      ease: 'power3.out'
    })
      .to(
        progress,
        {
          val: 100,
          duration: 0.68,
          ease: 'power2.inOut',
          onUpdate: () => {
            const num = Math.round(progress.val);
            if (fill) fill.style.width = `${num}%`;
            if (percent) percent.textContent = `${String(num).padStart(2, '0')}%`;
          }
        },
        '-=0.2'
      )
      .to(preloader, {
        yPercent: -100,
        duration: 0.62,
        ease: 'power4.inOut'
      });
  }

  /* ------------------------------------------------------------------------
     18. RESPONSIVE FULLSCREEN & VIEWPORT ADAPTATION (WINDOWS / IOS / ANDROID)
     ------------------------------------------------------------------------ */
  function initViewportAndFullscreen() {
    const root = document.documentElement;
    let refreshTimer = null;

    const syncViewport = () => {
      const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      root.style.setProperty('--app-vh', `${Math.round(h)}px`);
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, 150);
    };

    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    window.addEventListener('orientationchange', syncViewport, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncViewport, { passive: true });
    }

    const fsBtn = document.getElementById('fullscreenToggle');
    const fsLabel = document.getElementById('fullscreenLabel');
    const fsIconWrap = document.getElementById('fullscreenIconWrap');
    const canFs = Boolean(
      document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      root.requestFullscreen ||
      root.webkitRequestFullscreen
    );

    if (!fsBtn) return;
    if (!canFs) {
      fsBtn.style.display = 'none';
      return;
    }

    const isFs = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    const updateFsUI = () => {
      const active = isFs();
      fsBtn.setAttribute('aria-pressed', String(active));
      if (fsLabel) fsLabel.textContent = active ? 'EXIT' : 'FULL';
      if (fsIconWrap) {
        fsIconWrap.innerHTML = `<i data-lucide="${active ? 'minimize-2' : 'maximize-2'}" class="control-btn__icon"></i>`;
        if (window.lucide) window.lucide.createIcons();
      }
    };

    fsBtn.addEventListener('click', () => {
      if (isFs()) {
        (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
      } else {
        (root.requestFullscreen || root.webkitRequestFullscreen)?.call(root)?.catch?.(() => {});
      }
    });

    document.addEventListener('fullscreenchange', updateFsUI);
    document.addEventListener('webkitfullscreenchange', updateFsUI);
    updateFsUI();
  }

  /* ------------------------------------------------------------------------
     19. LENIS SMOOTH SCROLLING
     ------------------------------------------------------------------------ */
  function initLenis() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof window.Lenis !== 'function') return;

    const lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15
    });
    window.lenis = lenis;

    if (window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
    }

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -12, duration: 1.15 });
    });
  }

  /* ------------------------------------------------------------------------
     20. INITIALIZATION BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    attachImageFallback(
      document.getElementById('heroProfileImg'),
      document.getElementById('heroPhotoFrame')
    );

    initLanguage();
    initTheme();
    initSound();
    initViewportAndFullscreen();
    initLenis();
    initNavigation();
    initModal();
    initContactActions();
    initCursor();
    initPreloader();
    initScrollAnimations();
  });
})();
