// Data ini diambil langsung dari game (versi 10.1): nama, keterangan, panjang trek, dan statistik mobil sebelum di-upgrade.
export type Trek = { id: string; nama: string; ket: string; km: number };
export type Mobil = { id: string; nama: string; jenis: string; ket: string; koin: number; stat: [number, number, number, number] };

export const TREK: Trek[] = [
  {"id": "semanggi", "nama": "Semanggi Malam", "ket": "Hujan, neon, dan flyover di tengah kota.", "km": 3.4},
  {"id": "pantai", "nama": "Pantai Selatan", "ket": "Senja di tepi laut, tikungan tebing.", "km": 2.7},
  {"id": "puncak", "nama": "Puncak Berkabut", "ket": "Kebun teh, hutan pinus, tikungan berkelok.", "km": 2.9},
  {"id": "tol", "nama": "Tol Layang", "ket": "Lurus panjang, kecepatan maksimal.", "km": 3.4},
  {"id": "bandung", "nama": "Bandung Pagi", "ket": "Udara dingin, jembatan kabel, jalan penuh pohon.", "km": 3.0},
  {"id": "bali", "nama": "Pesisir Bali", "ket": "Gapura, penjor, sawah bertingkat, dan tebing laut.", "km": 2.9},
  {"id": "bromo", "nama": "Lautan Pasir Bromo", "ket": "Matahari terbit, kawah berasap, pasir hitam.", "km": 2.7},
  {"id": "suramadu", "nama": "Jembatan Suramadu", "ket": "Jembatan kabel raksasa di atas selat, dari Surabaya ke Madura.", "km": 3.1},
  {"id": "malioboro", "nama": "Malioboro", "ket": "Lampu antik, becak, dan Tugu di jantung Jogja.", "km": 3.0},
  {"id": "toba", "nama": "Danau Toba", "ket": "Keliling danau, rumah Batak, dan air terjun.", "km": 2.9},
];

export const NAMA_STAT = ['Kecepatan', 'Akselerasi', 'Kendali', 'Nitro'] as const;

