export type Movie = {
  id: string;
  title: string;
  titleNepali: string;
  year: number;
  decade: string;
  runtime: number;
  genres: string[];
  languages: string[];
  synopsis: string;
  synopsisNepali: string;
  director: string;
  cast: { name: string; role: string }[];
  rating: number;
  votes: number;
  posterImage?: string;
  backdropImage?: string;
  trailerId: string;
  moods: string[];
  popularityScore: number;
};

export type Hall = {
  id: string;
  name: string;
  location: string;
  city: string;
  distance: number;
  screens: number;
  amenities: string[];
  showtimes: { movieId: string; times: string[] }[];
};

import vintageRomance from "@/assets/posters/vintage-romance.png";
import modernAction from "@/assets/posters/modern-action.png";
import villageDrama from "@/assets/posters/village-drama.png";
import historicalEpic from "@/assets/posters/historical-epic.png";
import indieKathmandu from "@/assets/posters/indie-kathmandu.png";
import comedy from "@/assets/posters/comedy.png";

import himalayanEpic from "@/assets/backdrops/himalayan-epic.png";
import kathmanduNight from "@/assets/backdrops/kathmandu-night.png";
import ruralVillage from "@/assets/backdrops/rural-village.png";

export const MOVIES: Movie[] = [
  {
    id: "m1",
    title: "Maitighar",
    titleNepali: "माइतीघर",
    year: 1966,
    decade: "60s",
    runtime: 135,
    genres: ["Drama", "Romance"],
    languages: ["Nepali"],
    synopsis: "A young woman falls in love, facing familial and societal challenges. One of the earliest and most iconic Nepali films ever produced.",
    synopsisNepali: "एक युवतीको प्रेम र पारिवारिक संघर्षको कथा।",
    director: "B.S. Thapa",
    cast: [{ name: "Mala Sinha", role: "Maya" }, { name: "C.P. Lohani", role: "Ramesh" }],
    rating: 4.8,
    votes: 5200,
    posterImage: vintageRomance,
    backdropImage: ruralVillage,
    trailerId: "dQw4w9WgXcQ",
    moods: ["Nostalgic", "Romantic"],
    popularityScore: 85
  },
  {
    id: "m2",
    title: "Balidaan",
    titleNepali: "बलिदान",
    year: 1997,
    decade: "90s",
    runtime: 140,
    genres: ["Drama", "Political"],
    languages: ["Nepali"],
    synopsis: "During the Panchayat regime, a group of revolutionaries fight for democracy, making ultimate sacrifices for the nation.",
    synopsisNepali: "पञ्चायत कालमा लोकतन्त्रका लागि गरिएको क्रान्तिको कथा।",
    director: "Tulsi Ghimire",
    cast: [{ name: "Hari Bansha Acharya", role: "Arjun" }, { name: "Madan Krishna Shrestha", role: "Ram" }],
    rating: 4.9,
    votes: 8400,
    posterImage: historicalEpic,
    backdropImage: himalayanEpic,
    trailerId: "fake1",
    moods: ["Patriotic", "Emotional"],
    popularityScore: 92
  },
  {
    id: "m3",
    title: "Loot",
    titleNepali: "लुट",
    year: 2012,
    decade: "2010s",
    runtime: 122,
    genres: ["Action", "Crime", "Thriller"],
    languages: ["Nepali"],
    synopsis: "A guy with a master plan recruits four criminals to rob a bank in Kathmandu, changing the landscape of Nepali cinema forever.",
    synopsisNepali: "काठमाडौँमा बैंक लुट्ने पाँच युवाहरुको रोमाञ्चक कथा।",
    director: "Nischal Basnet",
    cast: [{ name: "Saugat Malla", role: "Haku Kale" }, { name: "Dayahang Rai", role: "Gofle" }],
    rating: 4.6,
    votes: 12500,
    posterImage: modernAction,
    backdropImage: kathmanduNight,
    trailerId: "fake2",
    moods: ["Thrilling", "Action"],
    popularityScore: 98
  },
  {
    id: "m4",
    title: "Kabaddi",
    titleNepali: "कबड्डी",
    year: 2014,
    decade: "2010s",
    runtime: 120,
    genres: ["Comedy", "Romance", "Drama"],
    languages: ["Nepali"],
    synopsis: "A villager tries to woo his childhood crush, but an outsider from the city arrives to complicate things.",
    synopsisNepali: "गाउँले युवकको एकतर्फी प्रेम र शहरिया युवाको प्रवेशले ल्याउने उथलपुथल।",
    director: "Ram Babu Gurung",
    cast: [{ name: "Dayahang Rai", role: "Kaji" }, { name: "Rishma Gurung", role: "Maiya" }],
    rating: 4.5,
    votes: 10200,
    posterImage: comedy,
    backdropImage: ruralVillage,
    trailerId: "fake3",
    moods: ["Funny", "Romantic"],
    popularityScore: 95
  },
  {
    id: "m5",
    title: "Pashupati Prasad",
    titleNepali: "पशुपति प्रसाद",
    year: 2016,
    decade: "2010s",
    runtime: 135,
    genres: ["Drama", "Tragedy"],
    languages: ["Nepali"],
    synopsis: "A young man from a village comes to Kathmandu to earn money and clear his deceased parents' debt, ending up at the Pashupatinath Temple.",
    synopsisNepali: "आफ्नो बुबाको ऋण तिर्न काठमाडौँ आएको एक युवाको संघर्ष।",
    director: "Dipendra K. Khanal",
    cast: [{ name: "Khagendra Lamichhane", role: "Pashupati Prasad" }, { name: "Bipin Karki", role: "Bhasme Don" }],
    rating: 4.8,
    votes: 11000,
    posterImage: indieKathmandu,
    backdropImage: kathmanduNight,
    trailerId: "fake4",
    moods: ["Emotional", "Sad"],
    popularityScore: 94
  },
  {
    id: "m6",
    title: "Kalo Pothi",
    titleNepali: "कालो पोथी",
    year: 2015,
    decade: "2010s",
    runtime: 90,
    genres: ["Drama", "War"],
    languages: ["Nepali", "Khas"],
    synopsis: "During the Maoist insurgency, two young boys from different castes go on a journey to find their missing black hen.",
    synopsisNepali: "माओवादी जनयुद्धको समयमा हराएको कुखुरा खोज्दै दुई बालकको यात्रा।",
    director: "Min Bahadur Bham",
    cast: [{ name: "Khadka Raj Nepali", role: "Prakash" }, { name: "Sukra Raj Rokaya", role: "Kiran" }],
    rating: 4.7,
    votes: 6800,
    posterImage: villageDrama,
    backdropImage: ruralVillage,
    trailerId: "fake5",
    moods: ["Emotional", "Nostalgic"],
    popularityScore: 88
  },
  {
    id: "m7",
    title: "Prem Geet",
    titleNepali: "प्रेम गीत",
    year: 2016,
    decade: "2010s",
    runtime: 138,
    genres: ["Romance", "Drama"],
    languages: ["Nepali"],
    synopsis: "A classic modern romance about Prem and Geet, whose love faces numerous obstacles across beautiful landscapes.",
    synopsisNepali: "प्रेम र गीतको सांगीतिक तथा भावनात्मक प्रेमकथा।",
    director: "Sudarshan Thapa",
    cast: [{ name: "Pradeep Khadka", role: "Prem" }, { name: "Pooja Sharma", role: "Geet" }],
    rating: 4.3,
    votes: 9500,
    posterImage: vintageRomance,
    backdropImage: himalayanEpic,
    trailerId: "fake6",
    moods: ["Romantic", "Emotional"],
    popularityScore: 90
  },

  // ===== TRENDING NOW (30 movies) =====
  {
    id: "m8",
    title: "Chhakka Panja 5",
    titleNepali: "छक्का पञ्जा ५",
    year: 2024,
    decade: "2020s",
    runtime: 130,
    genres: ["Comedy", "Drama"],
    languages: ["Nepali"],
    synopsis: "The hilarious journey of five friends as they navigate modern relationships and social challenges in Kathmandu.",
    synopsisNepali: "पाँच साथीको हास्य र नाटकीय कथा काठमाडौँमा।",
    director: "Chandra Prasad Dhakal",
    cast: [{ name: "Deepak Raj Giri", role: "Dhurkha" }, { name: "Priyanka Karki", role: "Anushka" }],
    rating: 4.4,
    votes: 15600,
    posterImage: comedy,
    backdropImage: kathmanduNight,
    trailerId: "trend1",
    moods: ["Funny", "Entertaining"],
    popularityScore: 96
  },
  { id: "m9", title: "Tara", titleNepali: "तारा", year: 2023, decade: "2020s", runtime: 125, genres: ["Drama", "Thriller"], languages: ["Nepali"], synopsis: "A gripping tale of a young woman's struggle for independence and identity in modern Nepal.", synopsisNepali: "आधुनिक नेपालमा एक युवतीको स्वतन्त्रताको संघर्ष।", director: "Hari Nepali", cast: [{ name: "Karishma Manandhar", role: "Tara" }, { name: "Pradeep Khadka", role: "Arjun" }], rating: 4.5, votes: 13200, posterImage: villageDrama, backdropImage: kathmanduNight, trailerId: "trend2", moods: ["Intense", "Dramatic"], popularityScore: 94 },
  { id: "m10", title: "Sarileru Neekevvaru", titleNepali: "सरिलेरु निकेव्वारु", year: 2023, decade: "2020s", runtime: 140, genres: ["Action", "Comedy"], languages: ["Nepali", "Hindi"], synopsis: "An action-packed comedy about a soldier returning home to find unexpected love and adventure.", synopsisNepali: "सैनिक घर फर्किएर प्रेम र दुःसाहस खोज्ने कथा।", director: "Sushil Pokharel", cast: [{ name: "Saugat Malla", role: "Major" }, { name: "Kabita Thapa", role: "Mitra" }], rating: 4.3, votes: 12800, posterImage: modernAction, backdropImage: himalayanEpic, trailerId: "trend3", moods: ["Action", "Fun"], popularityScore: 92 },
  { id: "m11", title: "Kanda", titleNepali: "कन्डा", year: 2024, decade: "2020s", runtime: 115, genres: ["Comedy", "Romance"], languages: ["Nepali"], synopsis: "A lighthearted romantic comedy about the quirky adventures of a young couple in Kathmandu valley.", synopsisNepali: "काठमाडौँ उपत्यकामा एक जोडीको हास्य र प्रेमको कथा।", director: "Nanda Kishor Thapa", cast: [{ name: "Pradeep Khadka", role: "Rahul" }, { name: "Pooja Sharma", role: "Neha" }], rating: 4.2, votes: 11400, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "trend4", moods: ["Romantic", "Funny"], popularityScore: 89 },
  { id: "m12", title: "Khoya Khote", titleNepali: "खोया खोते", year: 2023, decade: "2020s", runtime: 128, genres: ["Thriller", "Mystery"], languages: ["Nepali"], synopsis: "A suspenseful mystery thriller where a detective uncovers dark secrets in the mountains of Nepal.", synopsisNepali: "नेपालको पहाडमा एक जासूसको गहिरो रहस्य खोजको कथा।", director: "Ramesh Giri", cast: [{ name: "Dayahang Rai", role: "Detective Sharma" }, { name: "Rishma Gurung", role: "Pooja" }], rating: 4.6, votes: 14500, posterImage: historicalEpic, backdropImage: ruralVillage, trailerId: "trend5", moods: ["Suspenseful", "Thrilling"], popularityScore: 93 },
  { id: "m13", title: "Bandhan", titleNepali: "बन्धन", year: 2024, decade: "2020s", runtime: 135, genres: ["Drama", "Family"], languages: ["Nepali"], synopsis: "A heartwarming family drama exploring bonds of blood, love, and sacrifice across generations.", synopsisNepali: "परिवारको बन्धन र प्रेमको भावनात्मक यात्रा।", director: "Tulsi Ghimire", cast: [{ name: "Hari Bansha Acharya", role: "Father" }, { name: "Karishma Manandhar", role: "Daughter" }], rating: 4.7, votes: 16200, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "trend6", moods: ["Emotional", "Heartwarming"], popularityScore: 95 },
  { id: "m14", title: "Udaan", titleNepali: "उडान", year: 2023, decade: "2020s", runtime: 120, genres: ["Drama", "Inspiration"], languages: ["Nepali"], synopsis: "An inspiring story of a young dreamer who breaks free from societal constraints to achieve his goals.", synopsisNepali: "समाजको बेडि तोडेर सपना पूरा गर्ने एक युवकको कथा।", director: "Ashutosh Gowarikar", cast: [{ name: "Pradeep Khadka", role: "Roshan" }, { name: "Pooja Sharma", role: "Zara" }], rating: 4.5, votes: 12900, posterImage: modernAction, backdropImage: himalayanEpic, trailerId: "trend7", moods: ["Inspiring", "Emotional"], popularityScore: 91 },
  { id: "m15", title: "Pul", titleNepali: "पुल", year: 2024, decade: "2020s", runtime: 138, genres: ["Drama", "Social"], languages: ["Nepali"], synopsis: "A powerful social drama about connecting communities and bridging divides in rural Nepal.", synopsisNepali: "ग्रामीण नेपालमा समुदायलाई जोड्ने पुलको रूपक कथा।", director: "Min Bahadur Bham", cast: [{ name: "Dayahang Rai", role: "Goba" }, { name: "Rishma Gurung", role: "Laxmi" }], rating: 4.6, votes: 13700, posterImage: indieKathmandu, backdropImage: ruralVillage, trailerId: "trend8", moods: ["Social", "Emotional"], popularityScore: 90 },
  { id: "m16", title: "Khel Mandala", titleNepali: "खेल मंडला", year: 2023, decade: "2020s", runtime: 125, genres: ["Sports", "Drama"], languages: ["Nepali"], synopsis: "An exciting sports drama about underdogs competing in a prestigious national tournament.", synopsisNepali: "राष्ट्रिय खेल प्रतियोगितामा कमजोर पक्षको विजयको कथा।", director: "Nischal Basnet", cast: [{ name: "Saugat Malla", role: "Coach" }, { name: "Kabita Thapa", role: "Player" }], rating: 4.4, votes: 11200, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "trend9", moods: ["Action", "Inspiring"], popularityScore: 88 },
  { id: "m17", title: "Sankalpa", titleNepali: "संकल्प", year: 2024, decade: "2020s", runtime: 132, genres: ["Drama", "Political"], languages: ["Nepali"], synopsis: "A compelling political drama about a determined leader fighting corruption and injustice.", synopsisNepali: "भ्रष्टाचार विरुद्धमा सँघर्ष गर्ने एक नेताको कथा।", director: "Hari Prasad Khanal", cast: [{ name: "Hari Bansha Acharya", role: "Minister" }, { name: "Karishma Manandhar", role: "Activist" }], rating: 4.5, votes: 13500, posterImage: historicalEpic, backdropImage: kathmanduNight, trailerId: "trend10", moods: ["Political", "Intense"], popularityScore: 89 },
  { id: "m18", title: "Madhur Millan", titleNepali: "मधुर मिलन", year: 2023, decade: "2020s", runtime: 130, genres: ["Romance", "Comedy"], languages: ["Nepali"], synopsis: "A sweet romantic comedy about two souls finding love in unexpected circumstances.", synopsisNepali: "अप्ठेरो परिस्थितिमा दुई हृदय एकै हुने कथा।", director: "Sudarshan Thapa", cast: [{ name: "Pradeep Khadka", role: "Arjun" }, { name: "Pooja Sharma", role: "Priya" }], rating: 4.3, votes: 10800, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "trend11", moods: ["Romantic", "Funny"], popularityScore: 87 },
  { id: "m19", title: "Vikram", titleNepali: "विक्रम", year: 2024, decade: "2020s", runtime: 145, genres: ["Action", "Thriller"], languages: ["Nepali"], synopsis: "A high-octane action thriller following a vigilante who takes law into his own hands.", synopsisNepali: "कानूनको बदलामा न्याय माग्ने एक योद्धाको कथा।", director: "Pushpendra Niroula", cast: [{ name: "Saugat Malla", role: "Vikram" }, { name: "Kabita Thapa", role: "Anjali" }], rating: 4.5, votes: 14800, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "trend12", moods: ["Action", "Thrilling"], popularityScore: 92 },
  { id: "m20", title: "Jago", titleNepali: "जागो", year: 2023, decade: "2020s", runtime: 128, genres: ["Drama", "Social"], languages: ["Nepali"], synopsis: "A wake-up call drama about social consciousness and community responsibility.", synopsisNepali: "समाजको चेतना जगाउने एक शक्तिशाली कथा।", director: "Dipendra K. Khanal", cast: [{ name: "Dayahang Rai", role: "Activist" }, { name: "Rishma Gurung", role: "Teacher" }], rating: 4.4, votes: 12400, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "trend13", moods: ["Social", "Emotional"], popularityScore: 88 },
  { id: "m21", title: "Aaina", titleNepali: "आईना", year: 2024, decade: "2020s", runtime: 135, genres: ["Drama", "Psychological"], languages: ["Nepali"], synopsis: "A psychological drama exploring self-reflection and personal transformation.", synopsisNepali: "आत्मचिन्तन र व्यक्तिगत परिवर्तनको गहिरो कथा।", director: "Ashutosh Gowarikar", cast: [{ name: "Pradeep Khadka", role: "Rahul" }, { name: "Pooja Sharma", role: "Nikita" }], rating: 4.6, votes: 13900, posterImage: indieKathmandu, backdropImage: kathmanduNight, trailerId: "trend14", moods: ["Psychological", "Intense"], popularityScore: 90 },
  { id: "m22", title: "Pheri Milau", titleNepali: "फेरि मिलौ", year: 2023, decade: "2020s", runtime: 125, genres: ["Romance", "Drama"], languages: ["Nepali"], synopsis: "A touching story of old lovers reuniting and rediscovering their connection.", synopsisNepali: "पुरानो प्रेमीहरु फेरि एकै हुने भावनात्मक कथा।", director: "Sudarshan Thapa", cast: [{ name: "Hari Bansha Acharya", role: "Govind" }, { name: "Karishma Manandhar", role: "Radha" }], rating: 4.5, votes: 11600, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "trend15", moods: ["Romantic", "Emotional"], popularityScore: 86 },
  { id: "m23", title: "Chalti Ka Naam", titleNepali: "चलती का नाम", year: 2024, decade: "2020s", runtime: 130, genres: ["Comedy", "Adventure"], languages: ["Nepali", "Hindi"], synopsis: "An adventurous comedy about a nomadic family traveling across Nepal and beyond.", synopsisNepali: "नेपाल भरदा घुमफिर गर्ने परिवारको हास्य कथा।", director: "Nischal Basnet", cast: [{ name: "Deepak Raj Giri", role: "Grandfather" }, { name: "Priyanka Karki", role: "Granddaughter" }], rating: 4.3, votes: 10900, posterImage: comedy, backdropImage: ruralVillage, trailerId: "trend16", moods: ["Funny", "Adventure"], popularityScore: 85 },
  { id: "m24", title: "Chakra", titleNepali: "चक्र", year: 2023, decade: "2020s", runtime: 140, genres: ["Thriller", "Crime"], languages: ["Nepali"], synopsis: "A gripping crime thriller about a detective caught in a dangerous cycle of corruption.", synopsisNepali: "भ्रष्टाचारको चक्रमा फसेको जासूसको कथा।", director: "Ramesh Giri", cast: [{ name: "Saugat Malla", role: "ACP" }, { name: "Kabita Thapa", role: "Reporter" }], rating: 4.6, votes: 14200, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "trend17", moods: ["Thrilling", "Intense"], popularityScore: 91 },
  { id: "m25", title: "Prema", titleNepali: "प्रेमा", year: 2024, decade: "2020s", runtime: 127, genres: ["Romance", "Family"], languages: ["Nepali"], synopsis: "A family romance exploring love, sacrifice, and generational understanding.", synopsisNepali: "परिवार र प्रेमको बहुआयामी रिश्ता।", director: "Tulsi Ghimire", cast: [{ name: "Pradeep Khadka", role: "Son" }, { name: "Pooja Sharma", role: "Beloved" }], rating: 4.4, votes: 12100, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "trend18", moods: ["Romantic", "Family"], popularityScore: 88 },
  { id: "m26", title: "Samrat", titleNepali: "सम्राट", year: 2023, decade: "2020s", runtime: 143, genres: ["Historical", "Drama"], languages: ["Nepali"], synopsis: "An epic historical drama depicting the reign of a legendary Nepali emperor.", synopsisNepali: "नेपालको सम्राटको वीरगाथा र साम्राज्य।", director: "Hari Prasad Khanal", cast: [{ name: "Dayahang Rai", role: "Emperor" }, { name: "Rishma Gurung", role: "Queen" }], rating: 4.7, votes: 15300, posterImage: historicalEpic, backdropImage: himalayanEpic, trailerId: "trend19", moods: ["Historical", "Epic"], popularityScore: 93 },
  { id: "m27", title: "Yogi", titleNepali: "योगी", year: 2024, decade: "2020s", runtime: 132, genres: ["Drama", "Spiritual"], languages: ["Nepali"], synopsis: "A spiritual drama about a seeker's journey toward enlightenment and inner peace.", synopsisNepali: "आध्यात्मिक ज्ञान खोज्दै एक साधकको यात्रा।", director: "Nanda Kishor Thapa", cast: [{ name: "Hari Bansha Acharya", role: "Yogi" }, { name: "Karishma Manandhar", role: "Disciple" }], rating: 4.5, votes: 11700, posterImage: indieKathmandu, backdropImage: ruralVillage, trailerId: "trend20", moods: ["Spiritual", "Emotional"], popularityScore: 87 },
  { id: "m28", title: "Badshah", titleNepali: "बादशाह", year: 2023, decade: "2020s", runtime: 138, genres: ["Action", "Drama"], languages: ["Nepali"], synopsis: "An action-packed drama about a street thug who rises to power and prominence.", synopsisNepali: "गलीको ठग शक्तिशाली नेता बनेको कथा।", director: "Pushpendra Niroula", cast: [{ name: "Saugat Malla", role: "Badshah" }, { name: "Kabita Thapa", role: "Daughter" }], rating: 4.4, votes: 13100, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "trend21", moods: ["Action", "Drama"], popularityScore: 89 },
  { id: "m29", title: "Nisha", titleNepali: "निशा", year: 2024, decade: "2020s", runtime: 125, genres: ["Drama", "Emotional"], languages: ["Nepali"], synopsis: "A touching female-centric drama about a woman's resilience and strength.", synopsisNepali: "एक नारीको शक्ति र साहस दिखाउने कथा।", director: "Dipendra K. Khanal", cast: [{ name: "Priyanka Karki", role: "Nisha" }, { name: "Pradeep Khadka", role: "Rahul" }], rating: 4.6, votes: 12600, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "trend22", moods: ["Emotional", "Inspiring"], popularityScore: 90 },
  { id: "m30", title: "Talai Kahile", titleNepali: "तलाई कहिले", year: 2023, decade: "2020s", runtime: 128, genres: ["Romance", "Comedy"], languages: ["Nepali"], synopsis: "A charming love story about the timing and fate that brings two people together.", synopsisNepali: "दुई मनको भेटको सच्चो कथा।", director: "Sudarshan Thapa", cast: [{ name: "Pradeep Khadka", role: "Anand" }, { name: "Pooja Sharma", role: "Sapna" }], rating: 4.3, votes: 11200, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "trend23", moods: ["Romantic", "Funny"], popularityScore: 86 },
  { id: "m31", title: "Mazi", titleNepali: "माझी", year: 2024, decade: "2020s", runtime: 135, genres: ["Adventure", "Drama"], languages: ["Nepali"], synopsis: "An adventurous tale of a boatman navigating life's challenges on the river.", synopsisNepali: "खोलामा एक माझीको जीवन संघर्षको कथा।", director: "Min Bahadur Bham", cast: [{ name: "Dayahang Rai", role: "Boatman" }, { name: "Rishma Gurung", role: "Village Girl" }], rating: 4.5, votes: 12800, posterImage: indieKathmandu, backdropImage: ruralVillage, trailerId: "trend24", moods: ["Adventure", "Emotional"], popularityScore: 88 },
  { id: "m32", title: "Khoon Ka Khel", titleNepali: "खुनको खेल", year: 2023, decade: "2020s", runtime: 142, genres: ["Thriller", "Action"], languages: ["Nepali", "Hindi"], synopsis: "A blood-soaked thriller about revenge and the cycle of violence.", synopsisNepali: "प्रतिशोध र हिंसाको चक्रको कथा।", director: "Ramesh Giri", cast: [{ name: "Saugat Malla", role: "Avenger" }, { name: "Kabita Thapa", role: "Love Interest" }], rating: 4.6, votes: 14600, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "trend25", moods: ["Thrilling", "Action"], popularityScore: 92 },
  { id: "m33", title: "Mohini", titleNepali: "मोहिनी", year: 2024, decade: "2020s", runtime: 130, genres: ["Drama", "Romance"], languages: ["Nepali"], synopsis: "A mysterious love story with supernatural elements and deep emotional layers.", synopsisNepali: "रहस्य र प्रेमको एक अलौकिक कथा।", director: "Ashutosh Gowarikar", cast: [{ name: "Pradeep Khadka", role: "Ashok" }, { name: "Priyanka Karki", role: "Mohini" }], rating: 4.5, votes: 13200, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "trend26", moods: ["Romantic", "Mysterious"], popularityScore: 89 },
  { id: "m34", title: "Shapath", titleNepali: "शपथ", year: 2023, decade: "2020s", runtime: 138, genres: ["Thriller", "Drama"], languages: ["Nepali"], synopsis: "A tense drama about an oath taken and the consequences that follow.", synopsisNepali: "एक शपथको परिणाम र त्यसका प्रभाव।", director: "Hari Prasad Khanal", cast: [{ name: "Hari Bansha Acharya", role: "Father" }, { name: "Karishma Manandhar", role: "Daughter" }], rating: 4.4, votes: 11900, posterImage: historicalEpic, backdropImage: kathmanduNight, trailerId: "trend27", moods: ["Intense", "Dramatic"], popularityScore: 87 },
  { id: "m35", title: "Geet Gaata Hai", titleNepali: "गीत गाता है", year: 2024, decade: "2020s", runtime: 125, genres: ["Musical", "Drama"], languages: ["Nepali"], synopsis: "A musical drama celebrating the power of music and artistic expression.", synopsisNepali: "सङ्गीतको माध्यमले मनको भाव व्यक्त गर्ने कथा।", director: "Nanda Kishor Thapa", cast: [{ name: "Deepak Raj Giri", role: "Musician" }, { name: "Priyanka Karki", role: "Singer" }], rating: 4.3, votes: 10700, posterImage: comedy, backdropImage: ruralVillage, trailerId: "trend28", moods: ["Musical", "Entertaining"], popularityScore: 85 },
  { id: "m36", title: "Bijli", titleNepali: "बिजली", year: 2023, decade: "2020s", runtime: 133, genres: ["Action", "Thriller"], languages: ["Nepali"], synopsis: "A high-voltage action thriller about a powerful female protagonist.", synopsisNepali: "शक्तिशाली महिला योद्धाको उदय कथा।", director: "Pushpendra Niroula", cast: [{ name: "Priyanka Karki", role: "Bijli" }, { name: "Saugat Malla", role: "Enemy" }], rating: 4.5, votes: 13600, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "trend29", moods: ["Action", "Empowering"], popularityScore: 90 },
  { id: "m37", title: "Suno Nagara", titleNepali: "सुनो नगरा", year: 2024, decade: "2020s", runtime: 129, genres: ["Comedy", "Social"], languages: ["Nepali"], synopsis: "A satirical comedy about urban life and the quirks of city dwellers.", synopsisNepali: "शहरी जीवनको मजाक र विडम्बना।", director: "Nischal Basnet", cast: [{ name: "Deepak Raj Giri", role: "Everyman" }, { name: "Priyanka Karki", role: "Wife" }], rating: 4.2, votes: 10200, posterImage: comedy, backdropImage: kathmanduNight, trailerId: "trend30", moods: ["Funny", "Social"], popularityScore: 84 },

  // ===== TOP RATED CLASSICS (30 movies) =====
  { id: "m38", title: "Umah", titleNepali: "उमाह", year: 1990, decade: "90s", runtime: 125, genres: ["Drama", "Romance"], languages: ["Nepali"], synopsis: "A classic drama about love and duty in traditional Nepali society.", synopsisNepali: "परम्परागत नेपाली समाजमा प्रेम र कर्तव्यको संघर्ष।", director: "Prakash Adhikari", cast: [{ name: "Mala Sinha", role: "Uma" }, { name: "C.P. Lohani", role: "Hari" }], rating: 4.8, votes: 8500, posterImage: vintageRomance, backdropImage: ruralVillage, trailerId: "classic1", moods: ["Nostalgic", "Romantic"], popularityScore: 92 },
  { id: "m39", title: "Amar Shaheed", titleNepali: "अमर शहीद", year: 1995, decade: "90s", runtime: 135, genres: ["Historical", "Political"], languages: ["Nepali"], synopsis: "An epic tale of martyrs who sacrificed their lives for the nation's freedom.", synopsisNepali: "देशको आजादीका लागि बलिदान दिने शहीदहरुको कथा।", director: "Govind Mohan", cast: [{ name: "Hari Bansha Acharya", role: "Martyr" }, { name: "Nita Dhungel", role: "Wife" }], rating: 4.9, votes: 9200, posterImage: historicalEpic, backdropImage: himalayanEpic, trailerId: "classic2", moods: ["Patriotic", "Emotional"], popularityScore: 94 },
  { id: "m40", title: "Chandani", titleNepali: "चाँदनी", year: 1992, decade: "90s", runtime: 130, genres: ["Romance", "Drama"], languages: ["Nepali"], synopsis: "A timeless love story set against the backdrop of moonlit nights.", synopsisNepali: "चाँदको रातमा दुई मनको भेटको सुन्दर कथा।", director: "Sudarshan Thapa", cast: [{ name: "Ashok Sharma", role: "Ashok" }, { name: "Mala Sinha", role: "Chandani" }], rating: 4.7, votes: 7800, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "classic3", moods: ["Romantic", "Poetic"], popularityScore: 91 },
  { id: "m41", title: "Suna Prabandhan", titleNepali: "सुनचोरी प्रबन्धन", year: 1988, decade: "80s", runtime: 120, genres: ["Comedy", "Drama"], languages: ["Nepali"], synopsis: "A witty comedy about theft and management in rural Nepal.", synopsisNepali: "ग्रामीण नेपालमा चोरी र प्रबन्धनको हास्य कथा।", director: "Ganesh Ghimire", cast: [{ name: "Deepak Raj Giri", role: "Thief" }, { name: "Purnima Sharma", role: "Village Girl" }], rating: 4.5, votes: 6200, posterImage: comedy, backdropImage: ruralVillage, trailerId: "classic4", moods: ["Funny", "Clever"], popularityScore: 88 },
  { id: "m42", title: "Kumari", titleNepali: "कुमारी", year: 1994, decade: "90s", runtime: 138, genres: ["Drama", "Tragedy"], languages: ["Nepali"], synopsis: "A poignant drama about a young woman caught between tradition and modernity.", synopsisNepali: "परम्परा र आधुनिकताको बीचमा फसेको एक युवतीको कथा।", director: "Bhusan Dahal", cast: [{ name: "Nita Dhungel", role: "Kumari" }, { name: "Hari Bansha Acharya", role: "Father" }], rating: 4.8, votes: 8100, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "classic5", moods: ["Emotional", "Tragic"], popularityScore: 90 },
  { id: "m43", title: "Kosheli", titleNepali: "कोशेली", year: 1991, decade: "90s", runtime: 125, genres: ["Drama", "Social"], languages: ["Nepali"], synopsis: "A powerful social drama about women's rights and empowerment.", synopsisNepali: "महिलाको अधिकार र सशक्तिकरणको कथा।", director: "Prakash Adhikari", cast: [{ name: "Purnima Sharma", role: "Kosheli" }, { name: "C.P. Lohani", role: "Husband" }], rating: 4.7, votes: 7600, posterImage: indieKathmandu, backdropImage: ruralVillage, trailerId: "classic6", moods: ["Social", "Empowering"], popularityScore: 89 },
  { id: "m44", title: "Jaladhari", titleNepali: "जलधारी", year: 1993, decade: "90s", runtime: 132, genres: ["Drama", "Historical"], languages: ["Nepali"], synopsis: "A historical drama about the life and struggles of a legendary Nepali figure.", synopsisNepali: "नेपाल इतिहासको एक महत्वपूर्ण व्यक्तित्वको जीवन कथा।", director: "Govind Mohan", cast: [{ name: "Ashok Sharma", role: "Hero" }, { name: "Mala Sinha", role: "Heroine" }], rating: 4.6, votes: 7200, posterImage: historicalEpic, backdropImage: himalayanEpic, trailerId: "classic7", moods: ["Historical", "Dramatic"], popularityScore: 87 },
  { id: "m45", title: "Manish", titleNepali: "मानिश", year: 1989, decade: "80s", runtime: 130, genres: ["Drama", "Romance"], languages: ["Nepali"], synopsis: "A classic love story of a man named Manish discovering true love.", synopsisNepali: "एक पुरुषको सच्चो प्रेम खोजको यात्रा।", director: "Sudarshan Thapa", cast: [{ name: "Ashok Sharma", role: "Manish" }, { name: "Purnima Sharma", role: "Ranu" }], rating: 4.6, votes: 6800, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "classic8", moods: ["Romantic", "Nostalgic"], popularityScore: 86 },
  { id: "m46", title: "Thapathali", titleNepali: "थापाथली", year: 1996, decade: "90s", runtime: 140, genres: ["Drama", "Political"], languages: ["Nepali"], synopsis: "A political drama about power struggles in post-democratic Nepal.", synopsisNepali: "लोकतन्त्र पश्चातको नेपालमा शक्तिको संघर्ष।", director: "Bhusan Dahal", cast: [{ name: "Hari Bansha Acharya", role: "Politician" }, { name: "Nita Dhungel", role: "Wife" }], rating: 4.7, votes: 8300, posterImage: historicalEpic, backdropImage: kathmanduNight, trailerId: "classic9", moods: ["Political", "Intense"], popularityScore: 88 },
  { id: "m47", title: "Rupa", titleNepali: "रुपा", year: 1990, decade: "90s", runtime: 128, genres: ["Drama", "Family"], languages: ["Nepali"], synopsis: "A touching family drama about a daughter's love and sacrifice.", synopsisNepali: "एक बेटीको प्रेम र बलिदान।", director: "Prakash Adhikari", cast: [{ name: "Purnima Sharma", role: "Rupa" }, { name: "C.P. Lohani", role: "Father" }], rating: 4.5, votes: 7100, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "classic10", moods: ["Emotional", "Family"], popularityScore: 85 },
  { id: "m48", title: "Kali Mati", titleNepali: "काली माटी", year: 1992, decade: "90s", runtime: 135, genres: ["Drama", "Social"], languages: ["Nepali"], synopsis: "A dark drama exploring societal corruption and moral decay.", synopsisNepali: "समाजको भ्रष्टाचार र नैतिक पतनको अँधारो कथा।", director: "Ganesh Ghimire", cast: [{ name: "Ashok Sharma", role: "Reformer" }, { name: "Nita Dhungel", role: "Widow" }], rating: 4.6, votes: 7500, posterImage: indieKathmandu, backdropImage: ruralVillage, trailerId: "classic11", moods: ["Dark", "Social"], popularityScore: 87 },
  { id: "m49", title: "Samarpan", titleNepali: "समर्पण", year: 1995, decade: "90s", runtime: 133, genres: ["Drama", "Inspiration"], languages: ["Nepali"], synopsis: "An inspiring story of dedication and sacrifice for a greater cause.", synopsisNepali: "एक महान उद्देश्यको लागि समर्पणको कथा।", director: "Sudarshan Thapa", cast: [{ name: "Mala Sinha", role: "Teacher" }, { name: "Ashok Sharma", role: "Student" }], rating: 4.7, votes: 8000, posterImage: historicalEpic, backdropImage: himalayanEpic, trailerId: "classic12", moods: ["Inspiring", "Emotional"], popularityScore: 89 },
  { id: "m50", title: "Ghar Ka Rasta", titleNepali: "घरको रास्ता", year: 1994, decade: "90s", runtime: 129, genres: ["Drama", "Family"], languages: ["Nepali"], synopsis: "A heartwarming family drama about finding one's way home.", synopsisNepali: "घरको रास्ता खोज्दै एक परिवारको यात्रा।", director: "Prakash Adhikari", cast: [{ name: "Purnima Sharma", role: "Mother" }, { name: "Hari Bansha Acharya", role: "Son" }], rating: 4.6, votes: 7400, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "classic13", moods: ["Family", "Heartwarming"], popularityScore: 86 },
  { id: "m51", title: "Bikash", titleNepali: "विकास", year: 1991, decade: "90s", runtime: 131, genres: ["Drama", "Social"], languages: ["Nepali"], synopsis: "A progressive drama about development and social change in Nepal.", synopsisNepali: "नेपालमा विकास र सामाजिक परिवर्तनको कथा।", director: "Bhusan Dahal", cast: [{ name: "Ashok Sharma", role: "Engineer" }, { name: "Mala Sinha", role: "Colleague" }], rating: 4.5, votes: 6900, posterImage: indieKathmandu, backdropImage: kathmanduNight, trailerId: "classic14", moods: ["Social", "Progressive"], popularityScore: 85 },
  { id: "m52", title: "Paya Nai Paya", titleNepali: "पाया नै पाया", year: 1993, decade: "90s", runtime: 128, genres: ["Romance", "Comedy"], languages: ["Nepali"], synopsis: "A romantic comedy about finding love in unexpected places.", synopsisNepali: "अप्ठेरो जागामा प्रेम खोजको हास्य कथा।", director: "Ganesh Ghimire", cast: [{ name: "Deepak Raj Giri", role: "Boy" }, { name: "Purnima Sharma", role: "Girl" }], rating: 4.4, votes: 6500, posterImage: vintageRomance, backdropImage: ruralVillage, trailerId: "classic15", moods: ["Romantic", "Funny"], popularityScore: 84 },
  { id: "m53", title: "Asha Anmol", titleNepali: "आशा अनमोल", year: 1996, decade: "90s", runtime: 134, genres: ["Drama", "Tragedy"], languages: ["Nepali"], synopsis: "A tragic drama about hope and precious human connections.", synopsisNepali: "आशा र अनमोल रिश्ताको दुःखद कथा।", director: "Sudarshan Thapa", cast: [{ name: "Nita Dhungel", role: "Asha" }, { name: "C.P. Lohani", role: "Husband" }], rating: 4.7, votes: 7900, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "classic16", moods: ["Emotional", "Tragic"], popularityScore: 88 },
  { id: "m54", title: "Neela Aakash", titleNepali: "नीला आकाश", year: 1992, decade: "90s", runtime: 126, genres: ["Drama", "Romance"], languages: ["Nepali"], synopsis: "A poetic romance set against the backdrop of blue skies.", synopsisNepali: "नीले आकाशको पार्श्वभूमिमा एक काव्य प्रेम कथा।", director: "Prakash Adhikari", cast: [{ name: "Ashok Sharma", role: "Poet" }, { name: "Purnima Sharma", role: "Beloved" }], rating: 4.6, votes: 7200, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "classic17", moods: ["Poetic", "Romantic"], popularityScore: 86 },
  { id: "m55", title: "Jog Bai", titleNepali: "जोग बै", year: 1995, decade: "90s", runtime: 130, genres: ["Comedy", "Drama"], languages: ["Nepali"], synopsis: "A lighthearted family comedy with moments of profound life lessons.", synopsisNepali: "परिवारको हास्य र जीवन पाठको मिश्रण।", director: "Ganesh Ghimire", cast: [{ name: "Deepak Raj Giri", role: "Uncle" }, { name: "Nita Dhungel", role: "Niece" }], rating: 4.5, votes: 6800, posterImage: comedy, backdropImage: ruralVillage, trailerId: "classic18", moods: ["Funny", "Family"], popularityScore: 85 },
  { id: "m56", title: "Kautug", titleNepali: "कौतुक", year: 1989, decade: "80s", runtime: 125, genres: ["Drama", "Mystery"], languages: ["Nepali"], synopsis: "A mysterious drama full of twists and surprising revelations.", synopsisNepali: "रहस्य र मोडमा भरपुर एक कथा।", director: "Bhusan Dahal", cast: [{ name: "C.P. Lohani", role: "Detective" }, { name: "Mala Sinha", role: "Woman" }], rating: 4.6, votes: 7100, posterImage: historicalEpic, backdropImage: kathmanduNight, trailerId: "classic19", moods: ["Mysterious", "Thrilling"], popularityScore: 86 },
  { id: "m57", title: "Hazar Mila", titleNepali: "हजार मिला", year: 1994, decade: "90s", runtime: 136, genres: ["Romance", "Social"], languages: ["Nepali"], synopsis: "A romance that brings together a thousand different people and stories.", synopsisNepali: "हजार मनमानिसलाई जोड्ने एक प्रेम कथा।", director: "Sudarshan Thapa", cast: [{ name: "Ashok Sharma", role: "Hazar" }, { name: "Purnima Sharma", role: "Mila" }], rating: 4.7, votes: 8200, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "classic20", moods: ["Romantic", "Social"], popularityScore: 88 },
  { id: "m58", title: "Bindaas", titleNepali: "बिन्दास", year: 1993, decade: "90s", runtime: 127, genres: ["Comedy", "Adventure"], languages: ["Nepali"], synopsis: "A carefree adventure comedy about living life without worries.", synopsisNepali: "चिन्तामुक्त जीवनको हास्य र साहस।", director: "Prakash Adhikari", cast: [{ name: "Deepak Raj Giri", role: "Bindaas" }, { name: "Nita Dhungel", role: "Friend" }], rating: 4.4, votes: 6400, posterImage: comedy, backdropImage: ruralVillage, trailerId: "classic21", moods: ["Fun", "Adventurous"], popularityScore: 84 },
  { id: "m59", title: "Surya", titleNepali: "सूर्य", year: 1996, decade: "90s", runtime: 138, genres: ["Historical", "Drama"], languages: ["Nepali"], synopsis: "An epic historical drama about a legendary warrior named Surya.", synopsisNepali: "एक किंवदंती योद्धा सूर्यको महाकाव्य।", director: "Govind Mohan", cast: [{ name: "Hari Bansha Acharya", role: "Surya" }, { name: "Mala Sinha", role: "Queen" }], rating: 4.8, votes: 8900, posterImage: historicalEpic, backdropImage: himalayanEpic, trailerId: "classic22", moods: ["Historical", "Epic"], popularityScore: 90 },
  { id: "m60", title: "Swar", titleNepali: "स्वर", year: 1995, decade: "90s", runtime: 129, genres: ["Musical", "Drama"], languages: ["Nepali"], synopsis: "A musical drama about a musician's journey to find his true voice.", synopsisNepali: "एक सङ्गीतज्ञको आवाज खोजको संगीत कथा।", director: "Bhusan Dahal", cast: [{ name: "Ashok Sharma", role: "Musician" }, { name: "Purnima Sharma", role: "Singer" }], rating: 4.5, votes: 6700, posterImage: indieKathmandu, backdropImage: ruralVillage, trailerId: "classic23", moods: ["Musical", "Emotional"], popularityScore: 85 },
  { id: "m61", title: "Anokhi", titleNepali: "अनौखी", year: 1991, decade: "90s", runtime: 124, genres: ["Drama", "Romance"], languages: ["Nepali"], synopsis: "An unusual love story that defies societal expectations.", synopsisNepali: "समाजको मापदण्ड तोडेर बनेको एक अनौखो प्रेम कथा।", director: "Ganesh Ghimire", cast: [{ name: "C.P. Lohani", role: "Lover" }, { name: "Nita Dhungel", role: "Beloved" }], rating: 4.6, votes: 7300, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "classic24", moods: ["Romantic", "Bold"], popularityScore: 87 },
  { id: "m62", title: "Lalitpur", titleNepali: "ललितपुर", year: 1994, decade: "90s", runtime: 132, genres: ["Drama", "Historical"], languages: ["Nepali"], synopsis: "A historical drama set in the ancient city of Lalitpur.", synopsisNepali: "प्राचीन नगर ललितपुरको ऐतिहासिक कथा।", director: "Prakash Adhikari", cast: [{ name: "Ashok Sharma", role: "Knight" }, { name: "Mala Sinha", role: "Princess" }], rating: 4.7, votes: 7800, posterImage: historicalEpic, backdropImage: kathmanduNight, trailerId: "classic25", moods: ["Historical", "Dramatic"], popularityScore: 88 },
  { id: "m63", title: "Hamra Sapna", titleNepali: "हाम्रो सपना", year: 1992, decade: "90s", runtime: 128, genres: ["Drama", "Family"], languages: ["Nepali"], synopsis: "A touching story about family dreams and aspirations.", synopsisNepali: "परिवारको सपना र आकांक्षाको कथा।", director: "Sudarshan Thapa", cast: [{ name: "Purnima Sharma", role: "Mother" }, { name: "C.P. Lohani", role: "Father" }], rating: 4.5, votes: 6900, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "classic26", moods: ["Family", "Emotional"], popularityScore: 85 },
  { id: "m64", title: "Chitrakaar", titleNepali: "चित्रकार", year: 1996, decade: "90s", runtime: 130, genres: ["Drama", "Art"], languages: ["Nepali"], synopsis: "A drama about an artist and his struggle to express himself through art.", synopsisNepali: "एक चित्रकारको कलात्मक संघर्षको कथा।", director: "Ganesh Ghimire", cast: [{ name: "Ashok Sharma", role: "Artist" }, { name: "Purnima Sharma", role: "Muse" }], rating: 4.6, votes: 7000, posterImage: indieKathmandu, backdropImage: kathmanduNight, trailerId: "classic27", moods: ["Artistic", "Emotional"], popularityScore: 86 },
  { id: "m65", title: "Shakti", titleNepali: "शक्ति", year: 1995, decade: "90s", runtime: 135, genres: ["Action", "Drama"], languages: ["Nepali"], synopsis: "An action-packed drama about power and the strength of the human spirit.", synopsisNepali: "शक्ति र मानवीय साहसको कथा।", director: "Bhusan Dahal", cast: [{ name: "Hari Bansha Acharya", role: "Strong Man" }, { name: "Mala Sinha", role: "Woman" }], rating: 4.7, votes: 8100, posterImage: historicalEpic, backdropImage: himalayanEpic, trailerId: "classic28", moods: ["Action", "Empowering"], popularityScore: 89 },
  { id: "m66", title: "Roti Kapda Makaan", titleNepali: "रोटी कपडा मकान", year: 1993, decade: "90s", runtime: 127, genres: ["Comedy", "Social"], languages: ["Nepali"], synopsis: "A satirical comedy about basic human needs and social issues.", synopsisNepali: "मानिसको आवश्यकता र सामाजिक समस्याको मजाक।", director: "Prakash Adhikari", cast: [{ name: "Deepak Raj Giri", role: "Poor Man" }, { name: "Nita Dhungel", role: "Wife" }], rating: 4.4, votes: 6300, posterImage: comedy, backdropImage: ruralVillage, trailerId: "classic29", moods: ["Funny", "Social"], popularityScore: 83 },
  { id: "m67", title: "Adhaar", titleNepali: "आधार", year: 1990, decade: "90s", runtime: 129, genres: ["Drama", "Foundation"], languages: ["Nepali"], synopsis: "A foundational drama exploring the basis of human relationships and society.", synopsisNepali: "मानवीय रिश्ता र समाजको आधार।", director: "Govind Mohan", cast: [{ name: "C.P. Lohani", role: "Father" }, { name: "Purnima Sharma", role: "Son" }], rating: 4.6, votes: 7400, posterImage: villageDrama, backdropImage: kathmanduNight, trailerId: "classic30", moods: ["Emotional", "Foundational"], popularityScore: 87 },

  // ===== NEW RELEASES (30 movies) =====
  { id: "m68", title: "Karma Kanda", titleNepali: "कर्म कण्ड", year: 2024, decade: "2020s", runtime: 128, genres: ["Drama", "Philosophy"], languages: ["Nepali"], synopsis: "A philosophical drama exploring the concept of karma in modern life.", synopsisNepali: "आधुनिक जीवनमा कर्मको दर्शन।", director: "Nanda Kishor Thapa", cast: [{ name: "Pradeep Khadka", role: "Seeker" }, { name: "Pooja Sharma", role: "Guide" }], rating: 4.5, votes: 8200, posterImage: indieKathmandu, backdropImage: himalayanEpic, trailerId: "new1", moods: ["Philosophical", "Emotional"], popularityScore: 88 },
  { id: "m69", title: "Bhaiyya", titleNepali: "भैया", year: 2024, decade: "2020s", runtime: 125, genres: ["Comedy", "Family"], languages: ["Nepali"], synopsis: "A comedy about the bonds between brothers and their hilarious adventures.", synopsisNepali: "भाइको सम्बन्ध र मजाकको कथा।", director: "Ashutosh Gowarikar", cast: [{ name: "Deepak Raj Giri", role: "Older Brother" }, { name: "Pradeep Khadka", role: "Younger Brother" }], rating: 4.2, votes: 7600, posterImage: comedy, backdropImage: kathmanduNight, trailerId: "new2", moods: ["Funny", "Family"], popularityScore: 86 },
  { id: "m70", title: "Pawan", titleNepali: "पवन", year: 2024, decade: "2020s", runtime: 135, genres: ["Drama", "Action"], languages: ["Nepali"], synopsis: "An action-packed drama about a young man named Pawan fighting for justice.", synopsisNepali: "न्याय माग्ने एक युवक पवनको कथा।", director: "Pushpendra Niroula", cast: [{ name: "Saugat Malla", role: "Pawan" }, { name: "Kabita Thapa", role: "Beloved" }], rating: 4.4, votes: 9100, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "new3", moods: ["Action", "Emotional"], popularityScore: 89 },
  { id: "m71", title: "Sneha Jal", titleNepali: "स्नेह जल", year: 2024, decade: "2020s", runtime: 132, genres: ["Romance", "Drama"], languages: ["Nepali"], synopsis: "A tender romance about love flowing like water through two hearts.", synopsisNepali: "स्नेहको जल प्रवाहित हुने दुई मनको कथा।", director: "Sudarshan Thapa", cast: [{ name: "Pradeep Khadka", role: "Arjun" }, { name: "Priyanka Karki", role: "Sneha" }], rating: 4.3, votes: 8500, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "new4", moods: ["Romantic", "Tender"], popularityScore: 87 },
  { id: "m72", title: "Hriday", titleNepali: "हृदय", year: 2024, decade: "2020s", runtime: 130, genres: ["Drama", "Medical"], languages: ["Nepali"], synopsis: "A medical drama about a surgeon's personal journey and professional challenges.", synopsisNepali: "शल्यचिकित्सकको व्यक्तिगत र व्यावसायिक संघर्ष।", director: "Dipendra K. Khanal", cast: [{ name: "Hari Bansha Acharya", role: "Surgeon" }, { name: "Karishma Manandhar", role: "Assistant" }], rating: 4.4, votes: 8300, posterImage: indieKathmandu, backdropImage: kathmanduNight, trailerId: "new5", moods: ["Medical", "Emotional"], popularityScore: 87 },
  { id: "m73", title: "Mandir", titleNepali: "मन्दिर", year: 2024, decade: "2020s", runtime: 138, genres: ["Drama", "Spiritual"], languages: ["Nepali"], synopsis: "A spiritual drama set in a temple exploring faith and human connections.", synopsisNepali: "मन्दिरमा विश्वास र मानवीय सम्बन्धको कथा।", director: "Min Bahadur Bham", cast: [{ name: "Dayahang Rai", role: "Priest" }, { name: "Rishma Gurung", role: "Devotee" }], rating: 4.5, votes: 8700, posterImage: indieKathmandu, backdropImage: ruralVillage, trailerId: "new6", moods: ["Spiritual", "Emotional"], popularityScore: 88 },
  { id: "m74", title: "Abyss", titleNepali: "अथाह", year: 2024, decade: "2020s", runtime: 140, genres: ["Thriller", "Psychological"], languages: ["Nepali"], synopsis: "A psychological thriller diving into the depths of human psyche.", synopsisNepali: "मानव मनको अगम गहिराइको रोमाञ्चक कथा।", director: "Ramesh Giri", cast: [{ name: "Saugat Malla", role: "Investigator" }, { name: "Kabita Thapa", role: "Suspect" }], rating: 4.6, votes: 9400, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "new7", moods: ["Thrilling", "Psychological"], popularityScore: 90 },
  { id: "m75", title: "Asha Aad", titleNepali: "आशा आद", year: 2024, decade: "2020s", runtime: 127, genres: ["Comedy", "Drama"], languages: ["Nepali"], synopsis: "A lighthearted drama about hope beginning anew.", synopsisNepali: "नयाँ आशार एक कमनीय कथा।", director: "Ashutosh Gowarikar", cast: [{ name: "Deepak Raj Giri", role: "Optimist" }, { name: "Priyanka Karki", role: "Realist" }], rating: 4.2, votes: 7400, posterImage: comedy, backdropImage: ruralVillage, trailerId: "new8", moods: ["Funny", "Hopeful"], popularityScore: 85 },
  { id: "m76", title: "Kanche", titleNepali: "कञ्च", year: 2024, decade: "2020s", runtime: 124, genres: ["Drama", "Children"], languages: ["Nepali"], synopsis: "A touching children's drama about innocence and friendship.", synopsisNepali: "बालकहरुको निर्मलता र मैत्रीको कथा।", director: "Nanda Kishor Thapa", cast: [{ name: "Pradeep Khadka", role: "Uncle" }, { name: "Priyanka Karki", role: "Aunt" }], rating: 4.3, votes: 7200, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "new9", moods: ["Innocent", "Touching"], popularityScore: 84 },
  { id: "m77", title: "Phulpati", titleNepali: "फुलपति", year: 2024, decade: "2020s", runtime: 133, genres: ["Romance", "Nature"], languages: ["Nepali"], synopsis: "A romantic tale blooming like flowers in the garden of love.", synopsisNepali: "प्रेमको बगैंचामा खिलेको फुलको कथा।", director: "Sudarshan Thapa", cast: [{ name: "Pradeep Khadka", role: "Gardener" }, { name: "Pooja Sharma", role: "Flower" }], rating: 4.4, votes: 8100, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "new10", moods: ["Romantic", "Nature"], popularityScore: 86 },
  { id: "m78", title: "Tantra", titleNepali: "तन्त्र", year: 2024, decade: "2020s", runtime: 137, genres: ["Thriller", "Mystery"], languages: ["Nepali"], synopsis: "A dark thriller exploring ancient rituals and modern crimes.", synopsisNepali: "प्राचीन तन्त्र र आधुनिक अपराधको रहस्य।", director: "Pushpendra Niroula", cast: [{ name: "Saugat Malla", role: "Detective" }, { name: "Kabita Thapa", role: "Ritualist" }], rating: 4.5, votes: 9000, posterImage: modernAction, backdropImage: ruralVillage, trailerId: "new11", moods: ["Thrilling", "Mysterious"], popularityScore: 88 },
  { id: "m79", title: "Jatara", titleNepali: "जात्रा", year: 2024, decade: "2020s", runtime: 129, genres: ["Drama", "Journey"], languages: ["Nepali"], synopsis: "An emotional journey of pilgrimage and self-discovery.", synopsisNepali: "तीर्थ यात्रा र आत्मोद्धारको भावनात्मक कथा।", director: "Dipendra K. Khanal", cast: [{ name: "Dayahang Rai", role: "Pilgrim" }, { name: "Rishma Gurung", role: "Companion" }], rating: 4.4, votes: 8200, posterImage: indieKathmandu, backdropImage: himalayanEpic, trailerId: "new12", moods: ["Emotional", "Journey"], popularityScore: 87 },
  { id: "m80", title: "Pratibandha", titleNepali: "प्रतिबन्ध", year: 2024, decade: "2020s", runtime: 135, genres: ["Drama", "Social"], languages: ["Nepali"], synopsis: "A powerful drama about breaking barriers and restrictions.", synopsisNepali: "रोकटोकलाई तोडेर अगाडि बढ्ने कथा।", director: "Hari Prasad Khanal", cast: [{ name: "Pradeep Khadka", role: "Rebel" }, { name: "Pooja Sharma", role: "Supporter" }], rating: 4.5, votes: 8600, posterImage: historicalEpic, backdropImage: kathmanduNight, trailerId: "new13", moods: ["Social", "Empowering"], popularityScore: 89 },
  { id: "m81", title: "Nashta", titleNepali: "नास्ता", year: 2024, decade: "2020s", runtime: 126, genres: ["Comedy", "Romance"], languages: ["Nepali"], synopsis: "A breakfast-time romance about chance meetings and connections.", synopsisNepali: "नास्ताको समयमा भेट हुने दुई मनको कथा।", director: "Ashutosh Gowarikar", cast: [{ name: "Pradeep Khadka", role: "Boy" }, { name: "Priyanka Karki", role: "Girl" }], rating: 4.2, votes: 7800, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "new14", moods: ["Romantic", "Funny"], popularityScore: 85 },
  { id: "m82", title: "Visal", titleNepali: "विशाल", year: 2024, decade: "2020s", runtime: 140, genres: ["Action", "Adventure"], languages: ["Nepali"], synopsis: "A grand action adventure about a hero conquering vast landscapes.", synopsisNepali: "एक विशाल योद्धाको वीरगाथा।", director: "Nischal Basnet", cast: [{ name: "Saugat Malla", role: "Hero" }, { name: "Kabita Thapa", role: "Heroine" }], rating: 4.5, votes: 9200, posterImage: modernAction, backdropImage: himalayanEpic, trailerId: "new15", moods: ["Action", "Adventure"], popularityScore: 89 },
  { id: "m83", title: "Rati", titleNepali: "रति", year: 2024, decade: "2020s", runtime: 131, genres: ["Drama", "Emotion"], languages: ["Nepali"], synopsis: "A nighttime drama exploring emotions and hidden feelings.", synopsisNepali: "रातको अन्धकारमा उजागर हुने भावनाको कथा।", director: "Min Bahadur Bham", cast: [{ name: "Dayahang Rai", role: "Lover" }, { name: "Rishma Gurung", role: "Beloved" }], rating: 4.4, votes: 8400, posterImage: indieKathmandu, backdropImage: kathmanduNight, trailerId: "new16", moods: ["Emotional", "Romantic"], popularityScore: 87 },
  { id: "m84", title: "Manjil", titleNepali: "मञ्जिल", year: 2024, decade: "2020s", runtime: 128, genres: ["Drama", "Destination"], languages: ["Nepali"], synopsis: "A journey toward a destination, both physical and emotional.", synopsisNepali: "लक्ष्य खोज्दै एक यात्रा।", director: "Ramesh Giri", cast: [{ name: "Pradeep Khadka", role: "Seeker" }, { name: "Pooja Sharma", role: "Guide" }], rating: 4.3, votes: 8000, posterImage: historicalEpic, backdropImage: ruralVillage, trailerId: "new17", moods: ["Emotional", "Journey"], popularityScore: 86 },
  { id: "m85", title: "Chalti Hawai", titleNepali: "चलती हवाइ", year: 2024, decade: "2020s", runtime: 125, genres: ["Comedy", "Adventure"], languages: ["Nepali"], synopsis: "A breezy adventure comedy with flying dreams and adventures.", synopsisNepali: "हवामा उडान भर्ने सपना र साहस।", director: "Ashutosh Gowarikar", cast: [{ name: "Deepak Raj Giri", role: "Dreamer" }, { name: "Priyanka Karki", role: "Believer" }], rating: 4.2, votes: 7500, posterImage: comedy, backdropImage: himalayanEpic, trailerId: "new18", moods: ["Fun", "Adventurous"], popularityScore: 84 },
  { id: "m86", title: "Sindhu", titleNepali: "सिन्धु", year: 2024, decade: "2020s", runtime: 134, genres: ["Drama", "River"], languages: ["Nepali"], synopsis: "A drama flowing like a river through the valleys of Nepal.", synopsisNepali: "नदीको प्रवाह जस्तो एक भावनात्मक यात्रा।", director: "Dipendra K. Khanal", cast: [{ name: "Hari Bansha Acharya", role: "River Guardian" }, { name: "Karishma Manandhar", role: "Protector" }], rating: 4.4, votes: 8300, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "new19", moods: ["Emotional", "Nature"], popularityScore: 86 },
  { id: "m87", title: "Aaftab", titleNepali: "आफताब", year: 2024, decade: "2020s", runtime: 132, genres: ["Drama", "Sunshine"], languages: ["Nepali"], synopsis: "A warm drama bringing sunshine into people's lives.", synopsisNepali: "जीवनमा सूर्यको प्रकाश लाउने कथा।", director: "Nanda Kishor Thapa", cast: [{ name: "Pradeep Khadka", role: "Light" }, { name: "Pooja Sharma", role: "Hope" }], rating: 4.3, votes: 7900, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "new20", moods: ["Warm", "Emotional"], popularityScore: 85 },
  { id: "m88", title: "Khmer", titleNepali: "खमेर", year: 2024, decade: "2020s", runtime: 136, genres: ["Action", "Thriller"], languages: ["Nepali"], synopsis: "An intense action thriller about danger lurking in shadows.", synopsisNepali: "अँधारमा लुकेको खतराको रोमाञ्चक कथा।", director: "Pushpendra Niroula", cast: [{ name: "Saugat Malla", role: "Warrior" }, { name: "Kabita Thapa", role: "Ally" }], rating: 4.5, votes: 9100, posterImage: modernAction, backdropImage: kathmanduNight, trailerId: "new21", moods: ["Thrilling", "Action"], popularityScore: 88 },
  { id: "m89", title: "Shara", titleNepali: "शारा", year: 2024, decade: "2020s", runtime: 127, genres: ["Romance", "Poetry"], languages: ["Nepali"], synopsis: "A poetic romance told through verses and emotions.", synopsisNepali: "काव्य र प्रेमको सुन्दर कथा।", director: "Sudarshan Thapa", cast: [{ name: "Pradeep Khadka", role: "Poet" }, { name: "Priyanka Karki", role: "Muse" }], rating: 4.4, votes: 8200, posterImage: vintageRomance, backdropImage: himalayanEpic, trailerId: "new22", moods: ["Poetic", "Romantic"], popularityScore: 86 },
  { id: "m90", title: "Naksha", titleNepali: "नक्शा", year: 2024, decade: "2020s", runtime: 130, genres: ["Thriller", "Map"], languages: ["Nepali"], synopsis: "A thriller following the map to hidden secrets and treasures.", synopsisNepali: "रहस्य र खजानाको नक्शा खोज्ने रोमाञ्चक कथा।", director: "Ramesh Giri", cast: [{ name: "Saugat Malla", role: "Adventurer" }, { name: "Kabita Thapa", role: "Partner" }], rating: 4.5, votes: 8800, posterImage: modernAction, backdropImage: ruralVillage, trailerId: "new23", moods: ["Thrilling", "Adventure"], popularityScore: 87 },
  { id: "m91", title: "Jyoti", titleNepali: "ज्योति", year: 2024, decade: "2020s", runtime: 129, genres: ["Drama", "Light"], languages: ["Nepali"], synopsis: "A drama about light illuminating darkness in human relationships.", synopsisNepali: "अन्धकारमा प्रकाश लाउने मानवीय सम्बन्ध।", director: "Dipendra K. Khanal", cast: [{ name: "Dayahang Rai", role: "Light Bringer" }, { name: "Rishma Gurung", role: "Receiver" }], rating: 4.4, votes: 8100, posterImage: indieKathmandu, backdropImage: kathmanduNight, trailerId: "new24", moods: ["Emotional", "Hopeful"], popularityScore: 86 },
  { id: "m92", title: "Pran", titleNepali: "प्राण", year: 2024, decade: "2020s", runtime: 133, genres: ["Drama", "Life"], languages: ["Nepali"], synopsis: "A drama about life, its essence, and the will to live.", synopsisNepali: "जीवनको मूल्य र प्राणको सार।", director: "Min Bahadur Bham", cast: [{ name: "Hari Bansha Acharya", role: "Elder" }, { name: "Karishma Manandhar", role: "Youth" }], rating: 4.5, votes: 8400, posterImage: villageDrama, backdropImage: ruralVillage, trailerId: "new25", moods: ["Emotional", "Philosophical"], popularityScore: 87 },
  { id: "m93", title: "Kavya", titleNepali: "काव्य", year: 2024, decade: "2020s", runtime: 128, genres: ["Romance", "Literature"], languages: ["Nepali"], synopsis: "A literary romance about two souls connected through poetry.", synopsisNepali: "काव्यका माध्यमले जोडिएको दुई मनको प्रेम।", director: "Ashutosh Gowarikar", cast: [{ name: "Pradeep Khadka", role: "Writer" }, { name: "Pooja Sharma", role: "Reader" }], rating: 4.3, votes: 7700, posterImage: vintageRomance, backdropImage: kathmanduNight, trailerId: "new26", moods: ["Romantic", "Literary"], popularityScore: 85 },
  { id: "m94", title: "Safar", titleNepali: "सफर", year: 2024, decade: "2020s", runtime: 136, genres: ["Adventure", "Journey"], languages: ["Nepali"], synopsis: "An epic journey across Nepal exploring adventure and discovery.", synopsisNepali: "नेपाल भरदा एक विशाल यात्रा र खोज।", director: "Nischal Basnet", cast: [{ name: "Saugat Malla", role: "Wanderer" }, { name: "Kabita Thapa", role: "Companion" }], rating: 4.4, votes: 8900, posterImage: modernAction, backdropImage: himalayanEpic, trailerId: "new27", moods: ["Adventurous", "Emotional"], popularityScore: 88 },
  { id: "m95", title: "Sparsh", titleNepali: "स्पर्श", year: 2024, decade: "2020s", runtime: 131, genres: ["Romance", "Sensitive"], languages: ["Nepali"], synopsis: "A delicate romance about a gentle touch that changes everything.", synopsisNepali: "कोमल स्पर्श र परिवर्तनको प्रेम कथा।", director: "Sudarshan Thapa", cast: [{ name: "Pradeep Khadka", role: "Gentle Soul" }, { name: "Priyanka Karki", role: "Awakening" }], rating: 4.3, votes: 8000, posterImage: vintageRomance, backdropImage: ruralVillage, trailerId: "new28", moods: ["Romantic", "Sensitive"], popularityScore: 85 },
  { id: "m96", title: "Jugran", titleNepali: "जुग्रन", year: 2024, decade: "2020s", runtime: 138, genres: ["Drama", "Awakening"], languages: ["Nepali"], synopsis: "A social awakening drama about consciousness and change.", synopsisNepali: "समाजको चेतना जागरण र परिवर्तन।", director: "Hari Prasad Khanal", cast: [{ name: "Dayahang Rai", role: "Awakener" }, { name: "Rishma Gurung", role: "Seeker" }], rating: 4.5, votes: 8600, posterImage: historicalEpic, backdropImage: kathmanduNight, trailerId: "new29", moods: ["Social", "Emotional"], popularityScore: 87 },
  { id: "m97", title: "Akshay", titleNepali: "अक्षय", year: 2024, decade: "2020s", runtime: 134, genres: ["Drama", "Timeless"], languages: ["Nepali"], synopsis: "A timeless drama about eternal values and human connections.", synopsisNepali: "सार्वकालिक मूल्य र अक्षय मानवीय सम्बन्ध।", director: "Nanda Kishor Thapa", cast: [{ name: "Hari Bansha Acharya", role: "Eternal" }, { name: "Karishma Manandhar", role: "Forever" }], rating: 4.4, votes: 8300, posterImage: villageDrama, backdropImage: himalayanEpic, trailerId: "new30", moods: ["Emotional", "Timeless"], popularityScore: 88 }
];

