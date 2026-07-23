export interface EvikaArea {
  id: number;
  provinceId: string;
  nameEn: string;
  nameId: string;
  evikaScore: number;
  rating: 'Bronze' | 'Silver' | 'Gold';
  year: number | null;
  authority: 'KKPD' | 'KKPN';
  areaHa: number;
  type: string;
}

export const evikaAreas: EvikaArea[] = [
  // Central Java
  {
    id: 1,
    provinceId: 'central_java',
    nameEn: 'Marine Conservation Area in the Waters of Betahwalang, Central Java',
    nameId: 'Kawasan Konservasi di Perairan Betahwalang, Provinsi Jawa Tengah',
    evikaScore: 29,
    rating: 'Bronze',
    year: 2024,
    authority: 'KKPD',
    areaHa: 244.88,
    type: 'Uncategorized Area'
  },
  {
    id: 2,
    provinceId: 'central_java',
    nameEn: 'Coastal and Small Islands Conservation Area of Ujungnegoro-Roban',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Ujungnegoro-Roban',
    evikaScore: 53,
    rating: 'Silver',
    year: 2012,
    authority: 'KKPD',
    areaHa: 4015.20,
    type: 'Park'
  },
  {
    id: 3,
    provinceId: 'central_java',
    nameEn: 'Marine Conservation Area in the Waters of Karang Jahe',
    nameId: 'Kawasan Konservasi di Perairan Karang Jahe, Provinsi Jawa Tengah',
    evikaScore: 52,
    rating: 'Silver',
    year: 2024,
    authority: 'KKPD',
    areaHa: 33.65,
    type: 'Park'
  },
  {
    id: 4,
    provinceId: 'central_java',
    nameEn: 'Marine Conservation Area in the Waters of Karang Jeruk',
    nameId: 'Kawasan Konservasi di Perairan Karang Jeruk, Provinsi Jawa Tengah',
    evikaScore: 59,
    rating: 'Silver',
    year: 2022,
    authority: 'KKPD',
    areaHa: 238.16,
    type: 'Park'
  },
  {
    id: 5,
    provinceId: 'central_java',
    nameEn: 'Marine Conservation Area in the Waters of Pulau Panjang',
    nameId: 'Kawasan Konservasi di Perairan Pulau Panjang, Provinsi Jawa Tengah',
    evikaScore: 52,
    rating: 'Silver',
    year: 2022,
    authority: 'KKPD',
    areaHa: 494.25,
    type: 'Park'
  },

  // North Sumatra
  {
    id: 6,
    provinceId: 'north_sumatera',
    nameEn: 'Marine Conservation Area in the Waters of Pulau Salah Nama',
    nameId: 'Kawasan Konservasi di Perairan Wilayah Pulau Salah Nama, Sumatera Utara',
    evikaScore: 23,
    rating: 'Bronze',
    year: 2024,
    authority: 'KKPD',
    areaHa: 3806.14,
    type: 'Park'
  },
  {
    id: 7,
    provinceId: 'north_sumatera',
    nameEn: 'Coastal and Small Islands Conservation Area of Central Tapanuli',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Tapanuli Tengah',
    evikaScore: 38,
    rating: 'Bronze',
    year: 2020,
    authority: 'KKPD',
    areaHa: 84429.07,
    type: 'Park'
  },
  {
    id: 8,
    provinceId: 'north_sumatera',
    nameEn: 'Coastal and Small Islands Conservation Area of the Batu Islands',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Kepulauan Batu, Nias Selatan',
    evikaScore: 43,
    rating: 'Bronze',
    year: 2020,
    authority: 'KKPD',
    areaHa: 44939.22,
    type: 'Park'
  },
  {
    id: 9,
    provinceId: 'north_sumatera',
    nameEn: 'Marine Conservation Area in the Waters of Berhala Island',
    nameId: 'Kawasan Konservasi di Perairan Wilayah Pulau Berhala, Sumatera Utara',
    evikaScore: 24,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 3762.62,
    type: 'Park'
  },
  {
    id: 10,
    provinceId: 'north_sumatera',
    nameEn: 'Marine Conservation Area in the Waters of Pini Island',
    nameId: 'KAWASAN KONSERVASI DI PERAIRAN DI WILAYAH PULAU PINI',
    evikaScore: 23,
    rating: 'Bronze',
    year: 2024,
    authority: 'KKPD',
    areaHa: 44336.01,
    type: 'Park'
  },
  {
    id: 11,
    provinceId: 'north_sumatera',
    nameEn: 'Sawo-Lahewa and Surrounding Waters Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Sawo-Lahewa dan Sekitarnya, Nias Utara',
    evikaScore: 52,
    rating: 'Silver',
    year: 2024,
    authority: 'KKPD',
    areaHa: 29130.47,
    type: 'Park'
  },

  // South Papua
  {
    id: 12,
    provinceId: 'south_papua',
    nameEn: 'Kolepom Island Regional Conservation Area (KKD)',
    nameId: 'KKD Pulau Kolepom',
    evikaScore: 13,
    rating: 'Bronze',
    year: 2023,
    authority: 'KKPD',
    areaHa: 356337.90,
    type: 'Uncategorized Area'
  },

  // Papua
  {
    id: 13,
    provinceId: 'papua',
    nameEn: 'Biak Numfor Conservation Area',
    nameId: 'Kawasan Konservasi Biak Numfor',
    evikaScore: 14,
    rating: 'Bronze',
    year: 2023,
    authority: 'KKPD',
    areaHa: 49062.44,
    type: 'Park'
  },
  {
    id: 14,
    provinceId: 'papua',
    nameEn: 'Padaido Islands and Surrounding Seas Conservation Area',
    nameId: 'Kawasan Konservasi Kepulauan Padaido dan Laut Sekitarnya, Papua',
    evikaScore: 90,
    rating: 'Gold',
    year: 2022,
    authority: 'KKPN',
    areaHa: 177411.35,
    type: 'Park'
  },

  // West Papua
  {
    id: 15,
    provinceId: 'west_papua',
    nameEn: 'Seribu Satu Sungai Teoenebikia Conservation Area',
    nameId: 'Kawasan Konservasi Seribu Satu Sungai Teoenebikia, Sorong Selatan',
    evikaScore: 9,
    rating: 'Bronze',
    year: 2021,
    authority: 'KKPD',
    areaHa: 349133.13,
    type: 'Park'
  },
  {
    id: 16,
    provinceId: 'west_papua',
    nameEn: 'Coastal and Small Islands Conservation Area of Jeen Womom',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Jeen Womom, Tambrauw',
    evikaScore: 46,
    rating: 'Bronze',
    year: 2017,
    authority: 'KKPD',
    areaHa: 32250.86,
    type: 'Park'
  },
  {
    id: 17,
    provinceId: 'west_papua',
    nameEn: 'Coastal and Small Islands Conservation Area of Berau Bay & Nusalasi-Van Den Bosch',
    nameId: 'Kawasan Konservasi Pesisir Teluk Berau dan Teluk Nusalasi-Van Den Bosch',
    evikaScore: 66,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 346807.87,
    type: 'Park'
  },
  {
    id: 18,
    provinceId: 'west_papua',
    nameEn: 'Buruway, Arguni, Kaimana, Etna Bay and Surrounding Waters',
    nameId: 'Kawasan Konservasi Perairan Buruway, Arguni, Kaimana, Teluk Etna dan Sekitarnya',
    evikaScore: 52,
    rating: 'Silver',
    year: 2019,
    authority: 'KKPD',
    areaHa: 499804.13,
    type: 'Park'
  },

  // Aceh
  {
    id: 19,
    provinceId: 'aceh',
    nameEn: 'Coastal and Small Islands Conservation Area of Aceh Tamiang',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Aceh Tamiang',
    evikaScore: 35,
    rating: 'Bronze',
    year: 2020,
    authority: 'KKPD',
    areaHa: 2750.71,
    type: 'Park'
  },
  {
    id: 20,
    provinceId: 'aceh',
    nameEn: 'Southwest Aceh Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Aceh Barat Daya',
    evikaScore: 35,
    rating: 'Bronze',
    year: 2020,
    authority: 'KKPD',
    areaHa: 16017.45,
    type: 'Asylum'
  },
  {
    id: 21,
    provinceId: 'aceh',
    nameEn: 'South Aceh Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Aceh Selatan',
    evikaScore: 42,
    rating: 'Bronze',
    year: 2020,
    authority: 'KKPD',
    areaHa: 3590.34,
    type: 'Asylum'
  },
  {
    id: 22,
    provinceId: 'aceh',
    nameEn: 'East Coast of Weh Island Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Pesisir Timur Pulau Weh Kota Sabang',
    evikaScore: 66,
    rating: 'Silver',
    year: 2013,
    authority: 'KKPD',
    areaHa: 3207.98,
    type: 'Asylum'
  },
  {
    id: 23,
    provinceId: 'aceh',
    nameEn: 'Coastal and Small Islands Conservation Area of Aceh Jaya',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Aceh Jaya',
    evikaScore: 50,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 50105.18,
    type: 'Park'
  },
  {
    id: 24,
    provinceId: 'aceh',
    nameEn: 'Aceh Besar Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Aceh Besar',
    evikaScore: 64,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 29615.63,
    type: 'Asylum'
  },
  {
    id: 25,
    provinceId: 'aceh',
    nameEn: 'Pinang, Siumat, and Simanaha Islands Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Pulau Pinang, Pulau Siumat, dan Pulau Simanaha',
    evikaScore: 67,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 44404.10,
    type: 'Asylum'
  },

  // Maluku
  {
    id: 26,
    provinceId: 'maluku',
    nameEn: 'Marine Conservation Area in the Waters of the Tanimbar Islands',
    nameId: 'Kawasan Konservasi Perairan Wilayah Kepulauan Tanimbar, Maluku',
    evikaScore: 44,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 312181.70,
    type: 'Park'
  },
  {
    id: 27,
    provinceId: 'maluku',
    nameEn: 'Marine Conservation Area in the Waters of Damer',
    nameId: 'Kawasan Konservasi Perairan Wilayah Damer, Provinsi Maluku',
    evikaScore: 35,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 297143.91,
    type: 'Park'
  },
  {
    id: 28,
    provinceId: 'maluku',
    nameEn: 'Marine Conservation Area in the Waters of Mdona Hiera, Lakor, Moa and Letti',
    nameId: 'Kawasan Konservasi Perairan Wilayah Mdona Hiera, Lakor, Moa dan Letti, Maluku',
    evikaScore: 31,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 371722.43,
    type: 'Park'
  },
  {
    id: 29,
    provinceId: 'maluku',
    nameEn: 'Marine Conservation Area in the Waters of the Romang Islands',
    nameId: 'Kawasan Konservasi Perairan Wilayah Kepulauan Romang, Maluku',
    evikaScore: 33,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 274845.74,
    type: 'Park'
  },
  {
    id: 30,
    provinceId: 'maluku',
    nameEn: 'Marine Conservation Area in the Waters of the Babar Islands',
    nameId: 'Kawasan Konservasi Perairan Wilayah Kepulauan Babar, Maluku',
    evikaScore: 37,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 370527.09,
    type: 'Park'
  },
  {
    id: 31,
    provinceId: 'maluku',
    nameEn: 'Banda Sea and Surrounding Waters Conservation Area',
    nameId: 'Kawasan Konservasi Laut Banda dan Sekitarnya di Provinsi Maluku',
    evikaScore: 88,
    rating: 'Gold',
    year: 2022,
    authority: 'KKPN',
    areaHa: 2501.98,
    type: 'Park'
  },
  {
    id: 32,
    provinceId: 'maluku',
    nameEn: 'Coastal and Small Islands Conservation Area of Kei Kecil Island',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Pulau Kei Kecil',
    evikaScore: 74,
    rating: 'Silver',
    year: 2016,
    authority: 'KKPD',
    areaHa: 150000.00,
    type: 'Park'
  },
  {
    id: 33,
    provinceId: 'maluku',
    nameEn: 'Coastal and Small Islands Conservation Area of Koon, Gorogos, Nukus, Neden Islands',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Pulau Koon, Gorogos, Nukus, Neden',
    evikaScore: 61,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 9900.87,
    type: 'Park'
  },
  {
    id: 34,
    provinceId: 'maluku',
    nameEn: 'Marine Conservation Area in the Waters of the Lease Islands',
    nameId: 'Kawasan Konservasi Perairan Wilayah Kepulauan Lease, Maluku',
    evikaScore: 70,
    rating: 'Silver',
    year: 2021,
    authority: 'KKPD',
    areaHa: 67484.19,
    type: 'Park'
  },
  {
    id: 35,
    provinceId: 'maluku',
    nameEn: 'Marine Conservation Area in the Waters of Ay and Rhun Islands',
    nameId: 'Kawasan Konservasi Perairan Pulau Ay dan Pulau Rhun, Maluku',
    evikaScore: 67,
    rating: 'Silver',
    year: 2021,
    authority: 'KKPD',
    areaHa: 61178.53,
    type: 'Park'
  },

  // North Maluku
  {
    id: 36,
    provinceId: 'north_maluku',
    nameEn: 'Coastal and Small Islands Conservation Area of the Sula Islands',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Kepulauan Sula',
    evikaScore: 35,
    rating: 'Bronze',
    year: 2020,
    authority: 'KKPD',
    areaHa: 120723.88,
    type: 'Park'
  },
  {
    id: 37,
    provinceId: 'north_maluku',
    nameEn: 'Marine Conservation Area in the Waters of the Guraici Islands',
    nameId: 'Kawasan Konservasi Perairan Kepulauan Guraici, Maluku Utara',
    evikaScore: 62,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 91538.99,
    type: 'Park'
  },
  {
    id: 38,
    provinceId: 'north_maluku',
    nameEn: 'Marine Conservation Area in the Waters of the Widi Islands',
    nameId: 'Kawasan Konservasi Perairan Kepulauan Widi, Maluku Utara',
    evikaScore: 60,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 315117.92,
    type: 'Park'
  },
  {
    id: 39,
    provinceId: 'north_maluku',
    nameEn: 'Mare Island and Surrounding Waters Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Pulau Mare, Maluku Utara',
    evikaScore: 61,
    rating: 'Silver',
    year: 2020,
    authority: 'KKPD',
    areaHa: 7060.87,
    type: 'Park'
  },

  // Southeast Sulawesi
  {
    id: 40,
    provinceId: 'southeast_sulawesi',
    nameEn: 'Marine Conservation Area in the Waters of Wawonii Island',
    nameId: 'Kawasan Konservasi Perairan Pulau Wawonii, Sulawesi Tenggara',
    evikaScore: 38,
    rating: 'Bronze',
    year: 2021,
    authority: 'KKPD',
    areaHa: 27044.99,
    type: 'Park'
  },
  {
    id: 41,
    provinceId: 'southeast_sulawesi',
    nameEn: 'Marine Conservation Area in the Waters of Moramo Bay',
    nameId: 'Kawasan Konservasi Perairan Teluk Moramo, Sulawesi Tenggara',
    evikaScore: 53,
    rating: 'Silver',
    year: 2021,
    authority: 'KKPD',
    areaHa: 21902.34,
    type: 'Park'
  },

  // West Sulawesi
  {
    id: 42,
    provinceId: 'west_sulawesi',
    nameEn: 'Marine Conservation Area in the Waters of the Balabalakang Islands',
    nameId: 'Kawasan Konservasi Perairan Kepulauan Balabalakang, Sulawesi Barat',
    evikaScore: 21,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 184469.31,
    type: 'Park'
  },

  // South Sulawesi
  {
    id: 43,
    provinceId: 'south_sulawesi',
    nameEn: 'Marine Conservation Area in the Waters of Liukang Tangaya',
    nameId: 'Kawasan Konservasi Perairan Liukang Tangaya, Sulawesi Selatan',
    evikaScore: 44,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 505862.34,
    type: 'Park'
  },
  {
    id: 44,
    provinceId: 'south_sulawesi',
    nameEn: 'Kapoposang Islands and Surrounding Seas Conservation Area',
    nameId: 'Kawasan Konservasi Kepulauan Kapoposang dan Laut Sekitarnya, Sulawesi Selatan',
    evikaScore: 91,
    rating: 'Gold',
    year: 2022,
    authority: 'KKPN',
    areaHa: 49923.55,
    type: 'Park'
  },
  {
    id: 45,
    provinceId: 'south_sulawesi',
    nameEn: 'Kayuadi Regional Conservation Area (KKD)',
    nameId: 'KKD Kayuadi, Sulawesi Selatan',
    evikaScore: 13,
    rating: 'Bronze',
    year: 2024,
    authority: 'KKPD',
    areaHa: 6899.43,
    type: 'Park'
  },

  // Central Sulawesi
  {
    id: 46,
    provinceId: 'central_sulawesi',
    nameEn: 'Coastal and Small Islands Conservation Area of Donggala, Buol, Tolitoli',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Donggala, Buol, Tolitoli',
    evikaScore: 47,
    rating: 'Bronze',
    year: 2019,
    authority: 'KKPD',
    areaHa: 60042.72,
    type: 'Park'
  },
  {
    id: 47,
    provinceId: 'central_sulawesi',
    nameEn: 'Coastal and Small Islands Conservation Area of Banggai, Banggai Laut, Banggai Kepulauan',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Banggai, Banggai Laut, Banggai Kepulauan',
    evikaScore: 62,
    rating: 'Silver',
    year: 2019,
    authority: 'KKPD',
    areaHa: 856649.13,
    type: 'Park'
  },

  // Gorontalo
  {
    id: 48,
    provinceId: 'gorontalo',
    nameEn: 'Gorontalo Bay Conservation Area',
    nameId: 'Kawasan Konservasi Teluk Gorontalo, Provinsi Gorontalo',
    evikaScore: 44,
    rating: 'Bronze',
    year: 2023,
    authority: 'KKPD',
    areaHa: 76580.48,
    type: 'Park'
  },

  // North Sulawesi
  {
    id: 49,
    provinceId: 'north_sulawesi',
    nameEn: 'Conservation Area in the Sulawesi Sea Region',
    nameId: 'Kawasan Konservasi di Wilayah Laut Sulawesi',
    evikaScore: 4,
    rating: 'Bronze',
    year: 2024,
    authority: 'KKPN',
    areaHa: 603511.30,
    type: 'Park'
  },
  {
    id: 50,
    provinceId: 'north_sulawesi',
    nameEn: 'Bitung Regional Conservation Area (KKD)',
    nameId: 'KKD Bitung, Sulawesi Utara',
    evikaScore: 4,
    rating: 'Bronze',
    year: 2024,
    authority: 'KKPD',
    areaHa: 9659.39,
    type: 'Uncategorized Area'
  },

  // North Kalimantan
  {
    id: 51,
    provinceId: 'north_kalimantan',
    nameEn: 'Marine Conservation Area in the Waters of Binusan and Sinelak Island',
    nameId: 'Kawasan Konservasi di Perairan Binusan dan Pulau Sinelak, Kalimantan Utara',
    evikaScore: 31,
    rating: 'Bronze',
    year: 2022,
    authority: 'KKPD',
    areaHa: 900.11,
    type: 'Park'
  },

  // East Kalimantan
  {
    id: 52,
    provinceId: 'east_kalimantan',
    nameEn: 'Marine Conservation Area in the Waters of Bontang',
    nameId: 'Kawasan Konservasi di Perairan Bontang, Kalimantan Timur',
    evikaScore: 46,
    rating: 'Bronze',
    year: 2021,
    authority: 'KKPD',
    areaHa: 3499.53,
    type: 'Park'
  },
  {
    id: 53,
    provinceId: 'east_kalimantan',
    nameEn: 'Coastal and Small Islands Conservation Area of the Derawan Islands',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Kepulauan Derawan, Berau',
    evikaScore: 80,
    rating: 'Silver',
    year: 2016,
    authority: 'KKPD',
    areaHa: 285548.95,
    type: 'Park'
  },

  // West Kalimantan
  {
    id: 54,
    provinceId: 'west_kalimantan',
    nameEn: 'Kubu Raya and North Kayong Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Kubu Raya dan Kayong Utara, Kalimantan Barat',
    evikaScore: 27,
    rating: 'Bronze',
    year: 2020,
    authority: 'KKPD',
    areaHa: 115723.63,
    type: 'Park'
  },

  // East Nusa Tenggara
  {
    id: 55,
    provinceId: 'east_nusa_tenggara',
    nameEn: 'Sawu Sea and Surrounding Waters National Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Nasional Laut Sawu dan Sekitarnya, NTT',
    evikaScore: 93,
    rating: 'Gold',
    year: 2014,
    authority: 'KKPN',
    areaHa: 3355352.82,
    type: 'Park'
  },
  {
    id: 56,
    provinceId: 'east_nusa_tenggara',
    nameEn: 'Marine Conservation Area in the Waters of the Alor Islands',
    nameId: 'Kawasan Konservasi Perairan Kepulauan Alor, Nusa Tenggara Timur',
    evikaScore: 94,
    rating: 'Gold',
    year: 2021,
    authority: 'KKPD',
    areaHa: 277072.60,
    type: 'Park'
  },

  // West Nusa Tenggara
  {
    id: 57,
    provinceId: 'west_nusa_tenggara',
    nameEn: 'Gili Air, Gili Meno, and Gili Trawangan Islands Conservation Area',
    nameId: 'Kawasan Konservasi Pulau Gili Air, Gili Meno, dan Gili Trawangan, NTB',
    evikaScore: 93,
    rating: 'Gold',
    year: 2022,
    authority: 'KKPN',
    areaHa: 2268.59,
    type: 'Park'
  },
  {
    id: 58,
    provinceId: 'west_nusa_tenggara',
    nameEn: 'Marine Conservation Area in the Waters of Gili Balu',
    nameId: 'Kawasan Konservasi di Perairan Gili Balu, Nusa Tenggara Barat',
    evikaScore: 69,
    rating: 'Silver',
    year: 2021,
    authority: 'KKPD',
    areaHa: 5845.67,
    type: 'Park'
  },

  // Bali
  {
    id: 59,
    provinceId: 'bali',
    nameEn: 'Nusa Penida Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Nusa Penida, Provinsi Bali',
    evikaScore: 77,
    rating: 'Silver',
    year: 2018,
    authority: 'KKPD',
    areaHa: 20057.00,
    type: 'Park'
  },
  {
    id: 60,
    provinceId: 'bali',
    nameEn: 'Marine Conservation Area in the Waters of Buleleng',
    nameId: 'Kawasan Konservasi di Perairan Buleleng, Provinsi Bali',
    evikaScore: 30,
    rating: 'Bronze',
    year: 2023,
    authority: 'KKPD',
    areaHa: 18060.18,
    type: 'Uncategorized Area'
  },

  // West Sumatra
  {
    id: 61,
    provinceId: 'west_sumatera',
    nameEn: 'Pieh Island and Surrounding Seas Conservation Area',
    nameId: 'Kawasan Konservasi Pulau Pieh dan Laut Sekitarnya, Sumatera Barat',
    evikaScore: 91,
    rating: 'Gold',
    year: 2022,
    authority: 'KKPN',
    areaHa: 39920.00,
    type: 'Park'
  },

  // Southwest Papua
  {
    id: 62,
    provinceId: 'southwest_papua',
    nameEn: 'Marine Conservation Area in the Waters of the Raja Ampat Islands',
    nameId: 'Kawasan Konservasi di Perairan Kepulauan Raja Ampat, Papua Barat Daya',
    evikaScore: 86,
    rating: 'Gold',
    year: 2021,
    authority: 'KKPD',
    areaHa: 1348459.47,
    type: 'Park'
  },
  {
    id: 63,
    provinceId: 'southwest_papua',
    nameEn: 'West Waigeo Islands Conservation Area',
    nameId: 'Kawasan Konservasi Kepulauan Waigeo Sebelah Barat',
    evikaScore: 89,
    rating: 'Gold',
    year: 2022,
    authority: 'KKPN',
    areaHa: 267209.16,
    type: 'Park'
  },

  // West Java
  {
    id: 64,
    provinceId: 'west_java',
    nameEn: 'Coastal and Small Islands Conservation Area of Pangumbahan Turtle Beach',
    nameId: 'Kawasan Konservasi Pesisir dan Pulau-Pulau Kecil Pantai Penyu Pangumbahan',
    evikaScore: 91,
    rating: 'Gold',
    year: 2016,
    authority: 'KKPD',
    areaHa: 2706.09,
    type: 'Park'
  },

  // Riau Islands
  {
    id: 65,
    provinceId: 'riau_islands',
    nameEn: 'Anambas Islands and Surrounding Seas Conservation Area',
    nameId: 'Kawasan Konservasi Kepulauan Anambas dan Laut Sekitarnya, Kepulauan Riau',
    evikaScore: 87,
    rating: 'Gold',
    year: 2022,
    authority: 'KKPN',
    areaHa: 1265401.51,
    type: 'Park'
  },

  // Bangka Belitung
  {
    id: 66,
    provinceId: 'bangka_belitung',
    nameEn: 'Marine Conservation Area of the Momparang Islands Cluster',
    nameId: 'Kawasan Konservasi Perairan Gugusan Pulau-Pulau Momparang dan Sekitarnya',
    evikaScore: 40,
    rating: 'Bronze',
    year: 2017,
    authority: 'KKPD',
    areaHa: 124320.70,
    type: 'Park'
  },

  // Lampung
  {
    id: 67,
    provinceId: 'lampung',
    nameEn: 'Kiluan Bay and Surrounding Waters Marine Conservation Area',
    nameId: 'Kawasan Konservasi Perairan Teluk Kiluan dan Perairan Sekitarnya, Lampung',
    evikaScore: 50,
    rating: 'Bronze',
    year: 2019,
    authority: 'KKPD',
    areaHa: 72211.68,
    type: 'Park'
  },

  // Banten
  {
    id: 68,
    provinceId: 'banten',
    nameEn: 'Panjang Island Conservation Area (KK)',
    nameId: 'KK Pulau Panjang, Banten',
    evikaScore: 55,
    rating: 'Silver',
    year: 2023,
    authority: 'KKPD',
    areaHa: 22185.14,
    type: 'Uncategorized Area'
  }
];
