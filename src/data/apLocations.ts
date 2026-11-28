/**
 * Official Administrative Location Data for Andhra Pradesh (26 Districts)
 * Updated with current re-organized district boundaries, mandals, and wards/villages
 */

export interface APDistrict {
  id: string;
  name: string;
  teluguName: string;
  mandals: {
    id: string;
    name: string;
    teluguName: string;
    villagesWards: string[];
  }[];
}

export const AP_LOCATIONS: APDistrict[] = [
  {
    id: 'visakhapatnam',
    name: 'Visakhapatnam',
    teluguName: 'విశాఖపట్నం',
    mandals: [
      {
        id: 'vizag-urban',
        name: 'Visakhapatnam Urban (GVMC)',
        teluguName: 'విశాఖపట్నం అర్బన్ (జివిఎంసి)',
        villagesWards: ['Ward 12 (MVP Colony)', 'Ward 15 (Seethammadhara)', 'Ward 24 (Dwaraka Nagar)', 'Ward 32 (Asilmetta)', 'Ward 45 (Siripuram)', 'Ward 58 (Gajuwaka)', 'Ward 72 (Madhurawada)', 'Ward 88 (Pendurthi)']
      },
      {
        id: 'vizag-rural',
        name: 'Visakhapatnam Rural',
        teluguName: 'విశాఖపట్నం రూరల్',
        villagesWards: ['Rushikonda', 'Yendada', 'PM Palem', 'Kommadi', 'Gambheeram', 'Anandapuram']
      },
      {
        id: 'bheemunipatnam',
        name: 'Bheemunipatnam (Bheemili)',
        teluguName: 'భీమునిపట్నం (భీమిలి)',
        villagesWards: ['Bheemili Ward 1', 'Bheemili Ward 2', 'Nagara Palem', 'Thagarapuvalasa', 'Singanabanda']
      },
      {
        id: 'gajuwaka',
        name: 'Gajuwaka',
        teluguName: 'గాజువాక',
        villagesWards: ['Old Gajuwaka', 'New Gajuwaka', 'Sundarayya Nagar', 'BHPV Township', 'Auto Nagar']
      },
      {
        id: 'pendurthi',
        name: 'Pendurthi',
        teluguName: 'పెందుర్తి',
        villagesWards: ['Pendurthi Ward 1', 'Suprabha Nagar', 'Vepagunta', 'Chinnamushidiwada', 'Gorapalli']
      }
    ]
  },
  {
    id: 'vizianagaram',
    name: 'Vizianagaram',
    teluguName: 'విజయనగరం',
    mandals: [
      {
        id: 'vzm-urban',
        name: 'Vizianagaram Urban',
        teluguName: 'విజయనగరం అర్బన్',
        villagesWards: ['Ward 1 (Fort Area)', 'Ward 7 (Cantonment)', 'Ward 14 (Ring Road)', 'Ward 22 (Balaji Nagar)', 'Ward 30 (Phool Bagh)']
      },
      {
        id: 'vzm-rural',
        name: 'Vizianagaram Rural',
        teluguName: 'విజయనగరం రూరల్',
        villagesWards: ['Dwarapudi', 'Gunkalam', 'Jonnada', 'Korumilli', 'Rakodu']
      },
      {
        id: 'gajapathinagaram',
        name: 'Gajapathinagaram',
        teluguName: 'గజపతినగరం',
        villagesWards: ['Gajapathinagaram Ward 1', 'Puritipenta', 'Marupalli', 'Logisa']
      },
      {
        id: 'bobbili',
        name: 'Bobbili',
        teluguName: 'బొబ్బిలి',
        villagesWards: ['Bobbili Town Ward 1', 'Bobbili Town Ward 5', 'Alajangi', 'Metavalasa', 'Piridi']
      }
    ]
  },
  {
    id: 'srikakulam',
    name: 'Srikakulam',
    teluguName: 'శ్రీకాకుళం',
    mandals: [
      {
        id: 'sklm-urban',
        name: 'Srikakulam Urban',
        teluguName: 'శ్రీకాకుళం అర్బన్',
        villagesWards: ['Ward 1 (Seven Hills)', 'Ward 8 (Palakonda Road)', 'Ward 15 (Arasavalli)', 'Ward 21 (PN Colony)']
      },
      {
        id: 'arasavalli',
        name: 'Arasavalli / Rural',
        teluguName: 'అరసవల్లి / రూరల్',
        villagesWards: ['Arasavalli Gramam', 'Pathasrikakulam', 'Singupuram', 'Khazipeta']
      },
      {
        id: 'amadalavalasa',
        name: 'Amadalavalasa',
        teluguName: 'ఆమదాలవలస',
        villagesWards: ['Amadalavalasa Ward 1', 'Thogaram', 'Kothavalasa', 'Vundrajavaram']
      }
    ]
  },
  {
    id: 'alluri-sitharama-raju',
    name: 'Alluri Sitharama Raju',
    teluguName: 'అల్లూరి సీతారామరాజు',
    mandals: [
      {
        id: 'paderu',
        name: 'Paderu',
        teluguName: 'పాడేరు',
        villagesWards: ['Paderu Ward 1', 'Kinchumanda', 'Modapalli', 'Talari Singi']
      },
      {
        id: 'araku-valley',
        name: 'Araku Valley',
        teluguName: 'అరకు లోయ',
        villagesWards: ['Araku Village', 'Padmapuram', 'Dumbriguda', 'Chompi']
      },
      {
        id: 'rampa-chodavaram',
        name: 'Rampachodavaram',
        teluguName: 'రంపచోడవరం',
        villagesWards: ['Rampachodavaram Ward 1', 'Bandapalli', 'Foulks Peta', 'Vadigudem']
      }
    ]
  },
  {
    id: 'anakapalli',
    name: 'Anakapalli',
    teluguName: 'అనకాపల్లి',
    mandals: [
      {
        id: 'anakapalli-urban',
        name: 'Anakapalli Urban',
        teluguName: 'అనకాపల్లి అర్బన్',
        villagesWards: ['Ward 1 (Gavarapalem)', 'Ward 10 (Main Market)', 'Ward 18 (Ring Road)', 'Ward 25 (Thummapala)']
      },
      {
        id: 'ch определяodavaram',
        name: 'Chodavaram',
        teluguName: 'చోడవరం',
        villagesWards: ['Chodavaram Ward 1', 'Govada', 'Jannavaram', 'Lakshmipuram']
      },
      {
        id: 'yelamanchili',
        name: 'Yelamanchili',
        teluguName: 'ఎలమంచిలి',
        villagesWards: ['Yelamanchili Ward 1', 'Regupalem', 'Somalingapalem', 'Dharmavaram']
      }
    ]
  },
  {
    id: 'kakinada',
    name: 'Kakinada',
    teluguName: 'కాకినాడ',
    mandals: [
      {
        id: 'kakinada-urban',
        name: 'Kakinada Urban (KMC)',
        teluguName: 'కాకినాడ అర్బన్ (కేఎమ్సీ)',
        villagesWards: ['Ward 5 (Bhanugudi)', 'Ward 12 (Main Road)', 'Ward 20 (Suryaraopeta)', 'Ward 35 (Rama Rao Peta)', 'Ward 48 (Jagannaickpur)']
      },
      {
        id: 'kakinada-rural',
        name: 'Kakinada Rural',
        teluguName: 'కాకినాడ రూరల్',
        villagesWards: ['Thimmapuram', 'Valasapakala', 'Sarpavaram', 'Rayudupalem', 'Kovvada']
      },
      {
        id: 'peddapuram',
        name: 'Peddapuram',
        teluguName: 'పెద్దాపురం',
        villagesWards: ['Peddapuram Ward 1', 'Divili', 'Samalkot Road', 'Kattamuru']
      }
    ]
  },
  {
    id: 'east-godavari',
    name: 'East Godavari (Rajahmundry)',
    teluguName: 'తూర్పు గోదావరి (రాజమండ్రి)',
    mandals: [
      {
        id: 'rajahmundry-urban',
        name: 'Rajahmundry Urban (RMC)',
        teluguName: 'రాజమండ్రి అర్బన్ (ఆర్ఎమ్సీ)',
        villagesWards: ['Ward 4 (Danavaipeta)', 'Ward 11 (Kotipalli Bus Stand)', 'Ward 19 (Aryapuram)', 'Ward 28 (Innespeta)', 'Ward 40 (Morampudi)']
      },
      {
        id: 'rajahmundry-rural',
        name: 'Rajahmundry Rural',
        teluguName: 'రాజమండ్రి రూరల్',
        villagesWards: ['Hukumpeta', 'Bommaruru', 'Katheru', 'Dowleswaram', 'Torredu']
      },
      {
        id: 'kovvur',
        name: 'Kovvur',
        teluguName: 'కొవ్వూరు',
        villagesWards: ['Kovvur Ward 1', 'Arikirevula', 'Chidiga', 'Kumarakrishnapuram']
      }
    ]
  },
  {
    id: 'konaseema',
    name: 'Dr. B.R. Ambedkar Konaseema',
    teluguName: 'డా. బి.ఆర్. అంబేద్కర్ కోనసీమ',
    mandals: [
      {
        id: 'amalapuram',
        name: 'Amalapuram',
        teluguName: 'అమలాపురం',
        villagesWards: ['Amalapuram Ward 1', 'Eedurupalli', 'Bhatnavilli', 'Sampara', 'Avanigadda']
      },
      {
        id: 'ravulapalem',
        name: 'Ravulapalem',
        teluguName: 'రావులపాలెం',
        villagesWards: ['Ravulapalem Ward 1', 'Gopalapuram', 'Komaripalem', 'Podagatlapalli']
      },
      {
        id: 'ramachandrapuram',
        name: 'Ramachandrapuram',
        teluguName: 'రామచంద్రపురం',
        villagesWards: ['RC Puram Ward 1', 'Draksharama', 'Vella', 'Chodavaram']
      }
    ]
  },
  {
    id: 'eluru',
    name: 'Eluru',
    teluguName: 'ఏలూరు',
    mandals: [
      {
        id: 'eluru-urban',
        name: 'Eluru Urban (EMC)',
        teluguName: 'ఏలూరు అర్బన్ (ఈఎమ్సీ)',
        villagesWards: ['Ward 2 (Powerpet)', 'Ward 9 (Tangellamudi)', 'Ward 16 (Sanivarapupeta)', 'Ward 25 (Fire Station Road)', 'Ward 33 (RR Peta)']
      },
      {
        id: 'jangareddygudem',
        name: 'Jangareddygudem',
        teluguName: 'జంగారెడ్డిగూడెం',
        villagesWards: ['Jangareddygudem Ward 1', 'Akkalreddigudem', 'Pattiseema Road', 'Nimmalagudem']
      }
    ]
  },
  {
    id: 'west-godavari',
    name: 'West Godavari (Bhimavaram)',
    teluguName: 'పశ్చిమ గోదావరి (భీమవరం)',
    mandals: [
      {
        id: 'bhimavaram',
        name: 'Bhimavaram',
        teluguName: 'భీమవరం',
        villagesWards: ['Ward 3 (Somavaram)', 'Ward 10 (Chinna Amiram)', 'Ward 18 (Gunupudi)', 'Ward 24 (Bhimavaram Town)']
      },
      {
        id: 'tadepalligudem',
        name: 'Tadepalligudem',
        teluguName: 'తాడేపల్లిగూడెం',
        villagesWards: ['Tadepalligudem Ward 1', 'Kunchanapalli', 'Apparaopeta', 'Venkataramannagudem']
      },
      {
        id: 'narasapuram',
        name: 'Narasapuram',
        teluguName: 'నరసాపురం',
        villagesWards: ['Narasapuram Ward 1', 'Rustumbada', 'L.B. Cherla', 'Peda Mainavanilanka']
      }
    ]
  },
  {
    id: 'ntr',
    name: 'NTR (Vijayawada)',
    teluguName: 'ఎన్టీఆర్ (విజయవాడ)',
    mandals: [
      {
        id: 'vijayawada-urban',
        name: 'Vijayawada Urban (VMC)',
        teluguName: 'విజయవాడ అర్బన్ (విఎమ్సీ)',
        villagesWards: ['Ward 8 (Governorpet)', 'Ward 16 (Gandhinagar)', 'Ward 27 (Satyanarayanapuram)', 'Ward 39 (Benz Circle)', 'Ward 45 (Patamata)', 'Ward 54 (Bhavanipuram)']
      },
      {
        id: 'vijayawada-rural',
        name: 'Vijayawada Rural',
        teluguName: 'విజయవాడ రూరల్',
        villagesWards: ['Enikepadu', 'Nunna', 'Prasadampadu', 'Ramavarappadu', 'Gollapudi']
      },
      {
        id: 'ibrahimpatnam',
        name: 'Ibrahimpatnam',
        teluguName: 'ఇబ్రహీంపట్నం',
        villagesWards: ['Ibrahimpatnam Ward 1', 'Kondapalli', 'Guntupalli', 'Zulakallu']
      },
      {
        id: 'jaggaiahpeta',
        name: 'Jaggaiahpeta',
        teluguName: 'జగ్గయ్యపేట',
        villagesWards: ['Jaggaiahpeta Ward 1', 'Shermohammedpeta', 'Chillakallu', 'Torraguntapalem']
      }
    ]
  },
  {
    id: 'krishna',
    name: 'Krishna (Machilipatnam)',
    teluguName: 'కృష్ణా (మచిలీపట్నం)',
    mandals: [
      {
        id: 'machilipatnam',
        name: 'Machilipatnam',
        teluguName: 'మచిలీపట్నం',
        villagesWards: ['Ward 2 (Chilakalapudi)', 'Ward 10 (Buttaipeta)', 'Ward 18 (Rustumbada)', 'Ward 25 (Robertsonpeta)', 'Ward 32 (Inagudurupeta)']
      },
      {
        id: 'gudivada',
        name: 'Gudivada',
        teluguName: 'గుడివాడ',
        villagesWards: ['Gudivada Ward 1', 'Valivartipadu', 'Lingavaram', 'Billapadu', 'Mandapadu']
      },
      {
        id: 'vuyyuru',
        name: 'Vuyyuru',
        teluguName: 'వుయ్యూరు',
        villagesWards: ['Vuyyuru Ward 1', 'Katuru', 'Mudunuru', 'Kalavapamula']
      }
    ]
  },
  {
    id: 'guntur',
    name: 'Guntur',
    teluguName: 'గుంటూరు',
    mandals: [
      {
        id: 'guntur-urban',
        name: 'Guntur Urban (GMC)',
        teluguName: 'గుంటూరు అర్బన్ (జిఎమ్సీ)',
        villagesWards: ['Ward 5 (Arundelpet)', 'Ward 12 (Brodipet)', 'Ward 20 (Kothapet)', 'Ward 33 (Lalapet)', 'Ward 46 (Pattabhipuram)', 'Ward 55 (Vidyanagar)']
      },
      {
        id: 'tenali',
        name: 'Tenali',
        teluguName: 'తెనాలి',
        villagesWards: ['Tenali Ward 1 (Chenchupet)', 'Tenali Ward 14 (Morrispet)', 'Tenali Ward 25 (Ganganammapet)', 'Sultanabad', 'Karakatta']
      },
      {
        id: 'mangalagiri',
        name: 'Mangalagiri',
        teluguName: 'మంగళగిరి',
        villagesWards: ['Mangalagiri Ward 1', 'Nowlur', 'Nidamarru', 'Atmakur', 'Navuluru']
      }
    ]
  },
  {
    id: 'palnadu',
    name: 'Palnadu (Narasaraopet)',
    teluguName: 'పల్నాడు (నరసరావుపేట)',
    mandals: [
      {
        id: 'narasaraopet',
        name: 'Narasaraopet',
        teluguName: 'నరసరావుపేట',
        villagesWards: ['Narasaraopet Ward 1', 'Palnadu Road', 'Sattemma Nagar', 'Prakash Nagar', 'Rami Reddy Peta']
      },
      {
        id: 'sattenapalle',
        name: 'Sattenapalle',
        teluguName: 'సత్తెనపల్లి',
        villagesWards: ['Sattenapalle Ward 1', 'Kanneluru', 'Pakalapadu', 'Abburu']
      },
      {
        id: 'vinukonda',
        name: 'Vinukonda',
        teluguName: 'వినుకొండ',
        villagesWards: ['Vinukonda Ward 1', 'Brahmanapalli', 'Nayanipalem', 'Vittalarayunipalem']
      }
    ]
  },
  {
    id: 'bapatla',
    name: 'Bapatla',
    teluguName: 'బాపట్ల',
    mandals: [
      {
        id: 'bapatla-town',
        name: 'Bapatla',
        teluguName: 'బాపట్ల',
        villagesWards: ['Bapatla Ward 1', 'Suryalanka Road', 'Agriculture College Campus', 'Maruproluvari Palem']
      },
      {
        id: 'chirala',
        name: 'Chirala',
        teluguName: 'చీరాల',
        villagesWards: ['Chirala Ward 1', 'Vadarevu', 'Kothapeta', 'Ipurupalem', 'Perala']
      }
    ]
  },
  {
    id: 'prakasam',
    name: 'Prakasam (Ongole)',
    teluguName: 'ప్రకాశం (ఒంగోలు)',
    mandals: [
      {
        id: 'ongole-urban',
        name: 'Ongole Urban (OMC)',
        teluguName: 'ఒంగోలు అర్బన్',
        villagesWards: ['Ward 3 (Santhapet)', 'Ward 11 (Kothapatnam Bus Stand)', 'Ward 20 (Lawyerpet)', 'Ward 29 (Bhagyanagar)', 'Ward 38 (Mangamuru Road)']
      },
      {
        id: 'kandukur',
        name: 'Kandukur',
        teluguName: 'కందుకూరు',
        villagesWards: ['Kandukur Ward 1', 'Oguru', 'Mahadevapuram', 'Ananthasagaram']
      }
    ]
  },
  {
    id: 'nellore',
    name: 'Sri Potti Sriramulu Nellore',
    teluguName: 'శ్రీ పొట్టి శ్రీరాములు నెల్లూరు',
    mandals: [
      {
        id: 'nellore-urban',
        name: 'Nellore Urban (NMC)',
        teluguName: 'నెల్లూరు అర్బన్',
        villagesWards: ['Ward 6 (Santhapet)', 'Ward 15 (Pogathota)', 'Ward 24 (Balaji Nagar)', 'Ward 35 (Magunta Layout)', 'Ward 49 (Vedayapalem)']
      },
      {
        id: 'kavali',
        name: 'Kavali',
        teluguName: 'కావలి',
        villagesWards: ['Kavali Ward 1', 'Kavali Rural', 'Musunuru', 'Maddurupadu']
      },
      {
        id: 'gudur',
        name: 'Gudur',
        teluguName: 'గూడూరు',
        villagesWards: ['Gudur Ward 1', 'East Gudur', 'West Gudur', 'Chillakur']
      }
    ]
  },
  {
    id: 'kurnool',
    name: 'Kurnool',
    teluguName: 'కర్నూలు',
    mandals: [
      {
        id: 'kurnool-urban',
        name: 'Kurnool Urban (KMC)',
        teluguName: 'కర్నూలు అర్బన్',
        villagesWards: ['Ward 4 (Budhawarapet)', 'Ward 12 (Park Road)', 'Ward 21 (B Camp)', 'Ward 36 (Nandyal Checkpost)', 'Ward 48 (Kallur)']
      },
      {
        id: 'adoni',
        name: 'Adoni',
        teluguName: 'ఆదోని',
        villagesWards: ['Adoni Ward 1', 'Havanapet', 'Venkateswara Nagar', 'Alur Road']
      },
      {
        id: 'yemmiganur',
        name: 'Yemmiganur',
        teluguName: 'ఎమ్మిగనూరు',
        villagesWards: ['Yemmiganur Ward 1', 'Weavers Colony', 'Banavasi', 'Kotekallu']
      }
    ]
  },
  {
    id: 'nandyal',
    name: 'Nandyal',
    teluguName: 'నంద్యాల',
    mandals: [
      {
        id: 'nandyal-urban',
        name: 'Nandyal Urban',
        teluguName: 'నంద్యాల అర్బన్',
        villagesWards: ['Nandyal Ward 1', 'Sanjeeva Nagar', 'Srinivasa Nagar', 'Saleem Nagar', 'Tekke']
      },
      {
        id: 'allagadda',
        name: 'Allagadda',
        teluguName: 'ఆళ్లగడ్డ',
        villagesWards: ['Allagadda Ward 1', 'Ahobilam Road', 'Bahadurguda', 'Kotakandukuru']
      },
      {
        id: 'dhone',
        name: 'Dhone',
        teluguName: 'డోన్',
        villagesWards: ['Dhone Ward 1', 'Old Bus Stand', 'Ungaranigundla', 'Chanugondla']
      }
    ]
  },
  {
    id: 'ananthapuramu',
    name: 'Ananthapuramu',
    teluguName: 'అనంతపురము',
    mandals: [
      {
        id: 'atp-urban',
        name: 'Ananthapuramu Urban (AMC)',
        teluguName: 'అనంతపురము అర్బన్',
        villagesWards: ['Ward 5 (Subash Nagar)', 'Ward 14 (Court Road)', 'Ward 22 (Rani Nagar)', 'Ward 35 (Kamalanagar)', 'Ward 44 (Rudrampeta)']
      },
      {
        id: 'tadipatri',
        name: 'Tadipatri',
        teluguName: 'తాడిపత్రి',
        villagesWards: ['Tadipatri Ward 1', 'Sanjeeva Nagar', 'Chinna Polamada', 'Vangnur']
      },
      {
        id: 'guntakal',
        name: 'Guntakal',
        teluguName: 'గుంతకల్లు',
        villagesWards: ['Guntakal Ward 1', 'Railway Colony', 'Kasapuram Road', 'Hanuman Circle']
      }
    ]
  },
  {
    id: 'sri-sathya-sai',
    name: 'Sri Sathya Sai (Puttaparthi)',
    teluguName: 'శ్రీ సత్యసాయి (పుట్టపర్తి)',
    mandals: [
      {
        id: 'puttaparthi',
        name: 'Puttaparthi',
        teluguName: 'పుట్టపర్తి',
        villagesWards: ['Puttaparthi Ward 1', 'Gopuram Road', 'Kothacheruvu Road', 'Bukkapatnam Road']
      },
      {
        id: 'dharmavaram',
        name: 'Dharmavaram',
        teluguName: 'ధర్మవరం',
        villagesWards: ['Dharmavaram Ward 1', 'Kalanikethan Area', 'Weavers Street', 'Gotluru']
      },
      {
        id: 'kadiri',
        name: 'Kadiri',
        teluguName: 'కదిరి',
        villagesWards: ['Kadiri Ward 1', 'Kowlepalli', 'Narasimhaswamy Temple Road', 'Motukapalli']
      }
    ]
  },
  {
    id: 'ysr-kadapa',
    name: 'YSR Kadapa',
    teluguName: 'వైఎస్ఆర్ కడప',
    mandals: [
      {
        id: 'kadapa-urban',
        name: 'Kadapa Urban (KMC)',
        teluguName: 'కడప అర్బన్',
        villagesWards: ['Ward 4 (Seven Roads Circle)', 'Ward 11 (Nagarajupeta)', 'Ward 19 (Rami Reddy Nagar)', 'Ward 30 (Yerramukkapalli)', 'Ward 42 (Chinnachowk)']
      },
      {
        id: 'proddatur',
        name: 'Proddatur',
        teluguName: 'ప్రొద్దుటూరు',
        villagesWards: ['Proddatur Ward 1', 'Bollavaram', 'Korrapadu Road', 'Rameswaram']
      },
      {
        id: 'pulivendula',
        name: 'Pulivendula',
        teluguName: 'పులివెందుల',
        villagesWards: ['Pulivendula Ward 1', 'Bakarapuram', 'Ahobilapuram', 'Rangaswamigari Palli']
      }
    ]
  },
  {
    id: 'annamayya',
    name: 'Annamayya (Rayachoty)',
    teluguName: 'అన్నమయ్య (రాయచోటి)',
    mandals: [
      {
        id: 'rayachoty',
        name: 'Rayachoty',
        teluguName: 'రాయచోటి',
        villagesWards: ['Rayachoty Ward 1', 'Kothapalli', 'Madanapalle Road', 'Sibyala']
      },
      {
        id: 'madanapalle',
        name: 'Madanapalle',
        teluguName: 'మదనపల్లె',
        villagesWards: ['Madanapalle Ward 1', 'Neerugattuvaripalli', 'Basinikonda', 'Kollabylu']
      },
      {
        id: 'rajampet',
        name: 'Rajampet',
        teluguName: 'రాజంపేట',
        villagesWards: ['Rajampet Ward 1', 'Tallapaka', 'Utukuru', 'Hastavaram']
      }
    ]
  },
  {
    id: 'chittoor',
    name: 'Chittoor',
    teluguName: 'చిత్తూరు',
    mandals: [
      {
        id: 'chittoor-urban',
        name: 'Chittoor Urban (CMC)',
        teluguName: 'చిత్తూరు అర్బన్',
        villagesWards: ['Ward 5 (Gandhi Road)', 'Ward 12 (Bazaar Street)', 'Ward 19 (Kongareddypalli)', 'Ward 28 (Murakambattu)', 'Ward 39 (Greamspet)']
      },
      {
        id: 'palamaner',
        name: 'Palamaner',
        teluguName: 'పలమనేరు',
        villagesWards: ['Palamaner Ward 1', 'Gangavaram Road', 'Baireddipalle Road', 'Morasanapalle']
      },
      {
        id: 'nagari',
        name: 'Nagari',
        teluguName: 'నగరి',
        villagesWards: ['Nagari Ward 1', 'Ekambarakuppam', 'Keelapudi', 'Bugga Agraharam']
      }
    ]
  },
  {
    id: 'tirupati',
    name: 'Tirupati',
    teluguName: 'తిరుపతి',
    mandals: [
      {
        id: 'tirupati-urban',
        name: 'Tirupati Urban (TMC)',
        teluguName: 'తిరుపతి అర్బన్',
        villagesWards: ['Ward 6 (Alipiri Road)', 'Ward 14 (Bhavani Nagar)', 'Ward 22 (Korlagunta)', 'Ward 31 (Bairagipatteda)', 'Ward 45 (Renigunta Road)', 'Ward 50 (Tiruchanur)']
      },
      {
        id: 'chandragiri',
        name: 'Chandragiri',
        teluguName: 'చంద్రగిరి',
        villagesWards: ['Chandragiri Ward 1', 'Fort Road', 'A.Rangampeta', 'Santhapeta']
      },
      {
        id: 'srikalahasti',
        name: 'Srikalahasti',
        teluguName: 'శ్రీకాళహస్తి',
        villagesWards: ['Srikalahasti Ward 1', 'Panagal', 'Bahudappanaidupeta', 'Thondamanadu']
      },
      {
        id: 'sullurpeta',
        name: 'Sullurpeta (SHAR Hub)',
        teluguName: 'సూళ్లూరుపేట',
        villagesWards: ['Sullurpeta Ward 1', 'Mannarpolur', 'Kudiri', 'Shar Road Colony']
      }
    ]
  },
  {
    id: 'parvathipuram-manyam',
    name: 'Parvathipuram Manyam',
    teluguName: 'పార్వతీపురం మన్యం',
    mandals: [
      {
        id: 'parvathipuram',
        name: 'Parvathipuram',
        teluguName: 'పార్వతీపురం',
        villagesWards: ['Parvathipuram Ward 1', 'Belagam', 'Sundaranarayana Puram', 'Dokiseela']
      },
      {
        id: 'salur',
        name: 'Salur',
        teluguName: 'సాలూరు',
        villagesWards: ['Salur Ward 1', 'Pachipenta Road', 'Duggeru', 'Mamillapalli']
      },
      {
        id: 'palakonda',
        name: 'Palakonda',
        teluguName: 'పాలకొండ',
        villagesWards: ['Palakonda Ward 1', 'Annavaram', 'Garugubilli', 'Veeraghattam']
      }
    ]
  }
];