export const MOBIL: Mobil[] = [
  {"id": "kelinci", "nama": "Kirana RS", "jenis": "Hatchback", "ket": "Kecil, gesit, jago selip-selip di kota.", "koin": 0, "stat": [0.244, 0.255, 0.4, 0.241]},
  {"id": "kerbau", "nama": "Bramasta Van", "jenis": "Angkot turbo", "ket": "Kelihatannya angkot. Nitronya nggak masuk akal.", "koin": 5000, "stat": [0.22, 0.197, 0.28, 0.497]},
  {"id": "jalak", "nama": "Kencana 1600", "jenis": "Klasik", "ket": "Coupe lawas yang ringan dan manis.", "koin": 9000, "stat": [0.28, 0.234, 0.37, 0.276]},
  {"id": "kancil", "nama": "Rivano R2", "jenis": "Sport ringan", "ket": "Lincah, juara di tikungan.", "koin": 13000, "stat": [0.293, 0.299, 0.45, 0.248]},
  {"id": "serigala", "nama": "Adhira V6", "jenis": "Sedan sport", "ket": "Sopan di luar, buas di pedal gas.", "koin": 17000, "stat": [0.341, 0.255, 0.35, 0.29]},
  {"id": "banteng", "nama": "Raksa V10", "jenis": "Supercar", "ket": "Seimbang, enak di semua trek.", "koin": 22000, "stat": [0.378, 0.255, 0.34, 0.297]},
  {"id": "landak", "nama": "Sagara Rally", "jenis": "Reli", "ket": "Akselerasi galak, raja tikungan.", "koin": 26000, "stat": [0.341, 0.401, 0.54, 0.276]},
  {"id": "gajah", "nama": "Bramasta 4x4", "jenis": "Pikap", "ket": "Berat. Yang ditabrak yang minggir.", "koin": 29000, "stat": [0.341, 0.241, 0.25, 0.359]},
  {"id": "badak", "nama": "Rimba XT", "jenis": "SUV penjelajah", "ket": "Paling kebal tabrakan, susah digoyang.", "koin": 32000, "stat": [0.329, 0.27, 0.28, 0.331]},
  {"id": "kakatua", "nama": "Rivano Cabrio", "jenis": "Roadster", "ket": "Atap terbuka, setir setajam silet.", "koin": 36000, "stat": [0.415, 0.343, 0.5, 0.29]},
  {"id": "bergmann", "nama": "Bergmann 9S", "jenis": "Sport Jerman", "ket": "Mesin di belakang, buritannya suka ngajak dansa.", "koin": 39000, "stat": [0.439, 0.372, 0.46, 0.276]},
  {"id": "buaya", "nama": "Gempur V8", "jenis": "Muscle", "ket": "Tenaga brutal, tikungan urusan nanti.", "koin": 42000, "stat": [0.476, 0.314, 0.23, 0.386]},
  {"id": "kazeno", "nama": "Kazeno Turbo", "jenis": "Sport Jepang", "ket": "Turbo ganda, empat roda menggigit aspal.", "koin": 47000, "stat": [0.463, 0.416, 0.44, 0.31]},
  {"id": "elang", "nama": "Raksa Zeta", "jenis": "Hypercar", "ket": "Kencang di lurusan panjang.", "koin": 52000, "stat": [0.5, 0.299, 0.32, 0.359]},
  {"id": "harimau", "nama": "Adhira GT", "jenis": "Grand tourer", "ket": "Elegan, cepat, dan susah dikejar.", "koin": 65000, "stat": [0.524, 0.328, 0.35, 0.359]},
  {"id": "rosano", "nama": "Rosano Veloce", "jenis": "Supercar Italia", "ket": "V8 yang menjerit, tikungan terasa ringan.", "koin": 72000, "stat": [0.537, 0.401, 0.46, 0.331]},
  {"id": "vulkan", "nama": "Vesuvia V12", "jenis": "Supercar Italia", "ket": "Baji rendah, dua belas silinder, nol basa-basi.", "koin": 82000, "stat": [0.573, 0.387, 0.36, 0.4]},
  {"id": "rajawali", "nama": "Nirwana EV", "jenis": "Listrik konsep", "ket": "Akselerasi instan dari nol.", "koin": 88000, "stat": [0.549, 0.511, 0.38, 0.428]},
  {"id": "hiu", "nama": "Raksa LM-1", "jenis": "Prototipe balap", "ket": "Lahir di sirkuit, menempel di aspal.", "koin": 120000, "stat": [0.61, 0.438, 0.58, 0.386]},
  {"id": "montclar", "nama": "Montclar Grande", "jenis": "Hypercar mewah", "ket": "Enam belas silinder, tenang di 300 km/jam.", "koin": 135000, "stat": [0.646, 0.416, 0.34, 0.414]},
  {"id": "zentaro", "nama": "Zentaro Apex", "jenis": "Hypercar trek", "ket": "Sayap raksasa, menikung seperti menempel di rel.", "koin": 145000, "stat": [0.598, 0.489, 0.66, 0.345]},
  {"id": "nordhal", "nama": "Nordhal Storm", "jenis": "Hypercar Swedia", "ket": "Pemburu rekor kecepatan dari utara.", "koin": 160000, "stat": [0.683, 0.46, 0.42, 0.441]},
  {"id": "bebek", "nama": "Kirana 125", "jenis": "Motor bebek", "ket": "Irit, lincah, muat di celah mana pun.", "koin": 4500, "stat": [0.256, 0.372, 0.6, 0.276]},
  {"id": "trail", "nama": "Sagara TR 250", "jenis": "Motor trail", "ket": "Lubang dan jalan tanah bukan masalah.", "koin": 26000, "stat": [0.39, 0.489, 0.72, 0.317]},
  {"id": "sport", "nama": "Rivano RR", "jenis": "Motor sport", "ket": "Tarikannya bikin roda depan melayang.", "koin": 62000, "stat": [0.61, 0.679, 0.56, 0.359]},
];
