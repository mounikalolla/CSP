// Comprehensive administrative location data for Andhra Pradesh (26 Districts, Mandals, and Wards/Villages)

export interface DistrictData {
  district: string;
  districtTe: string;
  mandals: {
    name: string;
    nameTe: string;
    wards: string[];
  }[];
}

export const AP_DISTRICTS: DistrictData[] = [
  {
    district: "Visakhapatnam",
    districtTe: "విశాఖపట్నం",
    mandals: [
      { name: "Visakhapatnam Urban", nameTe: "విశాఖపట్నం అర్బన్", wards: ["Ward 1", "Ward 2", "Ward 3", "Ward 4", "Ward 5", "Ward 12", "Ward 18", "Ward 25"] },
      { name: "Gajuwaka", nameTe: "గాజువాక", wards: ["Ward 65", "Ward 66", "Ward 67", "Ward 68", "Ward 69", "Gajuwaka Main"] },
      { name: "Bheemunipatnam (Bheemili)", nameTe: "భీమునిపట్నం", wards: ["Bheemili Ward 1", "Bheemili Ward 2", "Nidigattu", "Tagarapuvalasa"] },
      { name: "Anandapuram", nameTe: "ఆనందపురం", wards: ["Anandapuram Village", "Vemulavalasa", "Gidijala", "Kusuluvada"] },
      { name: "Pendurthi", nameTe: "పెందుర్తి", wards: ["Pendurthi Ward 1", "Pendurthi Ward 2", "Chintagatla", "Saripalli"] }
    ]
  },
  {
    district: "Vizianagaram",
    districtTe: "విజయనగరం",
    mandals: [
      { name: "Vizianagaram", nameTe: "విజయనగరం", wards: ["Ward 1", "Ward 4", "Ward 8", "Ward 12", "Dharmapuri", "Kothagraharam"] },
      { name: "Gantyada", nameTe: "గంట్యాడ", wards: ["Gantyada Village", "Kondatamarapalli", "Penubarthi"] },
      { name: "Bhogapuram", nameTe: "భోగాపురం", wards: ["Bhogapuram Village", "Chakivalasa", "Polipalli", "Savara"] },
      { name: "Cheepurupalli", nameTe: "చీపురుపల్లి", wards: ["Cheepurupalli Ward 1", "Cheepurupalli Ward 2", "Alajangi"] }
    ]
  },
  {
    district: "Srikakulam",
    districtTe: "శ్రీకాకుళం",
    mandals: [
      { name: "Srikakulam", nameTe: "శ్రీకాకుళం", wards: ["Ward 1", "Ward 5", "Ward 10", "Guzarathipeta", "Balaga"] },
      { name: "Amadalavalasa", nameTe: "ఆమదాలవలస", wards: ["Ward 1", "Ward 2", "Thotada", "Jonnavalasa"] },
      { name: "Narasannapeta", nameTe: "నరసన్నపేట", wards: ["Ward 1", "Mabagam", "Satyavaram"] },
      { name: "Tekkali", nameTe: "టెక్కలి", wards: ["Tekkali Town", "Temburu", "Ravivalasa"] }
    ]
  },
  {
    district: "Parvathipuram Manyam",
    districtTe: "పార్వతీపురం మన్యం",
    mandals: [
      { name: "Parvathipuram", nameTe: "పార్వతీపురం", wards: ["Ward 1", "Ward 4", "Belagam", "Sundaranarayana"] },
      { name: "Salur", nameTe: "సాలూరు", wards: ["Ward 1", "Ward 2", "Duggeru", "Mamillapalli"] },
      { name: "Kurupam", nameTe: "కురుపాం", wards: ["Kurupam Village", "Gumma", "Mondemkhallu"] }
    ]
  },
  {
    district: "Alluri Sitharama Raju",
    districtTe: "అల్లూరి సీతారామరాజు",
    mandals: [
      { name: "Paderu", nameTe: "పాడేరు", wards: ["Paderu Ward 1", "Minumuluru", "Vanabhasingi"] },
      { name: "Araku Valley", nameTe: "అరకు లోయ", wards: ["Araku Ward 1", "Padmapuram", "Chompi"] },
      { name: "Rampachodavaram", nameTe: "రంపచోడవరం", wards: ["Rampachodavaram Village", "Bandapalle", "Vadigere"] }
    ]
  },
  {
    district: "Anakapalli",
    districtTe: "అనకాపల్లి",
    mandals: [
      { name: "Anakapalli", nameTe: "అనకాపల్లి", wards: ["Ward 1", "Ward 5", "Ring Road", "Thummapala", "Gavarapalem"] },
      { name: "Chodavaram", nameTe: "చోడవరం", wards: ["Ward 1", "Govada", "Lakkavaram"] },
      { name: "Kasimkota", nameTe: "కాశీంకోట", wards: ["Kasimkota Village", "Bayyavaram", "Ugginapalem"] },
      { name: "Yelamanchili", nameTe: "యలమంచిలి", wards: ["Ward 1", "Ward 2", "Somalingapalem"] }
    ]
  },
  {
    district: "Kakinada",
    districtTe: "కాకినాడ",
    mandals: [
      { name: "Kakinada Urban", nameTe: "కాకినాడ అర్బన్", wards: ["Ward 1", "Ward 7", "Ward 15", "Ward 22", "Suryaraopeta", "Sarpavaram"] },
      { name: "Peddapuram", nameTe: "పెద్దాపురం", wards: ["Ward 1", "Ward 2", "Kattamuru", "J.Thimmapuram"] },
      { name: "Pithapuram", nameTe: "పిఠాపురం", wards: ["Ward 1", "Ward 3", "Mangithurthi", "Uppada"] },
      { name: "Samalkota", nameTe: "సామర్లకోట", wards: ["Ward 1", "Ward 2", "Navara", "Vetlapalem"] }
    ]
  },
  {
    district: "East Godavari",
    districtTe: "తూర్పు గోదావరి",
    mandals: [
      { name: "Rajamahendravaram Urban", nameTe: "రాజమహేంద్రవరం అర్బన్", wards: ["Ward 1", "Ward 8", "Ward 14", "Aryapuram", "Danavaipeta", "Innespeta"] },
      { name: "Kovvur", nameTe: "కొవ్వూరు", wards: ["Ward 1", "Ward 2", "Kumaradevam", "Arikirevula"] },
      { name: "Nidadavole", nameTe: "నిడదవోలు", wards: ["Ward 1", "Ward 2", "Samisragudem", "Settipeta"] }
    ]
  },
  {
    district: "Dr. B.R. Ambedkar Konaseema",
    districtTe: "డా. బి.ఆర్. అంబేద్కర్ కోనసీమ",
    mandals: [
      { name: "Amalapuram", nameTe: "అమలాపురం", wards: ["Ward 1", "Ward 4", "Bhatnavilli", "Kaza", "Eedurupalli"] },
      { name: "Razole", nameTe: "రాజోలు", wards: ["Razole Village", "Tatipaka", "Ponnamanda"] },
      { name: "Ramachandrapuram", nameTe: "రామచంద్రపురం", wards: ["Ward 1", "Ward 2", "Draksharama", "Vellanka"] },
      { name: "Mandapeta", nameTe: "మండపేట", wards: ["Ward 1", "Ward 2", "Alamuru", "Tapeswaram"] }
    ]
  },
  {
    district: "Eluru",
    districtTe: "ఏలూరు",
    mandals: [
      { name: "Eluru", nameTe: "ఏలూరు", wards: ["Ward 1", "Ward 6", "Ward 12", "Sanivarapupeta", "Tangellamudi"] },
      { name: "Jangareddigudem", nameTe: "జంగారెడ్డిగూడెం", wards: ["Ward 1", "Ward 2", "Vegavaram", "Pattannagudem"] },
      { name: "Nuzvid", nameTe: "నూజివీడు", wards: ["Ward 1", "Ward 3", "Borsepalli", "Hanumanthunigudem"] }
    ]
  },
  {
    district: "West Godavari",
    districtTe: "పశ్చిమ గోదావరి",
    mandals: [
      { name: "Bhimavaram", nameTe: "భీమవరం", wards: ["Ward 1", "Ward 5", "Ward 11", "Gunupudi", "Somavaram"] },
      { name: "Tadepalligudem", nameTe: "తాడేపల్లిగూడెం", wards: ["Ward 1", "Ward 4", "Kunchanapalli", "Peda Amiram"] },
      { name: "Tanuku", nameTe: "తణుకు", wards: ["Ward 1", "Ward 2", "Pydiparru", "Velpuru"] },
      { name: "Palakollu", nameTe: "పాలకొల్లు", wards: ["Ward 1", "Ward 2", "Ullampalli", "Goraganamudi"] },
      { name: "Narasapuram", nameTe: "నరసాపురం", wards: ["Ward 1", "Ward 2", "L.B.Charla", "Rustumbada"] }
    ]
  },
  {
    district: "NTR",
    districtTe: "ఎన్టీఆర్",
    mandals: [
      { name: "Vijayawada Urban", nameTe: "విజయవాడ అర్బన్", wards: ["Ward 1", "Ward 8", "Ward 15", "Ward 21", "Bhavanipuram", "Governorpet", "Patamata", "One Town", "Satyanarayanapuram"] },
      { name: "Jaggayyapeta", nameTe: "జగ్గయ్యపేట", wards: ["Ward 1", "Ward 2", "Shermohamedpeta", "Chillakallu"] },
      { name: "Nandigama", nameTe: "నందిగామ", wards: ["Ward 1", "Ward 2", "Ithavaram", "Rami Reddi Palli"] },
      { name: "Mylavaram", nameTe: "మైలవరం", wards: ["Mylavaram Village", "Guntupalli", "Chandragudem"] },
      { name: "Tiruvuru", nameTe: "తిరువూరు", wards: ["Ward 1", "Ward 2", "Rolupadu", "Vamaravaram"] }
    ]
  },
  {
    district: "Krishna",
    districtTe: "కృష్ణా",
    mandals: [
      { name: "Machilipatnam", nameTe: "మచిలీపట్నం", wards: ["Ward 1", "Ward 6", "Ward 14", "Chinnapuram", "Kankipadu"] },
      { name: "Gudivada", nameTe: "గుడివాడ", wards: ["Ward 1", "Ward 3", "Valivarthipadu", "Mallayapalem"] },
      { name: "Vuyyuru", nameTe: "వుయ్యూరు", wards: ["Ward 1", "Kadavakollu", "Mudunuru"] },
      { name: "Avanigadda", nameTe: "అవనిగడ్డ", wards: ["Avanigadda Village", "Nagayalanka", "Puligadda"] }
    ]
  },
  {
    district: "Palnadu",
    districtTe: "పల్నాడు",
    mandals: [
      { name: "Narasaraopet", nameTe: "నరసరావుపేట", wards: ["Ward 1", "Ward 4", "Ward 9", "Prakash Nagar", "Brahmanapalli"] },
      { name: "Sattenapalle", nameTe: "సత్తెనపల్లి", wards: ["Ward 1", "Ward 2", "Rentachintala", "Gollapudi"] },
      { name: "Vinukonda", nameTe: "వినుకొండ", wards: ["Ward 1", "Ward 2", "Timmapuram", "Sivapuram"] },
      { name: "Gurazala", nameTe: "గురజాల", wards: ["Gurazala Town", "Dachepalli", "Piduguralla"] }
    ]
  },
  {
    district: "Guntur",
    districtTe: "గుంటూరు",
    mandals: [
      { name: "Guntur Urban", nameTe: "గుంటూరు అర్బన్", wards: ["Ward 1", "Ward 5", "Ward 12", "Ward 20", "Brodipet", "Arundelpet", "Kothapet", "Pattabhipuram"] },
      { name: "Tenali", nameTe: "తెనాలి", wards: ["Ward 1", "Ward 4", "Chenchupet", "Angalakuduru", "Nandivelugu"] },
      { name: "Mangalagiri", nameTe: "మంగళగిరి", wards: ["Ward 1", "Ward 2", "Navuluru", "Atmakuru", "Chinna Kakani"] },
      { name: "Ponnur", nameTe: "పొన్నూరు", wards: ["Ward 1", "Ward 2", "Nidubrolu", "Doppalapudi"] }
    ]
  },
  {
    district: "Bapatla",
    districtTe: "బాపట్ల",
    mandals: [
      { name: "Bapatla", nameTe: "బాపట్ల", wards: ["Ward 1", "Ward 3", "Suryalanka", "Karlapalem", "Marripudi"] },
      { name: "Chirala", nameTe: "చీరాల", wards: ["Ward 1", "Ward 5", "Vodarevu", "Perala", "Kothapeta"] },
      { name: "Repalle", nameTe: "రేపల్లె", wards: ["Ward 1", "Ward 2", "Peteru", "Isakapalli"] },
      { name: "Addanki", nameTe: "అద్దంకి", wards: ["Ward 1", "Chinakothapalli", "Manikeswaram"] }
    ]
  },
  {
    district: "Prakasam",
    districtTe: "ప్రకాశం",
    mandals: [
      { name: "Ongole", nameTe: "ఒంగోలు", wards: ["Ward 1", "Ward 8", "Ward 16", "Kothapatnam", "Santhanuthalapadu", "Pelluru"] },
      { name: "Kandukur", nameTe: "కందుకూరు", wards: ["Ward 1", "Ward 2", "Oguru", "Palur"] },
      { name: "Markapur", nameTe: "మార్కాపురం", wards: ["Ward 1", "Ward 2", "Cumbum", "Tarlupadu"] },
      { name: "Giddalur", nameTe: "గిద్దలూరు", wards: ["Ward 1", "Mundlapadu", "Komarolu"] }
    ]
  },
  {
    district: "Sri Potti Sriramulu Nellore",
    districtTe: "శ్రీ పొట్టి శ్రీరాములు నెల్లూరు",
    mandals: [
      { name: "Nellore Urban", nameTe: "నెల్లూరు అర్బన్", wards: ["Ward 1", "Ward 6", "Ward 14", "Dargamitta", "Stonehousepet", "Balaji Nagar"] },
      { name: "Kavali", nameTe: "కావలి", wards: ["Ward 1", "Ward 3", "Musunuru", "Maddurupadu"] },
      { name: "Atmakur", nameTe: "ఆత్మకూరు", wards: ["Ward 1", "Nellorepalem", "Vasi"] },
      { name: "Kovur", nameTe: "కోవూరు", wards: ["Ward 1", "Gangavaram", "Inamadugu"] }
    ]
  },
  {
    district: "Kurnool",
    districtTe: "కర్నూలు",
    mandals: [
      { name: "Kurnool Urban", nameTe: "కర్నూలు అర్బన్", wards: ["Ward 1", "Ward 7", "Ward 15", "Budhavarpet", "B-Camp", "N.R.Peta", "Kallur"] },
      { name: "Adoni", nameTe: "ఆదోని", wards: ["Ward 1", "Ward 4", "Havanur", "Mandagiri", "Basapuram"] },
      { name: "Yemmiganur", nameTe: "ఎమ్మిగనూరు", wards: ["Ward 1", "Ward 2", "Banavasi", "Mugathi"] },
      { name: "Pattikonda", nameTe: "పత్తికొండ", wards: ["Pattikonda Village", "Hosur", "Devarabanda"] }
    ]
  },
  {
    district: "Nandyal",
    districtTe: "నంద్యాల",
    mandals: [
      { name: "Nandyal", nameTe: "నంద్యాల", wards: ["Ward 1", "Ward 5", "Ward 12", "Sanjeeva Nagar", "Moolasagaram"] },
      { name: "Allagadda", nameTe: "ఆళ్లగడ్డ", wards: ["Ward 1", "Ward 2", "Ahobilam", "Gopalapuram"] },
      { name: "Banaganapalle", nameTe: "బనగానపల్లె", wards: ["Banaganapalle Town", "Yaganti", "Nandavaram"] },
      { name: "Dhone", nameTe: "డోన్", wards: ["Ward 1", "Ward 2", "Kotakonda", "Ungaranigundla"] }
    ]
  },
  {
    district: "Ananthapuramu",
    districtTe: "అనంతపురం",
    mandals: [
      { name: "Ananthapuramu Urban", nameTe: "అనంతపురం అర్బన్", wards: ["Ward 1", "Ward 8", "Ward 16", "Sai Nagar", "Kamalanagar", "Rudrampeta"] },
      { name: "Guntakal", nameTe: "గుంతకల్లు", wards: ["Ward 1", "Ward 4", "Kasanagattu", "Dhone Road"] },
      { name: "Tadpatri", nameTe: "తాడిపత్రి", wards: ["Ward 1", "Ward 2", "Sajjala Dinne", "Vanganoor"] },
      { name: "Rayadurg", nameTe: "రాయదుర్గం", wards: ["Ward 1", "Ward 2", "D.Hirehal", "Kanekal"] }
    ]
  },
  {
    district: "Sri Sathya Sai",
    districtTe: "శ్రీ సత్యసాయి",
    mandals: [
      { name: "Puttaparthi", nameTe: "పుట్టపర్తి", wards: ["Puttaparthi Ward 1", "Prasanthi Nilayam", "Enugulapalli"] },
      { name: "Dharmavaram", nameTe: "ధర్మవరం", wards: ["Ward 1", "Ward 4", "Kothapeta", "Chenetha Nagar"] },
      { name: "Kadiri", nameTe: "కదిరి", wards: ["Ward 1", "Ward 2", "Alampur", "Kummaravandlapalli"] },
      { name: "Hindupur", nameTe: "హిందూపురం", wards: ["Ward 1", "Ward 5", "Melapuram", "Suguru"] }
    ]
  },
  {
    district: "YSR Kadapa",
    districtTe: "వైఎస్ఆర్ కడప",
    mandals: [
      { name: "Kadapa Urban", nameTe: "కడప అర్బన్", wards: ["Ward 1", "Ward 7", "Ward 15", "Yerramukkapalli", "Nagarajupeta", "RIMS Ward"] },
      { name: "Proddatur", nameTe: "ప్రొద్దుటూరు", wards: ["Ward 1", "Ward 6", "Modameedapalli", "Bollavaram"] },
      { name: "Pulivendula", nameTe: "పులివెందుల", wards: ["Ward 1", "Ward 2", "Bakrapuram", "Rangasayee Puram"] },
      { name: "Jammalamadugu", nameTe: "జమ్మలమడుగు", wards: ["Ward 1", "Gandikota", "Peddandluru"] }
    ]
  },
  {
    district: "Annamayya",
    districtTe: "అన్నమయ్య",
    mandals: [
      { name: "Rayachoti", nameTe: "రాయచోటి", wards: ["Ward 1", "Ward 3", "Kothapalli", "Masapeta"] },
      { name: "Madanapalle", nameTe: "మదనపల్లె", wards: ["Ward 1", "Ward 5", "B.K.Palli", "Neerugattuvaripalli"] },
      { name: "Rajampet", nameTe: "రాజంపేట", wards: ["Ward 1", "Tallapaka", "Utukur"] }
    ]
  },
  {
    district: "Chittoor",
    districtTe: "చిత్తూరు",
    mandals: [
      { name: "Chittoor Urban", nameTe: "చిత్తూరు అర్బన్", wards: ["Ward 1", "Ward 6", "Greamspet", "Murakambattu", "Kattamanchi"] },
      { name: "Palamaner", nameTe: "పలమనేరు", wards: ["Ward 1", "Ward 2", "Kurubalapalli", "Pengaragunta"] },
      { name: "Punganur", nameTe: "పుంగనూరు", wards: ["Ward 1", "Ward 2", "Chinnaupparapalli", "Bhimaganipalle"] },
      { name: "Nagari", nameTe: "నగరి", wards: ["Ward 1", "Ekambarakuppam", "Therani"] }
    ]
  },
  {
    district: "Tirupati",
    districtTe: "తిరుపతి",
    mandals: [
      { name: "Tirupati Urban", nameTe: "తిరుపతి అర్బన్", wards: ["Ward 1", "Ward 5", "Ward 12", "Ward 20", "Bhavani Nagar", "Korlagunta", "Alipiri", "Tiruchanoor"] },
      { name: "Srikalahasti", nameTe: "శ్రీకాళహస్తి", wards: ["Ward 1", "Ward 3", "Subba Reddy Nagar", "Thondamanadu"] },
      { name: "Gudur", nameTe: "గూడూరు", wards: ["Ward 1", "Ward 2", "Chillakur", "Thippavarappadu"] },
      { name: "Sullurpeta", nameTe: "సూళ్లూరుపేట", wards: ["Ward 1", "Sriharikota Road", "Mannarpolur"] },
      { name: "Chandragiri", nameTe: "చంద్రగిరి", wards: ["Chandragiri Village", "Srinivasa Mangapuram", "Narayanavanam"] }
    ]
  }
];

export const ALL_INDIAN_STATES: string[] = [
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Maharashtra",
  "Odisha",
  "West Bengal",
  "Gujarat",
  "Rajasthan",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "Bihar",
  "Punjab",
  "Haryana",
  "Delhi (NCT)",
  "Assam",
  "Jharkhand",
  "Chhattisgarh",
  "Uttarakhand",
  "Himachal Pradesh",
  "Goa",
  "Jammu & Kashmir",
  "Other State / UT"
];