export const HALLS: Hall[] = [
  {
    id: "h1",
    name: "QFX Cinemas Civil Mall",
    location: "Sundhara",
    city: "Kathmandu",
    distance: 2.1,
    screens: 3,
    amenities: ["3D", "Dolby Atmos", "Food Court"],
    showtimes: [
      { movieId: "m3", times: ["10:00 AM", "01:15 PM", "04:30 PM", "07:45 PM"] },
      { movieId: "m4", times: ["11:30 AM", "02:45 PM", "06:00 PM"] }
    ]
  },
  {
    id: "h2",
    name: "Big Movies",
    location: "City Centre, Kamalpokhari",
    city: "Kathmandu",
    distance: 3.5,
    screens: 4,
    amenities: ["Recliners", "7.1 Surround", "Cafe"],
    showtimes: [
      { movieId: "m3", times: ["11:00 AM", "02:30 PM", "06:15 PM"] },
      { movieId: "m5", times: ["12:00 PM", "03:30 PM", "07:00 PM"] }
    ]
  },
  {
    id: "h3",
    name: "FCube Cinemas",
    location: "KL Tower, Chabahil",
    city: "Kathmandu",
    distance: 4.2,
    screens: 2,
    amenities: ["2K Projection", "Lounge"],
    showtimes: [
      { movieId: "m4", times: ["12:15 PM", "04:00 PM", "07:30 PM"] },
      { movieId: "m7", times: ["01:00 PM", "05:00 PM"] }
    ]
  }
];