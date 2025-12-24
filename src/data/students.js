// Helper to get image path safely
const getImageUrl = (id) => {
  // Pad ID with leading zero if needed
  const paddedId = id.toString().padStart(2, '0');
  return new URL(`../assets/images/student${paddedId}.jpg`, import.meta.url).href;
};

export const students = [
  {
    id: 1,
    fullName: "Aizada Toktosunova",
    group: "SE-101",
    year: 1,
    gpa: 3.7,
    image: getImageUrl(1)
  },
  {
    id: 2,
    fullName: "Nursultan Abdrakhmanov",
    group: "SE-101",
    year: 1,
    gpa: 3.4,
    image: getImageUrl(2)
  },
  {
    id: 3,
    fullName: "Aigerim Satarova",
    group: "SE-102",
    year: 1,
    gpa: 3.9,
    image: getImageUrl(3)
  },
  {
    id: 4,
    fullName: "Timur Kadyrov",
    group: "SE-102",
    year: 1,
    gpa: 3.2,
    image: getImageUrl(4)
  },
  {
    id: 5,
    fullName: "Bakytbek Omuraliev",
    group: "CS-201",
    year: 2,
    gpa: 3.5,
    image: getImageUrl(5)
  },
  {
    id: 6,
    fullName: "Aizada Isaeva",
    group: "CS-201",
    year: 2,
    gpa: 3.8,
    image: getImageUrl(6)
  },
  {
    id: 7,
    fullName: "Kanatbek Toktogulov",
    group: "CS-202",
    year: 2,
    gpa: 3.1,
    image: getImageUrl(7)
  },
  {
    id: 8,
    fullName: "Dinara Alieva",
    group: "CS-202",
    year: 2,
    gpa: 3.6,
    image: getImageUrl(8)
  },
  {
    id: 9,
    fullName: "Erkin Sadykov",
    group: "IT-301",
    year: 3,
    gpa: 3.3,
    image: getImageUrl(9)
  },
  {
    id: 10,
    fullName: "Meerim Kasenova",
    group: "IT-301",
    year: 3,
    gpa: 3.9,
    image: getImageUrl(10)
  },
  {
    id: 11,
    fullName: "Azamat Mambetaliev",
    group: "IT-302",
    year: 3,
    gpa: 2.9,
    image: getImageUrl(11)
  },
  {
    id: 12,
    fullName: "Cholpon Sydykova",
    group: "IT-302",
    year: 3,
    gpa: 3.4,
    image: getImageUrl(12)
  },
  {
    id: 13,
    fullName: "Almaz Zholdoshev",
    group: "SE-401",
    year: 4,
    gpa: 3.6,
    image: getImageUrl(13)
  },
  {
    id: 14,
    fullName: "Nargiza Esenalieva",
    group: "SE-401",
    year: 4,
    gpa: 3.8,
    image: getImageUrl(14)
  },
  {
    id: 15,
    fullName: "Rustam Karabaev",
    group: "SE-402",
    year: 4,
    gpa: 3.2,
    image: getImageUrl(15)
  },
  {
    id: 16,
    fullName: "Aizada Sydykbekova",
    group: "SE-402",
    year: 4,
    gpa: 3.1,
    image: getImageUrl(16)
  },
  {
    id: 17,
    fullName: "Ulanbek Asanov",
    group: "CS-203",
    year: 2,
    gpa: 2.8,
    image: getImageUrl(17)
  },
  {
    id: 18,
    fullName: "Guljan Ergeshova",
    group: "CS-203",
    year: 2,
    gpa: 3.7,
    image: getImageUrl(18)
  },
  {
    id: 19,
    fullName: "Tilek Muktarov",
    group: "IT-101",
    year: 1,
    gpa: 3.0,
    image: getImageUrl(19)
  },
  {
    id: 20,
    fullName: "Asemgul Kudayberdieva",
    group: "IT-101",
    year: 1,
    gpa: 3.5,
    image: getImageUrl(20)
  }
];