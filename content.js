/*
  CARA MENGEDIT (hanya file ini yang perlu kamu ubah)

  1. Ubah teks yang berada di dalam tanda kutip dua "seperti ini".
  2. Jangan hapus tanda kutip, koma di akhir baris, kurung kurawal { }, atau kurung siku [ ].
  3. Jangan mengetik tanda kutip dua (") di dalam teks. Pakai tanda kutip miring ’ atau ‘ ’ saja.
  4. Untuk menambah pengalaman, salin satu blok dari { sampai }, lalu tempel di bawahnya dan ubah isinya.
  5. Untuk menghapus, hapus satu blok utuh dari { sampai }, termasuk koma setelahnya.
  6. Bagian yang dikosongkan dengan [ ] tidak akan ditampilkan.

  FOTO
  Unggah fotomu ke repository yang sama (Add file, lalu Upload files).
  Foto profil ditulis di bagian photo. Foto galeri ditulis di bagian gallery.
  Nama file di sini harus sama persis dengan nama file yang diunggah, termasuk huruf besar dan kecil.
*/

window.CONTENT = {

  // ===== Identitas dan kontak =====
  name: "Azizah Maulidiya Hasanah",
  role: "Electrical Engineering Fresh Graduate",
  photo: "foto.jpg",
  location: "Sidoarjo, East Java",
  email: "azizahmaulidiya10@gmail.com",
  linkedin: "Azizah Maulidiya H",
  linkedinUrl: "",   // isi dengan alamat profil LinkedIn lengkap (https://...) agar bisa diklik

  // ===== Bagian atas halaman =====
  headline: "Instrumentation, embedded systems, electrical systems.",
  intro: "Fresh graduate in Electrical Engineering from Telkom University Surabaya. For my final-year research I independently developed a microcontroller-based gas sensor system, and the paper is published in IEEE Xplore.",

  // ===== Summary (satu teks per paragraf) =====
  summary: [
    "I completed an internship at PT PLN (Persero), where I learned energy measurement system checks and distribution substation operations under field supervision, including the importance of safety procedures and accuracy in technical work.",
    "I am looking for entry-level opportunities where I can learn maintenance, measurement, and occupational safety practices in an industrial environment, and contribute through neat technical recording and reporting."
  ],

  // ===== Experience =====
  experience: [
    {
      when: "Jan 2025 – Mar 2025",
      title: "Engineer Intern, Energy Transaction Division",
      org: "PT PLN (Persero) UP3 Surabaya Selatan, Surabaya",
      points: [
        "Completed a 3-month internship and earned a certificate of completion",
        "Observed how energy meters and APP (Alat Pembatas dan Pengukur) panels are verified, and how metering errors are detected before equipment is distributed",
        "Followed 24 kV cubicle installation and protective relay replacement at a government office site (East Java High Prosecutor’s Office)",
        "Joined the Construction Division to learn the installation and operation of distribution substations",
        "Complied with company occupational safety (K3) procedures and staff direction at all work areas"
      ]
    },
    {
      when: "Apr 2025 – Present",
      title: "Event Organizer",
      org: "Visesa Organizer, Sidoarjo",
      points: [
        "Act as the liaison between clients and vendors throughout events",
        "Guide the supporting crew according to the event rundown to ensure orderly, on-schedule execution",
        "Stay calm and respond promptly to client needs in time-critical situations"
      ]
    },
    {
      when: "Feb 2024 – Jan 2026",
      title: "Student Staff, Electrical Engineering Study Program",
      org: "Telkom University Surabaya",
      points: [
        "Managed the program’s Instagram and official website, turning activities, achievements and announcements into clear content",
        "Designed content using Canva and Figma, and maintained website content on WordPress",
        "Verified every publication against official study program data before release"
      ]
    },
    {
      when: "Nov 2024",
      title: "Crew Event (Freelance)",
      org: "PT Sukses Mulya Pratama, Surabaya",
      points: [
        "Selected for the on-site crowd control crew at KAI Expo 2024",
        "Kept queues and visitor movement orderly and safe while monitoring potential safety risks"
      ]
    },
    {
      when: "Dec 2024 – Jan 2025",
      title: "Staff and Treasurer, Communication and Information Department",
      org: "Electrical Engineering Student Association (HME), Telkom University Surabaya",
      points: [
        "Contributed to a wide range of organizational projects within a single term",
        "Supported the department with basic financial record keeping"
      ]
    }
  ],

  // ===== Research and publication =====
  research: [
    {
      tag: "ISITIA 2026, 22–24 Jul 2026, Bali (hybrid)",
      title: "Gas sensor array optimization for durian ripeness identification",
      text: "Final-year research using Principal Component Analysis (PCA), supported by a microcontroller-based data acquisition system. Presented at the 27th International Seminar on Intelligent Technology and Its Applications (ISITIA) 2026 and published in IEEE Xplore."
    }
  ],

  // ===== Education =====
  education: [
    {
      when: "Jun 2022 – Sep 2026",
      title: "Bachelor of Electrical Engineering",
      org: "Telkom University Surabaya · GPA 3.56 / 4.00",
      points: [
        "Focus: instrumentation, electrical power systems, and embedded systems",
        "Activities: Electrical Engineering Student Association (HME), Student Staff of the Study Program"
      ]
    }
  ],

  // ===== Skills =====
  skills: [
    { group: "Technical", items: ["Embedded Systems", "Arduino IDE", "MATLAB", "Microsoft Excel", "Data Acquisition"] },
    { group: "Design and web", items: ["WordPress", "Canva", "Figma", "Social Media Management", "Web Design"] },
    { group: "Professional", items: ["Technical Documentation and Reporting", "Project Coordination", "Attention to Detail", "Cross-team Coordination", "Public Communication", "Time Management"] }
  ],

  // ===== Gallery =====
  // Foto yang file-nya belum diunggah otomatis tidak ditampilkan.
  gallery: [
    { src: "galeri-1.jpg", caption: "Prototipe e-nose" },
    { src: "galeri-2.jpg", caption: "Presentasi ISITIA 2026" }
  ]

};
