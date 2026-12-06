export type ThingImage = {
  src: string;
  alt: string;
  credit: string;
  /** Commons 파일 설명 페이지(라이선스 원문) */
  page?: string;
};

export type ThingGallery = {
  cover: ThingImage;
  slides: ThingImage[];
};

export const thingGalleries: Record<string, ThingGallery> = {
  "microwave": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Panasonic_NN-SD69LS_20220410.jpg/960px-Panasonic_NN-SD69LS_20220410.jpg",
      "alt": "전자레인지 관련 사진 1",
      "credit": "Mrbeastmodeallday · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Panasonic_NN-SD69LS_20220410.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Panasonic_NN-SD69LS_20220410.jpg/960px-Panasonic_NN-SD69LS_20220410.jpg",
        "alt": "전자레인지 관련 사진 1",
        "credit": "Mrbeastmodeallday · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Panasonic_NN-SD69LS_20220410.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Original_cavity_magnetron%2C_1940_%289663811280%29.jpg",
        "alt": "전자레인지 관련 사진 4",
        "credit": "Science Museum London / Science and Society Picture Library · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Original_cavity_magnetron,_1940_(9663811280).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Wall_of_microwaves.JPG/960px-Wall_of_microwaves.JPG",
        "alt": "전자레인지 관련 사진 5",
        "credit": "Daniel Christensen (talk) · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wall_of_microwaves.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Raytheon_RadaRange_NS_Savannah_MD1.jpg/960px-Raytheon_RadaRange_NS_Savannah_MD1.jpg",
        "alt": "전자레인지 관련 사진 6",
        "credit": "Acroterion · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Raytheon_RadaRange_NS_Savannah_MD1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Sharp_1000W-R-21LC_commercial_microwave_oven_at_the_Live_Oak_DFAC%2C_Lackland_AFB%2C_Texas%2C_November_15%2C_2026.jpg/960px-Sharp_1000W-R-21LC_commercial_microwave_oven_at_the_Live_Oak_DFAC%2C_Lackland_AFB%2C_Texas%2C_November_15%2C_2026.jpg",
        "alt": "전자레인지 관련 사진 7",
        "credit": "Illegitimate Barrister · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sharp_1000W-R-21LC_commercial_microwave_oven_at_the_Live_Oak_DFAC,_Lackland_AFB,_Texas,_November_15,_2026.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Magnetron1.jpg",
        "alt": "전자레인지 관련 사진 7",
        "credit": "HCRS Home Labor Page · CC BY-SA 2.0 at · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetron1.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/16/Magnetron2.jpg",
        "alt": "전자레인지 관련 사진 7",
        "credit": "HCRS Home Labor Page · CC BY-SA 2.0 at · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetron2.jpg"
      }
    ]
  },
  "refrigerator": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/A_Samsung_Refrigerator.jpg/960px-A_Samsung_Refrigerator.jpg",
      "alt": "냉장고 관련 사진 1",
      "credit": "Kskhh · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:A_Samsung_Refrigerator.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/A_Samsung_Refrigerator.jpg/960px-A_Samsung_Refrigerator.jpg",
        "alt": "냉장고 관련 사진 1",
        "credit": "Kskhh · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_Samsung_Refrigerator.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Open_refrigerator_with_food_at_night.jpg/960px-Open_refrigerator_with_food_at_night.jpg",
        "alt": "냉장고 관련 사진 2",
        "credit": "W.carter · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Open_refrigerator_with_food_at_night.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Gorrie_Ice_Machine.png",
        "alt": "냉장고 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gorrie_Ice_Machine.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/AppareilCarr%C3%A9.jpg/960px-AppareilCarr%C3%A9.jpg",
        "alt": "냉장고 관련 사진 4",
        "credit": "Auguste Jahandier · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AppareilCarr%C3%A9.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Linde_cycle_1895_-1903_patent_cryo.jpg",
        "alt": "냉장고 관련 사진 5",
        "credit": "US uspto.gov · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linde_cycle_1895_-1903_patent_cryo.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/R%C3%B6ck_istv%C3%A1n_1896.jpg/960px-R%C3%B6ck_istv%C3%A1n_1896.jpg",
        "alt": "냉장고 관련 사진 7",
        "credit": "Vasárnapi Újság Magazine · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:R%C3%B6ck_istv%C3%A1n_1896.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f7/RefrigerationTS.png",
        "alt": "냉장고 관련 사진 7",
        "credit": "The original uploader was Keenan Pepper at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RefrigerationTS.png"
      }
    ]
  },
  "air-conditioner": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg/960px-MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg",
      "alt": "에어컨 관련 사진 1",
      "credit": "Dinkun Chen · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg/960px-MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg",
        "alt": "에어컨 관련 사진 1",
        "credit": "Dinkun Chen · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/DAIKIN_AIR_CONDITIONER_INDOOR_UNIT_%284%29.jpg/960px-DAIKIN_AIR_CONDITIONER_INDOOR_UNIT_%284%29.jpg",
        "alt": "에어컨 관련 사진 2",
        "credit": "Dinkun Chen · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DAIKIN_AIR_CONDITIONER_INDOOR_UNIT_(4).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Daikin_2014_%28cropped%29.jpg/960px-Daikin_2014_%28cropped%29.jpg",
        "alt": "에어컨 관련 사진 3",
        "credit": "Tokyo Metro 6000 series · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Daikin_2014_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/DAIKIN_AIR_CONDITIONER_INDOOR_UNIT.jpg/960px-DAIKIN_AIR_CONDITIONER_INDOOR_UNIT.jpg",
        "alt": "에어컨 관련 사진 4",
        "credit": "Dinkun Chen · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DAIKIN_AIR_CONDITIONER_INDOOR_UNIT.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Condizionatore_portatile_3.jpg/960px-Condizionatore_portatile_3.jpg",
        "alt": "에어컨 관련 사진 5",
        "credit": "Air fans · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Condizionatore_portatile_3.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/ACFujitsu2.jpg/960px-ACFujitsu2.jpg",
        "alt": "에어컨 관련 사진 6",
        "credit": "Raysonho @ Open Grid Scheduler / Grid Engine · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ACFujitsu2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/R%C3%B6ck_istv%C3%A1n_1896.jpg/960px-R%C3%B6ck_istv%C3%A1n_1896.jpg",
        "alt": "에어컨 관련 사진 7",
        "credit": "Vasárnapi Újság Magazine · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:R%C3%B6ck_istv%C3%A1n_1896.jpg"
      }
    ]
  },
  "washing-machine": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/LG_%EB%93%9C%EB%9F%BC%EC%84%B8%ED%83%81%EA%B8%B0%EC%99%80_%EC%8B%9D%EA%B8%B0%EC%84%B8%EC%B2%99%EA%B8%B0%2C_%EC%98%81%EA%B5%AD%EC%84%9C_%EB%AC%BC%EC%82%AC%EC%9A%A9_%ED%9A%A8%EC%9C%A8_%EC%B5%9C%EC%9A%B0%EC%88%98_%EC%A0%9C%ED%92%88_%EC%88%98%EC%83%81.jpg",
      "alt": "세탁기 관련 사진 1",
      "credit": "LG전자 · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:LG_%EB%93%9C%EB%9F%BC%EC%84%B8%ED%83%81%EA%B8%B0%EC%99%80_%EC%8B%9D%EA%B8%B0%EC%84%B8%EC%B2%99%EA%B8%B0,_%EC%98%81%EA%B5%AD%EC%84%9C_%EB%AC%BC%EC%82%AC%EC%9A%A9_%ED%9A%A8%EC%9C%A8_%EC%B5%9C%EC%9A%B0%EC%88%98_%EC%A0%9C%ED%92%88_%EC%88%98%EC%83%81.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/LG_%EB%93%9C%EB%9F%BC%EC%84%B8%ED%83%81%EA%B8%B0%EC%99%80_%EC%8B%9D%EA%B8%B0%EC%84%B8%EC%B2%99%EA%B8%B0%2C_%EC%98%81%EA%B5%AD%EC%84%9C_%EB%AC%BC%EC%82%AC%EC%9A%A9_%ED%9A%A8%EC%9C%A8_%EC%B5%9C%EC%9A%B0%EC%88%98_%EC%A0%9C%ED%92%88_%EC%88%98%EC%83%81.jpg",
        "alt": "세탁기 관련 사진 1",
        "credit": "LG전자 · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LG_%EB%93%9C%EB%9F%BC%EC%84%B8%ED%83%81%EA%B8%B0%EC%99%80_%EC%8B%9D%EA%B8%B0%EC%84%B8%EC%B2%99%EA%B8%B0,_%EC%98%81%EA%B5%AD%EC%84%9C_%EB%AC%BC%EC%82%AC%EC%9A%A9_%ED%9A%A8%EC%9C%A8_%EC%B5%9C%EC%9A%B0%EC%88%98_%EC%A0%9C%ED%92%88_%EC%88%98%EC%83%81.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Illustration_of_Jacob_Christian_Sch%C3%A4ffer%27s_washing_machine%2C_1766.jpg/960px-Illustration_of_Jacob_Christian_Sch%C3%A4ffer%27s_washing_machine%2C_1766.jpg",
        "alt": "세탁기 관련 사진 2",
        "credit": "Jacob Christian Schäffer · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Illustration_of_Jacob_Christian_Sch%C3%A4ffer%27s_washing_machine,_1766.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Pyykki-Maija_crank-operated_washing_machine%2C_1940s.jpg",
        "alt": "세탁기 관련 사진 3",
        "credit": "Helsinki City Museum · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pyykki-Maija_crank-operated_washing_machine,_1940s.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Fulling_mill_bockler.jpg",
        "alt": "세탁기 관련 사진 4",
        "credit": "Georg Andreas Böckler · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fulling_mill_bockler.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Electric_Rotor_Washer.JPG/960px-Electric_Rotor_Washer.JPG",
        "alt": "세탁기 관련 사진 5",
        "credit": "FilMys · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electric_Rotor_Washer.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Mineral_Wells_May_2017_22_%28The_Laumdronat_and_Washing_Machine_Museum_interior%29.jpg/960px-Mineral_Wells_May_2017_22_%28The_Laumdronat_and_Washing_Machine_Museum_interior%29.jpg",
        "alt": "세탁기 관련 사진 6",
        "credit": "Michael Barera · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mineral_Wells_May_2017_22_(The_Laumdronat_and_Washing_Machine_Museum_interior).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/%D0%97%D0%B0%D0%BB%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F_%D0%B8_%D1%81%D0%BB%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F_%D0%B0%D1%80%D0%BC%D0%B0%D1%82%D1%83%D1%80%D0%B0_%D1%81%D1%82%D0%B8%D1%80%D0%B0%D0%BB%D0%BA%D0%B8-%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%B0.jpg/960px-%D0%97%D0%B0%D0%BB%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F_%D0%B8_%D1%81%D0%BB%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F_%D0%B0%D1%80%D0%BC%D0%B0%D1%82%D1%83%D1%80%D0%B0_%D1%81%D1%82%D0%B8%D1%80%D0%B0%D0%BB%D0%BA%D0%B8-%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%B0.jpg",
        "alt": "세탁기 관련 사진 7",
        "credit": "Monoklon · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D0%97%D0%B0%D0%BB%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F_%D0%B8_%D1%81%D0%BB%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F_%D0%B0%D1%80%D0%BC%D0%B0%D1%82%D1%83%D1%80%D0%B0_%D1%81%D1%82%D0%B8%D1%80%D0%B0%D0%BB%D0%BA%D0%B8-%D0%B0%D0%B2%D1%82%D0%BE%D0%BC%D0%B0%D1%82%D0%B0.jpg"
      }
    ]
  },
  "vacuum-cleaner": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Numatic_Henry_vacuum_cleaner_%283308986870%29_%28cropped%29.jpg/960px-Numatic_Henry_vacuum_cleaner_%283308986870%29_%28cropped%29.jpg",
      "alt": "청소기 관련 사진 1",
      "credit": "Tnarik Innael from London · CC BY-SA 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Numatic_Henry_vacuum_cleaner_(3308986870)_(cropped).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Numatic_Henry_vacuum_cleaner_%283308986870%29_%28cropped%29.jpg/960px-Numatic_Henry_vacuum_cleaner_%283308986870%29_%28cropped%29.jpg",
        "alt": "청소기 관련 사진 1",
        "credit": "Tnarik Innael from London · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Numatic_Henry_vacuum_cleaner_(3308986870)_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/VacuumCleanerIXLMuseum.jpg/960px-VacuumCleanerIXLMuseum.jpg",
        "alt": "청소기 관련 사진 2",
        "credit": "Royalbroil · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VacuumCleanerIXLMuseum.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Hess_carpet_sweeper_patent_model.png",
        "alt": "청소기 관련 사진 3",
        "credit": "Underneaththesun · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hess_carpet_sweeper_patent_model.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/Vacuum_cleaner_1910.JPG",
        "alt": "청소기 관련 사진 5",
        "credit": "The Regina Company · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vacuum_cleaner_1910.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Early_electric_vacuum_cleaner%2C_circa_1908.jpg/960px-Early_electric_vacuum_cleaner%2C_circa_1908.jpg",
        "alt": "청소기 관련 사진 6",
        "credit": "Daderot · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Early_electric_vacuum_cleaner,_circa_1908.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Kirby_G5_upright_vacuum_cleaner_-_20140913.jpg/960px-Kirby_G5_upright_vacuum_cleaner_-_20140913.jpg",
        "alt": "청소기 관련 사진 7",
        "credit": "Thrapston2. · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kirby_G5_upright_vacuum_cleaner_-_20140913.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Hoover_1960_Vacuum_cleaner_img_1403.jpg/960px-Hoover_1960_Vacuum_cleaner_img_1403.jpg",
        "alt": "청소기 관련 사진 7",
        "credit": "Rama · CC BY-SA 2.0 fr · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hoover_1960_Vacuum_cleaner_img_1403.jpg"
      }
    ]
  },
  "hair-dryer": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Hairdryer_20101109.jpg/960px-Hairdryer_20101109.jpg",
      "alt": "헤어드라이어 관련 사진 1",
      "credit": "Batholith (talk) · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Hairdryer_20101109.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Hairdryer_20101109.jpg/960px-Hairdryer_20101109.jpg",
        "alt": "헤어드라이어 관련 사진 1",
        "credit": "Batholith (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hairdryer_20101109.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Braun_hair_dryer.jpg/960px-Braun_hair_dryer.jpg",
        "alt": "헤어드라이어 관련 사진 2",
        "credit": "Lewis Ronald · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Braun_hair_dryer.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9e/HairDryer.jpg",
        "alt": "헤어드라이어 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HairDryer.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/98/AEG_Foen_Nr72355_03_mod03_res.jpg",
        "alt": "헤어드라이어 관련 사진 4",
        "credit": "Phrontis · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AEG_Foen_Nr72355_03_mod03_res.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Hooded_dryer_for_infrared_hair_drying_at_hair_salon_-_shown_from_three_perspectives.jpg/960px-Hooded_dryer_for_infrared_hair_drying_at_hair_salon_-_shown_from_three_perspectives.jpg",
        "alt": "헤어드라이어 관련 사진 5",
        "credit": "File:Hooded dryer for infrared hair drying at hair salon - c · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hooded_dryer_for_infrared_hair_drying_at_hair_salon_-_shown_from_three_perspectives.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Sit-down_salon_hair_dryer.jpg/960px-Sit-down_salon_hair_dryer.jpg",
        "alt": "헤어드라이어 관련 사진 6",
        "credit": "UnifiedFunctionality · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sit-down_salon_hair_dryer.jpg"
      }
    ]
  },
  "induction-cooktop": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Kookplaat_inductie.JPG/960px-Kookplaat_inductie.JPG",
      "alt": "인덕션 관련 사진 1",
      "credit": "Erik1980 at Dutch Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Kookplaat_inductie.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Kookplaat_inductie.JPG/960px-Kookplaat_inductie.JPG",
        "alt": "인덕션 관련 사진 1",
        "credit": "Erik1980 at Dutch Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kookplaat_inductie.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/Early_induction_hob_cooker_%28Rankin_Kennedy%2C_Electrical_Installations%2C_Vol_II%2C_1909%29.jpg",
        "alt": "인덕션 관련 사진 2",
        "credit": "Andy Dingley (scanner) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Early_induction_hob_cooker_(Rankin_Kennedy,_Electrical_Installations,_Vol_II,_1909).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Induktionskochfeld_Spule.jpg/960px-Induktionskochfeld_Spule.jpg",
        "alt": "인덕션 관련 사진 3",
        "credit": "Wdwd · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Induktionskochfeld_Spule.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/InductionsStove_3.jpg",
        "alt": "인덕션 관련 사진 4",
        "credit": "Arkrishna at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:InductionsStove_3.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Induction_Cooktop_Rolling_Boil.jpg/960px-Induction_Cooktop_Rolling_Boil.jpg",
        "alt": "인덕션 관련 사진 5",
        "credit": "Wtshymanski (talk). · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Induction_Cooktop_Rolling_Boil.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Cool_Top_2_induction_cooktop_1972.jpg/960px-Cool_Top_2_induction_cooktop_1972.jpg",
        "alt": "인덕션 관련 사진 6",
        "credit": "Bill Moreland &amp; Terry Malarkey · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cool_Top_2_induction_cooktop_1972.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Foil_on_induction_cooktop.jpg/960px-Foil_on_induction_cooktop.jpg",
        "alt": "인덕션 관련 사진 7",
        "credit": "Wtshymanski · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Foil_on_induction_cooktop.jpg"
      }
    ]
  },
  "toaster": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Toaster_Filaments.JPG/960px-Toaster_Filaments.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "토스터 대표 사진",
      "credit": "Nick carson at en.wikipedia · CC BY 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Toaster_Filaments.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Toaster_Filaments.JPG/960px-Toaster_Filaments.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "토스터 대표 사진",
        "credit": "Nick carson at en.wikipedia · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Toaster_Filaments.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Toast-1.jpg/960px-Toast-1.jpg",
        "alt": "토스터 관련 사진 1",
        "credit": "Rainer Z ... · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Toast-1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Toast-2.jpg/960px-Toast-2.jpg",
        "alt": "토스터 관련 사진 2",
        "credit": "Rainer Z ... · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Toast-2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Black_%26_Decker_toaster_oven.jpg/960px-Black_%26_Decker_toaster_oven.jpg",
        "alt": "토스터 관련 사진 4",
        "credit": "Soli · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Black_%26_Decker_toaster_oven.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Conveyor_toaster.jpg/960px-Conveyor_toaster.jpg",
        "alt": "토스터 관련 사진 5",
        "credit": "Wtshymanski · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Conveyor_toaster.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/D12cord.jpg/960px-D12cord.jpg",
        "alt": "토스터 관련 사진 6",
        "credit": "Eric Norcross · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:D12cord.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/General_Electric_Model_D-12_toaster%2C_1910s.jpg/960px-General_Electric_Model_D-12_toaster%2C_1910s.jpg",
        "alt": "토스터 관련 사진 7",
        "credit": "Daderot · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:General_Electric_Model_D-12_toaster,_1910s.jpg"
      }
    ]
  },
  "lithium-ion-battery": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Li_ion_laptop_battery.jpg/960px-Li_ion_laptop_battery.jpg",
      "alt": "리튬이온 배터리 관련 사진 1",
      "credit": "Kristoferb · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Li_ion_laptop_battery.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Li_ion_laptop_battery.jpg/960px-Li_ion_laptop_battery.jpg",
        "alt": "리튬이온 배터리 관련 사진 1",
        "credit": "Kristoferb · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Li_ion_laptop_battery.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Lithium-Ionen-Accumulator.jpg/960px-Lithium-Ionen-Accumulator.jpg",
        "alt": "리튬이온 배터리 관련 사진 2",
        "credit": "Claus Ableiter · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lithium-Ionen-Accumulator.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Lithium-Ion_Cell_cylindric.JPG/960px-Lithium-Ion_Cell_cylindric.JPG",
        "alt": "리튬이온 배터리 관련 사진 3",
        "credit": "RudolfSimon · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lithium-Ion_Cell_cylindric.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lithium_Ionen_Akku_%C3%9Cberwachungselektronik.jpg/960px-Lithium_Ionen_Akku_%C3%9Cberwachungselektronik.jpg",
        "alt": "리튬이온 배터리 관련 사진 4",
        "credit": "selbst fotografiert. Oldobelix at German Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lithium_Ionen_Akku_%C3%9Cberwachungselektronik.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Liion-18650-AA-battery.jpg",
        "alt": "리튬이온 배터리 관련 사진 5",
        "credit": "Lead holder · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Liion-18650-AA-battery.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Nissan_Leaf_012.JPG/960px-Nissan_Leaf_012.JPG",
        "alt": "리튬이온 배터리 관련 사진 6",
        "credit": "Tennen-Gas · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nissan_Leaf_012.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/2010-_Grid_energy_storage_%28US%29.svg/960px-2010-_Grid_energy_storage_%28US%29.svg.png",
        "alt": "리튬이온 배터리 관련 사진 7",
        "credit": "RCraig09 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2010-_Grid_energy_storage_(US).svg"
      }
    ]
  },
  "solar-panel": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Solar_panels_on_a_roof.jpg/960px-Solar_panels_on_a_roof.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "태양광 패널 대표 사진",
      "credit": "Pujanak · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Solar_panels_on_a_roof.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Solar_panels_on_a_roof.jpg/960px-Solar_panels_on_a_roof.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "태양광 패널 대표 사진",
        "credit": "Pujanak · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Solar_panels_on_a_roof.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg/960px-Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg",
        "alt": "태양광 패널 관련 사진 1",
        "credit": "Wikipedeon · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Photovoltaik_Dachanlage_Hannover_-_Schwarze_Heide_-_1_MW.jpg/960px-Photovoltaik_Dachanlage_Hannover_-_Schwarze_Heide_-_1_MW.jpg",
        "alt": "태양광 패널 관련 사진 2",
        "credit": "AleSpa · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Photovoltaik_Dachanlage_Hannover_-_Schwarze_Heide_-_1_MW.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/%D0%A1%D0%BE%D0%BB%D0%BD%D0%B5%D1%87%D0%BD%D0%B0%D1%8F_%D0%BF%D0%B0%D0%BD%D0%B5%D0%BB%D1%8C_-_%D1%84%D0%BE%D1%82%D0%BE%D0%B3%D1%80%D0%B0%D1%84_%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B9_%D0%9C%D0%B8%D1%85%D0%B5%D0%BB%D1%8C.jpg/960px-%D0%A1%D0%BE%D0%BB%D0%BD%D0%B5%D1%87%D0%BD%D0%B0%D1%8F_%D0%BF%D0%B0%D0%BD%D0%B5%D0%BB%D1%8C_-_%D1%84%D0%BE%D1%82%D0%BE%D0%B3%D1%80%D0%B0%D1%84_%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B9_%D0%9C%D0%B8%D1%85%D0%B5%D0%BB%D1%8C.jpg",
        "alt": "태양광 패널 관련 사진 3",
        "credit": "Сергей Михель · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D0%BB%D0%BD%D0%B5%D1%87%D0%BD%D0%B0%D1%8F_%D0%BF%D0%B0%D0%BD%D0%B5%D0%BB%D1%8C_-_%D1%84%D0%BE%D1%82%D0%BE%D0%B3%D1%80%D0%B0%D1%84_%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B9_%D0%9C%D0%B8%D1%85%D0%B5%D0%BB%D1%8C.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/World_solar_generation_yearly.png/960px-World_solar_generation_yearly.png",
        "alt": "태양광 패널 관련 사진 4",
        "credit": "Wizmut · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_solar_generation_yearly.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/From_a_solar_cell_to_a_PV_system.svg/960px-From_a_solar_cell_to_a_PV_system.svg.png",
        "alt": "태양광 패널 관련 사진 5",
        "credit": "Rfassbind · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:From_a_solar_cell_to_a_PV_system.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Global_photovoltaics_market_share_by_technology_1980-2021.svg/960px-Global_photovoltaics_market_share_by_technology_1980-2021.svg.png",
        "alt": "태양광 패널 관련 사진 6",
        "credit": "Sauberstauber · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Global_photovoltaics_market_share_by_technology_1980-2021.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Thin_Film_Flexible_Solar_PV_Installation_2.JPG/960px-Thin_Film_Flexible_Solar_PV_Installation_2.JPG",
        "alt": "태양광 패널 관련 사진 7",
        "credit": "Fieldsken Ken Fields · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thin_Film_Flexible_Solar_PV_Installation_2.JPG"
      }
    ]
  },
  "wind-turbine": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Windmills_D1-D4_%28Thornton_Bank%29.jpg/960px-Windmills_D1-D4_%28Thornton_Bank%29.jpg",
      "alt": "풍력 발전기 관련 사진 1",
      "credit": "Hans Hillewaert · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Windmills_D1-D4_(Thornton_Bank).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Windmills_D1-D4_%28Thornton_Bank%29.jpg/960px-Windmills_D1-D4_%28Thornton_Bank%29.jpg",
        "alt": "풍력 발전기 관련 사진 1",
        "credit": "Hans Hillewaert · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Windmills_D1-D4_(Thornton_Bank).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/%D8%A2%D8%B3%D8%A8%D8%A7%D8%AF_%D9%86%D8%B4%D8%AA%DB%8C%D9%81%D8%A7%D9%86.jpg/960px-%D8%A2%D8%B3%D8%A8%D8%A7%D8%AF_%D9%86%D8%B4%D8%AA%DB%8C%D9%81%D8%A7%D9%86.jpg",
        "alt": "풍력 발전기 관련 사진 2",
        "credit": "MorvaridiMeraj · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D8%A2%D8%B3%D8%A8%D8%A7%D8%AF_%D9%86%D8%B4%D8%AA%DB%8C%D9%81%D8%A7%D9%86.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Friedlander_Wind_Turbine_1883.jpg",
        "alt": "풍력 발전기 관련 사진 3",
        "credit": "Lisa-Maria Eitler, MA, IG Windkraft, Tel. +43 660 20 50 757  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Friedlander_Wind_Turbine_1883.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/James_Blyth%27s_1891_windmill.jpg",
        "alt": "풍력 발전기 관련 사진 4",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:James_Blyth%27s_1891_windmill.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/Wind_turbine_1888_Charles_Brush.jpg",
        "alt": "풍력 발전기 관련 사진 5",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wind_turbine_1888_Charles_Brush.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/de/Scout_moor_gearbox%2C_rotor_shaft_and_brake_assembly.jpg",
        "alt": "풍력 발전기 관련 사진 7",
        "credit": "Paul Anderson · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Scout_moor_gearbox,_rotor_shaft_and_brake_assembly.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Wb_deichh_drei_kuhs.jpg/960px-Wb_deichh_drei_kuhs.jpg",
        "alt": "풍력 발전기 관련 사진 7",
        "credit": "Dirk Ingo Franke · CC BY-SA 2.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wb_deichh_drei_kuhs.jpg"
      }
    ]
  },
  "transformer": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Philips_N4422_without_background.png/960px-Philips_N4422_without_background.png",
      "alt": "변압기 관련 사진 1",
      "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Philips_N4422_without_background.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Philips_N4422_without_background.png/960px-Philips_N4422_without_background.png",
        "alt": "변압기 관련 사진 1",
        "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Philips_N4422_without_background.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Transformer_IEC.svg/960px-Transformer_IEC.svg.png",
        "alt": "변압기 관련 사진 2",
        "credit": "im_tau · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transformer_IEC.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Transformer_under_load_%28alternative_version%29.svg/960px-Transformer_under_load_%28alternative_version%29.svg.png",
        "alt": "변압기 관련 사진 3",
        "credit": "Gutten på Hemsen · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transformer_under_load_(alternative_version).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Transformer3d_col3.svg/960px-Transformer3d_col3.svg.png",
        "alt": "변압기 관련 사진 4",
        "credit": "BillC at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transformer3d_col3.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Transformer_Flux.svg/960px-Transformer_Flux.svg.png",
        "alt": "변압기 관련 사진 5",
        "credit": "Fred the Oyster · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transformer_Flux.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Transformer_equivalent_circuit.svg/960px-Transformer_equivalent_circuit.svg.png",
        "alt": "변압기 관련 사진 6",
        "credit": "BillC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transformer_equivalent_circuit.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Instrument_Transformer_LV_terminals.jpg/960px-Instrument_Transformer_LV_terminals.jpg",
        "alt": "변압기 관련 사진 7",
        "credit": "Wordtwist · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Instrument_Transformer_LV_terminals.jpg"
      }
    ]
  },
  "electric-motor": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/VEM_motor_Wernigerode.png/960px-VEM_motor_Wernigerode.png",
      "alt": "전기 모터 관련 사진 1",
      "credit": "VEM motors GmbH · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:VEM_motor_Wernigerode.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/VEM_motor_Wernigerode.png/960px-VEM_motor_Wernigerode.png",
        "alt": "전기 모터 관련 사진 1",
        "credit": "VEM motors GmbH · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VEM_motor_Wernigerode.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Stator_and_rotor_by_Zureks.JPG/960px-Stator_and_rotor_by_Zureks.JPG",
        "alt": "전기 모터 관련 사진 2",
        "credit": "Zureks · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stator_and_rotor_by_Zureks.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Salient-pole_rotor.png",
        "alt": "전기 모터 관련 사진 3",
        "credit": "Sumwon1234 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Salient-pole_rotor.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Universal_motor_commutator.jpg",
        "alt": "전기 모터 관련 사진 4",
        "credit": "Original work: Ulfbastel Derived work: Chetvorno · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Universal_motor_commutator.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/05/Faraday_magnetic_rotation.jpg",
        "alt": "전기 모터 관련 사진 5",
        "credit": "Michael Faraday · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Faraday_magnetic_rotation.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/98/Jedlik_motor.jpg",
        "alt": "전기 모터 관련 사진 6",
        "credit": "http://www.jedliktarsasag.hu/ · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Jedlik_motor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/An_electric_motor_presented_to_Kelvin_by_James_Joule_in_1842%2C_Hunterian_Museum%2C_Glasgow.jpg/960px-An_electric_motor_presented_to_Kelvin_by_James_Joule_in_1842%2C_Hunterian_Museum%2C_Glasgow.jpg",
        "alt": "전기 모터 관련 사진 7",
        "credit": "Stephencdickson · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:An_electric_motor_presented_to_Kelvin_by_James_Joule_in_1842,_Hunterian_Museum,_Glasgow.jpg"
      }
    ]
  },
  "generator": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Modern_Steam_Turbine_Generator.jpg/960px-Modern_Steam_Turbine_Generator.jpg",
      "alt": "발전기 관련 사진 1",
      "credit": "NRC · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Modern_Steam_Turbine_Generator.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Modern_Steam_Turbine_Generator.jpg/960px-Modern_Steam_Turbine_Generator.jpg",
        "alt": "발전기 관련 사진 1",
        "credit": "NRC · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Modern_Steam_Turbine_Generator.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Generator-20071117.jpg/960px-Generator-20071117.jpg",
        "alt": "발전기 관련 사진 2",
        "credit": "Peter Van den Bossche from Mechelen, Belgium · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Generator-20071117.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Faraday_disk_generator.jpg/960px-Faraday_disk_generator.jpg",
        "alt": "발전기 관련 사진 3",
        "credit": "Émile Alglave · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Faraday_disk_generator.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/10/Wechselstromerzeuger_Crop_LevelAdj.jpg",
        "alt": "발전기 관련 사진 4",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wechselstromerzeuger_Crop_LevelAdj.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/High-Current_Copper-Brush_Commutated_Dynamo.jpg/960px-High-Current_Copper-Brush_Commutated_Dynamo.jpg",
        "alt": "발전기 관련 사진 5",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:High-Current_Copper-Brush_Commutated_Dynamo.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Ferranti_two-phase_generator_set_%28Rankin_Kennedy%2C_Electrical_Installations%2C_Vol_III%2C_1903%29.jpg/960px-Ferranti_two-phase_generator_set_%28Rankin_Kennedy%2C_Electrical_Installations%2C_Vol_III%2C_1903%29.jpg",
        "alt": "발전기 관련 사진 6",
        "credit": "Andy Dingley (scanner) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ferranti_two-phase_generator_set_(Rankin_Kennedy,_Electrical_Installations,_Vol_III,_1903).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Murray_Alternator_with_Belt-Driven_Exciter.jpg",
        "alt": "발전기 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Murray_Alternator_with_Belt-Driven_Exciter.jpg"
      }
    ]
  },
  "transistor": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Transbauformen.jpg",
      "alt": "반도체(트랜지스터) 관련 사진 1",
      "credit": "Ulfbastel · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Transbauformen.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Transbauformen.jpg",
        "alt": "반도체(트랜지스터) 관련 사진 1",
        "credit": "Ulfbastel · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transbauformen.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/MOSFET_Structure.png",
        "alt": "반도체(트랜지스터) 관련 사진 2",
        "credit": "Brews ohare · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MOSFET_Structure.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Replica-of-first-transistor.jpg",
        "alt": "반도체(트랜지스터) 관련 사진 5",
        "credit": "Federal employee · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Kt315b.jpg/960px-Kt315b.jpg",
        "alt": "반도체(트랜지스터) 관련 사진 4",
        "credit": "[Tycho], http://shansov.net · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kt315b.jpg"
      }
    ]
  },
  "led": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/cb/RBG-LED.jpg",
      "alt": "LED 관련 사진 1",
      "credit": "PiccoloNamek · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:RBG-LED.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cb/RBG-LED.jpg",
        "alt": "LED 관련 사진 1",
        "credit": "PiccoloNamek · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RBG-LED.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/LED%2C_5mm%2C_green_%28en%29.svg/960px-LED%2C_5mm%2C_green_%28en%29.svg.png",
        "alt": "LED 관련 사진 2",
        "credit": "Inductiveload · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LED,_5mm,_green_(en).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Surface_mount_LED_close_up_image.png/960px-Surface_mount_LED_close_up_image.png",
        "alt": "LED 관련 사진 3",
        "credit": "Unconventional2 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Surface_mount_LED_close_up_image.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/Br20_1.jpg",
        "alt": "LED 관련 사진 4",
        "credit": "Led-neolight · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Br20_1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Blue_light_emitting_diodes_over_a_proto-board.jpg/960px-Blue_light_emitting_diodes_over_a_proto-board.jpg",
        "alt": "LED 관련 사진 5",
        "credit": "Gussisaurio · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blue_light_emitting_diodes_over_a_proto-board.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Herb_Maruska_original_blue_LED_College_of_New_Jersey_Sarnoff_Collection.png/960px-Herb_Maruska_original_blue_LED_College_of_New_Jersey_Sarnoff_Collection.png",
        "alt": "LED 관련 사진 6",
        "credit": "Mariel Carr, Videographer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Herb_Maruska_original_blue_LED_College_of_New_Jersey_Sarnoff_Collection.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/RGB_LED_Spectrum.svg/960px-RGB_LED_Spectrum.svg.png",
        "alt": "LED 관련 사진 7",
        "credit": "Tijl Schepens · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RGB_LED_Spectrum.svg"
      }
    ]
  },
  "touchscreen": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Scrolling_on_phone_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "스마트폰 터치스크린 대표 사진",
      "credit": "Japanexperterna.se · CC BY-SA 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Scrolling_on_phone_(cropped).jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Scrolling_on_phone_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "스마트폰 터치스크린 대표 사진",
        "credit": "Japanexperterna.se · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Scrolling_on_phone_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Ecobee4_on_the_wall_from_an_angle_showing_home_screen.jpg/960px-Ecobee4_on_the_wall_from_an_angle_showing_home_screen.jpg",
        "alt": "스마트폰 터치스크린 관련 사진 2",
        "credit": "Shadowncs · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ecobee4_on_the_wall_from_an_angle_showing_home_screen.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/CERN-Stumpe_Capacitance_Touchscreen.jpg/960px-CERN-Stumpe_Capacitance_Touchscreen.jpg",
        "alt": "스마트폰 터치스크린 관련 사진 3",
        "credit": "Maximilien Brice · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CERN-Stumpe_Capacitance_Touchscreen.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Capacitive_touchscreen.jpg/960px-Capacitive_touchscreen.jpg",
        "alt": "스마트폰 터치스크린 관련 사진 4",
        "credit": "Medvedev · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Capacitive_touchscreen.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Casio_TC500_Touch_Sensor_Watch.jpg/960px-Casio_TC500_Touch_Sensor_Watch.jpg",
        "alt": "스마트폰 터치스크린 관련 사진 5",
        "credit": "Binarysequence · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Casio_TC500_Touch_Sensor_Watch.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Platovterm1981.jpg",
        "alt": "스마트폰 터치스크린 관련 사진 6",
        "credit": "Mtnman79 [1] · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Platovterm1981.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Infrared_touchscreen_pcb.jpg/960px-Infrared_touchscreen_pcb.jpg",
        "alt": "스마트폰 터치스크린 관련 사진 7",
        "credit": "Jrw01 · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Infrared_touchscreen_pcb.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Capacitive_Stylus.jpg",
        "alt": "스마트폰 터치스크린 관련 사진 7",
        "credit": "NormMonkey · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Capacitive_Stylus.jpg"
      }
    ]
  },
  "speaker": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/Sansui_SP-100.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "스피커 대표 사진",
      "credit": "Ookami-no-rei · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Sansui_SP-100.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/Sansui_SP-100.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "스피커 대표 사진",
        "credit": "Ookami-no-rei · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sansui_SP-100.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Electrodynamic-loudspeaker.png",
        "alt": "스피커 관련 사진 1",
        "credit": "Svjo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electrodynamic-loudspeaker.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/79/Loudspeaker-bass.png",
        "alt": "스피커 관련 사진 5",
        "credit": "Svjo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Loudspeaker-bass.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/41/Midrange-speaker.png",
        "alt": "스피커 관련 사진 6",
        "credit": "Svjo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Midrange-speaker.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/Tweeter.png",
        "alt": "스피커 관련 사진 7",
        "credit": "Svjo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tweeter.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Magnepan_MG1.jpg",
        "alt": "스피커 관련 사진 5",
        "credit": "No machine-readable author provided. Adol Christin~commonswi · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnepan_MG1.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/4-Wege_Lautsprecher.jpg",
        "alt": "스피커 관련 사진 6",
        "credit": "Metoc · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:4-Wege_Lautsprecher.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Lautsprecher_4-wege_2.jpg/960px-Lautsprecher_4-wege_2.jpg",
        "alt": "스피커 관련 사진 7",
        "credit": "Unknown · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lautsprecher_4-wege_2.jpg"
      }
    ]
  },
  "wifi-router": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/D-Link_DI-524.jpg/960px-D-Link_DI-524.jpg",
      "alt": "와이파이 공유기 관련 사진 1",
      "credit": "Weihao Chiu @ Chinese Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:D-Link_DI-524.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/D-Link_DI-524.jpg/960px-D-Link_DI-524.jpg",
        "alt": "와이파이 공유기 관련 사진 1",
        "credit": "Weihao Chiu @ Chinese Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:D-Link_DI-524.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Wireless_router%2C_internal_components_%28LevelOne_WBR-6002%29.jpg/960px-Wireless_router%2C_internal_components_%28LevelOne_WBR-6002%29.jpg",
        "alt": "와이파이 공유기 관련 사진 2",
        "credit": "Mk2010 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Linksys-Wireless-G-Router.jpg/960px-Linksys-Wireless-G-Router.jpg",
        "alt": "와이파이 공유기 관련 사진 3",
        "credit": "Evan-Amos · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linksys-Wireless-G-Router.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Maszt_radiowy_w_Konstantynowie.jpg/960px-Maszt_radiowy_w_Konstantynowie.jpg",
        "alt": "와이파이 공유기 관련 사진 4",
        "credit": "R. Kreyser · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Maszt_radiowy_w_Konstantynowie.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/TP-Link_AX1500_Wi-Fi_6_Router_Front.jpg/960px-TP-Link_AX1500_Wi-Fi_6_Router_Front.jpg",
        "alt": "와이파이 공유기 관련 사진 5",
        "credit": "Abhi25t · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:TP-Link_AX1500_Wi-Fi_6_Router_Front.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Apple_Airport_Extreme_802.11g_card.jpg/960px-Apple_Airport_Extreme_802.11g_card.jpg",
        "alt": "와이파이 공유기 관련 사진 6",
        "credit": "Sgroey · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Apple_Airport_Extreme_802.11g_card.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/SSID_ESS.svg/960px-SSID_ESS.svg.png",
        "alt": "와이파이 공유기 관련 사진 7",
        "credit": "Boberchik · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SSID_ESS.svg"
      }
    ]
  },
  "digital-camera": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Canon_PowerShot_A95_-_front_and_back.jpg",
      "alt": "디지털 카메라 관련 사진 1",
      "credit": "Fir0002 (composite version by Matt57) · GFDL 1.2 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Canon_PowerShot_A95_-_front_and_back.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Canon_PowerShot_A95_-_front_and_back.jpg",
        "alt": "디지털 카메라 관련 사진 1",
        "credit": "Fir0002 (composite version by Matt57) · GFDL 1.2 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Canon_PowerShot_A95_-_front_and_back.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Hasselblad_503CW_V96C.jpg/960px-Hasselblad_503CW_V96C.jpg",
        "alt": "디지털 카메라 관련 사진 2",
        "credit": "Hannes Grobe · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hasselblad_503CW_V96C.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Ccd-sensor.jpg/960px-Ccd-sensor.jpg",
        "alt": "디지털 카메라 관련 사진 3",
        "credit": "C-M · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ccd-sensor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Partly_disassembled_Lumix_digital_camera.jpg/960px-Partly_disassembled_Lumix_digital_camera.jpg",
        "alt": "디지털 카메라 관련 사진 4",
        "credit": "Steve Jurvetson from Menlo Park, USA · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Partly_disassembled_Lumix_digital_camera.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Bayer_pattern_on_sensor.svg/960px-Bayer_pattern_on_sensor.svg.png",
        "alt": "디지털 카메라 관련 사진 5",
        "credit": "en:User:Cburnett · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bayer_pattern_on_sensor.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/SensorSizes.svg/960px-SensorSizes.svg.png",
        "alt": "디지털 카메라 관련 사진 7",
        "credit": "Hotshot977. Subsequently reworked extensively by User:Moxfyr · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SensorSizes.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/MicroDrive1GB.jpg/960px-MicroDrive1GB.jpg",
        "alt": "디지털 카메라 관련 사진 7",
        "credit": "Photograph and postprocessing: Andreas Frank, Munich, German · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MicroDrive1GB.jpg"
      }
    ]
  },
  "optical-fiber": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg",
      "alt": "광섬유 관련 사진 1",
      "credit": "BigRiz · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Fibreoptic.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg",
        "alt": "광섬유 관련 사진 1",
        "credit": "BigRiz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fibreoptic.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Fiber_optic_illuminated.jpg/960px-Fiber_optic_illuminated.jpg",
        "alt": "광섬유 관련 사진 2",
        "credit": "Hustvedt · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/DanielColladon%27s_Lightfountain_or_Lightpipe%2CLaNature%28magazine%29%2C1884.JPG",
        "alt": "광섬유 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DanielColladon%27s_Lightfountain_or_Lightpipe,LaNature(magazine),1884.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Optical-fibre-junction-box.jpg/960px-Optical-fibre-junction-box.jpg",
        "alt": "광섬유 관련 사진 4",
        "credit": "Alby (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Optical-fibre-junction-box.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/OpticFiber.jpg/960px-OpticFiber.jpg",
        "alt": "광섬유 관련 사진 5",
        "credit": "Etan J. Tal · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:OpticFiber.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Looking_at_optical_fibres_in_the_dark.jpg/960px-Looking_at_optical_fibres_in_the_dark.jpg",
        "alt": "광섬유 관련 사진 6",
        "credit": "Annatsach · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Looking_at_optical_fibres_in_the_dark.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Optical_fiber_types.svg/960px-Optical_fiber_types.svg.png",
        "alt": "광섬유 관련 사진 7",
        "credit": "Mrzeon · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Optical_fiber_types.svg"
      }
    ]
  },
  "hard-disk": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/ST3320620AS.jpg/960px-ST3320620AS.jpg",
      "alt": "하드디스크 관련 사진 1",
      "credit": "User5515 · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:ST3320620AS.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/ST3320620AS.jpg/960px-ST3320620AS.jpg",
        "alt": "하드디스크 관련 사진 1",
        "credit": "User5515 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ST3320620AS.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Seagate_Hard_Drive_Back_Side.jpg/960px-Seagate_Hard_Drive_Back_Side.jpg",
        "alt": "하드디스크 관련 사진 2",
        "credit": "User5515 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seagate_Hard_Drive_Back_Side.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/2019_Rozebrane_dyski_twarde.jpg/960px-2019_Rozebrane_dyski_twarde.jpg",
        "alt": "하드디스크 관련 사진 3",
        "credit": "Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2019_Rozebrane_dyski_twarde.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/IBM_350_RAMAC.jpg",
        "alt": "하드디스크 관련 사진 4",
        "credit": "vnunet.com · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:IBM_350_RAMAC.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/MagneticMedia.svg/960px-MagneticMedia.svg.png",
        "alt": "하드디스크 관련 사진 5",
        "credit": "MagneticMedia_en.png: The original uploader was BlankAxolotl · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MagneticMedia.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Aufnahme_einzelner_Magnetisierungen_gespeicherter_Bits_auf_einem_Festplatten-Platter..jpg",
        "alt": "하드디스크 관련 사진 6",
        "credit": "Matesy GmbH · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aufnahme_einzelner_Magnetisierungen_gespeicherter_Bits_auf_einem_Festplatten-Platter..jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Perpendicular_Recording_Diagram.svg/960px-Perpendicular_Recording_Diagram.svg.png",
        "alt": "하드디스크 관련 사진 7",
        "credit": "TyIzaeL · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Perpendicular_Recording_Diagram.svg"
      }
    ]
  },
  "power-strip": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Tricklestar_Plug_Strip.jpg/960px-Tricklestar_Plug_Strip.jpg",
      "alt": "멀티탭 관련 사진 1",
      "credit": "SurgeIntern · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Tricklestar_Plug_Strip.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Tricklestar_Plug_Strip.jpg/960px-Tricklestar_Plug_Strip.jpg",
        "alt": "멀티탭 관련 사진 1",
        "credit": "SurgeIntern · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tricklestar_Plug_Strip.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Socket_5.jpg/960px-Socket_5.jpg",
        "alt": "멀티탭 관련 사진 2",
        "credit": "Firstfreddy · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Socket_5.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Master-Slave-Steckdose.jpg/960px-Master-Slave-Steckdose.jpg",
        "alt": "멀티탭 관련 사진 3",
        "credit": "Crazy1880 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Master-Slave-Steckdose.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Italian_power_strip.jpg",
        "alt": "멀티탭 관련 사진 4",
        "credit": "Chamaeleon · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Italian_power_strip.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/2_French_extension_leads.JPG/960px-2_French_extension_leads.JPG",
        "alt": "멀티탭 관련 사진 5",
        "credit": "Ziltro at en.wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2_French_extension_leads.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Surge_suppressor.jpg/960px-Surge_suppressor.jpg",
        "alt": "멀티탭 관련 사진 6",
        "credit": "Encryptedruler · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Surge_suppressor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Australian_10_A_Power_Board_with_Overload_Protection.jpg/960px-Australian_10_A_Power_Board_with_Overload_Protection.jpg",
        "alt": "멀티탭 관련 사진 7",
        "credit": "Fredquint · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Australian_10_A_Power_Board_with_Overload_Protection.jpg"
      }
    ]
  },
  "circuit-breaker": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/AEG_Circuit_breaker_type_ME_800_%281%29.JPG/960px-AEG_Circuit_breaker_type_ME_800_%281%29.JPG",
      "alt": "차단기(두꺼비집) 관련 사진 1",
      "credit": "S.J. de Waard · CC BY 2.5 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:AEG_Circuit_breaker_type_ME_800_(1).JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/AEG_Circuit_breaker_type_ME_800_%281%29.JPG/960px-AEG_Circuit_breaker_type_ME_800_%281%29.JPG",
        "alt": "차단기(두꺼비집) 관련 사진 1",
        "credit": "S.J. de Waard · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AEG_Circuit_breaker_type_ME_800_(1).JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Four_1_pole_circuit_breakers_fitted_in_a_meter_box.jpg/960px-Four_1_pole_circuit_breakers_fitted_in_a_meter_box.jpg",
        "alt": "차단기(두꺼비집) 관련 사진 2",
        "credit": "Bidgee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Four_1_pole_circuit_breakers_fitted_in_a_meter_box.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Arc-chute_1.21.1.jpg/960px-Arc-chute_1.21.1.jpg",
        "alt": "차단기(두꺼비집) 관련 사진 3",
        "credit": "Binarysequence · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Arc-chute_1.21.1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Standard_Trip_Characteristic_of_a_Thermomagnetic_Circuit_Breaker.svg/960px-Standard_Trip_Characteristic_of_a_Thermomagnetic_Circuit_Breaker.svg.png",
        "alt": "차단기(두꺼비집) 관련 사진 4",
        "credit": "Biezl · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Standard_Trip_Characteristic_of_a_Thermomagnetic_Circuit_Breaker.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/LargeCircuitBreaker.jpg",
        "alt": "차단기(두꺼비집) 관련 사진 5",
        "credit": "Ali@gwc.org.uk · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LargeCircuitBreaker.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/90/SHT-06.jpg",
        "alt": "차단기(두꺼비집) 관련 사진 6",
        "credit": "Djowendj · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SHT-06.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Breaker3phase2a_proc.jpg/960px-Breaker3phase2a_proc.jpg",
        "alt": "차단기(두꺼비집) 관련 사진 7",
        "credit": "Glogger · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Breaker3phase2a_proc.jpg"
      }
    ]
  },
  "fuse": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/97/G-Sicherung_ausgel%C3%B6st.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "퓨즈 대표 사진",
      "credit": "SLXViper · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:G-Sicherung_ausgel%C3%B6st.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/97/G-Sicherung_ausgel%C3%B6st.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "퓨즈 대표 사진",
        "credit": "SLXViper · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:G-Sicherung_ausgel%C3%B6st.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Myslivna%2C_taven%C3%AD_pojistky_%28011%29_%28cropped%29.jpg/960px-Myslivna%2C_taven%C3%AD_pojistky_%28011%29_%28cropped%29.jpg",
        "alt": "퓨즈 관련 사진 1",
        "credit": "Juandev · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Myslivna,_taven%C3%AD_pojistky_(011)_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Industrial_NH1_Fuse_100A.jpg/960px-Industrial_NH1_Fuse_100A.jpg",
        "alt": "퓨즈 관련 사진 2",
        "credit": "Medvedev · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Industrial_NH1_Fuse_100A.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/92/Fuseholders_no-bg.jpg",
        "alt": "퓨즈 관련 사진 3",
        "credit": "Noggo (talk) 20:19, 15 October 2015 (UTC) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fuseholders_no-bg.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Cartridge_Fuse.svg/960px-Cartridge_Fuse.svg.png",
        "alt": "퓨즈 관련 사진 4",
        "credit": "Hk kng · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cartridge_Fuse.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Electrical_fuses%2C_blade_type.svg/960px-Electrical_fuses%2C_blade_type.svg.png",
        "alt": "퓨즈 관련 사진 5",
        "credit": "Havarhen · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electrical_fuses,_blade_type.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Blown_Fuse_Cutout_640.jpg",
        "alt": "퓨즈 관련 사진 6",
        "credit": "Wtshymanski (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blown_Fuse_Cutout_640.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Fuse_115kv_640.jpg",
        "alt": "퓨즈 관련 사진 7",
        "credit": "Wtshymanski (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fuse_115kv_640.jpg"
      }
    ]
  },
  "fire-extinguisher": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/FireExtinguisherABC.jpg/960px-FireExtinguisherABC.jpg",
      "alt": "소화기 관련 사진 1",
      "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:FireExtinguisherABC.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/FireExtinguisherABC.jpg/960px-FireExtinguisherABC.jpg",
        "alt": "소화기 관련 사진 1",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FireExtinguisherABC.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Wheeled_fire_extinguisher.jpg/960px-Wheeled_fire_extinguisher.jpg",
        "alt": "소화기 관련 사진 2",
        "credit": "z22 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wheeled_fire_extinguisher.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Fire_grenade_P1950083.jpg/960px-Fire_grenade_P1950083.jpg",
        "alt": "소화기 관련 사진 3",
        "credit": "David.Monniaux · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fire_grenade_P1950083.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Blythe_House%2C_Science_Museum_14_-_cut_fire_extinguishers.JPG/960px-Blythe_House%2C_Science_Museum_14_-_cut_fire_extinguishers.JPG",
        "alt": "소화기 관련 사진 4",
        "credit": "Andy Mabbett · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blythe_House,_Science_Museum_14_-_cut_fire_extinguishers.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Snohomish_-_Blackman_House_Museum_-_Comet_fire_extinguisher_02.jpg/960px-Snohomish_-_Blackman_House_Museum_-_Comet_fire_extinguisher_02.jpg",
        "alt": "소화기 관련 사진 5",
        "credit": "Joe Mabel · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Snohomish_-_Blackman_House_Museum_-_Comet_fire_extinguisher_02.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Childs_soda-acid.JPG",
        "alt": "소화기 관련 사진 6",
        "credit": "Firetech117 (talk) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Childs_soda-acid.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Foam_extinguisher.jpg",
        "alt": "소화기 관련 사진 7",
        "credit": "Firetech117 (talk) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Foam_extinguisher.jpg"
      }
    ]
  },
  "seatbelt": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/Seat_belt_BX.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "안전벨트 대표 사진",
      "credit": "M.Minderhoud · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Seat_belt_BX.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/Seat_belt_BX.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "안전벨트 대표 사진",
        "credit": "M.Minderhoud · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seat_belt_BX.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Lives_Saved_by_Safety_Belts_and_Air_Bags%2C_NHTSA%2C_DOT.svg/960px-Lives_Saved_by_Safety_Belts_and_Air_Bags%2C_NHTSA%2C_DOT.svg.png",
        "alt": "안전벨트 관련 사진 2",
        "credit": "Fred the Oyster · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lives_Saved_by_Safety_Belts_and_Air_Bags,_NHTSA,_DOT.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Aircraft_Safety_Belt.png",
        "alt": "안전벨트 관련 사진 3",
        "credit": "Noha307 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aircraft_Safety_Belt.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Airplane_seat_belt_2.jpg/960px-Airplane_seat_belt_2.jpg",
        "alt": "안전벨트 관련 사진 4",
        "credit": "Daniel Schwen · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Airplane_seat_belt_2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Passenger_Experience_Week_2018%2C_Hamburg_%281X7A3812%29.jpg/960px-Passenger_Experience_Week_2018%2C_Hamburg_%281X7A3812%29.jpg",
        "alt": "안전벨트 관련 사진 5",
        "credit": "Matti Blume · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Passenger_Experience_Week_2018,_Hamburg_(1X7A3812).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Passenger_Experience_Week_2018%2C_Hamburg_%281X7A3813%29.jpg/960px-Passenger_Experience_Week_2018%2C_Hamburg_%281X7A3813%29.jpg",
        "alt": "안전벨트 관련 사진 6",
        "credit": "Matti Blume · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Passenger_Experience_Week_2018,_Hamburg_(1X7A3813).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Ferrari_F430_dash_at_2006_Chicago_Auto_Show.jpg/960px-Ferrari_F430_dash_at_2006_Chicago_Auto_Show.jpg",
        "alt": "안전벨트 관련 사진 7",
        "credit": "Rdsmith4 · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ferrari_F430_dash_at_2006_Chicago_Auto_Show.jpg"
      }
    ]
  },
  "airbag": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Peugeot_306_airbags_deployed.jpg",
      "alt": "에어백 관련 사진 1",
      "credit": "Janipewter at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Peugeot_306_airbags_deployed.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Peugeot_306_airbags_deployed.jpg",
        "alt": "에어백 관련 사진 1",
        "credit": "Janipewter at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Peugeot_306_airbags_deployed.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Round_%26_Parrott_blue_plaque_unveiling_-_Andy_Mabbett_-_2019-03-18_-_05.jpg/960px-Round_%26_Parrott_blue_plaque_unveiling_-_Andy_Mabbett_-_2019-03-18_-_05.jpg",
        "alt": "에어백 관련 사진 2",
        "credit": "Andy Mabbett · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Round_%26_Parrott_blue_plaque_unveiling_-_Andy_Mabbett_-_2019-03-18_-_05.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Original_Airbag_Design_Blueprint_1953.png",
        "alt": "에어백 관련 사진 3",
        "credit": "John W. Hetrick · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Original_Airbag_Design_Blueprint_1953.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Interior_of_1975_Buick_Electra.jpg/960px-Interior_of_1975_Buick_Electra.jpg",
        "alt": "에어백 관련 사진 4",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Interior_of_1975_Buick_Electra.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Vauxhall_Vectra_curtain_airbag_deployed.jpg/960px-Vauxhall_Vectra_curtain_airbag_deployed.jpg",
        "alt": "에어백 관련 사진 5",
        "credit": "Janipewter (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vauxhall_Vectra_curtain_airbag_deployed.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Airbag_Warning_Sticker.jpg/960px-Airbag_Warning_Sticker.jpg",
        "alt": "에어백 관련 사진 6",
        "credit": "2000chevymontecarlo · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Airbag_Warning_Sticker.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Airbag1.jpg",
        "alt": "에어백 관련 사진 7",
        "credit": "DaimlerChrysler AG Original uploader was Cete at de.wikipedi · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Airbag1.jpg"
      }
    ]
  },
  "airplane-wing": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Wing.two.arp.600pix.jpg",
      "alt": "비행기 날개(양력) 관련 사진 1",
      "credit": "Unknown · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Wing.two.arp.600pix.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Wing.two.arp.600pix.jpg",
        "alt": "비행기 날개(양력) 관련 사진 1",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wing.two.arp.600pix.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Cloud_over_A340_wing.JPG/960px-Cloud_over_A340_wing.JPG",
        "alt": "비행기 날개(양력) 관련 사진 2",
        "credit": "Mgw89 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cloud_over_A340_wing.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Aircraft_flaps.svg/960px-Aircraft_flaps.svg.png",
        "alt": "비행기 날개(양력) 관련 사진 3",
        "credit": "Andrew Fry · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aircraft_flaps.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bmi_a319-100_g-dbca_closeup_arp.jpg/960px-Bmi_a319-100_g-dbca_closeup_arp.jpg",
        "alt": "비행기 날개(양력) 관련 사진 4",
        "credit": "Adrian Pingstone (Arpingstone) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bmi_a319-100_g-dbca_closeup_arp.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Seagull_wing.jpg",
        "alt": "비행기 날개(양력) 관련 사진 6",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seagull_wing.jpg"
      }
    ]
  },
  "helicopter": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/VH-SUF_Taking_Off.jpg/960px-VH-SUF_Taking_Off.jpg",
      "alt": "헬리콥터 관련 사진 1",
      "credit": "Fly45yt · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:VH-SUF_Taking_Off.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/VH-SUF_Taking_Off.jpg/960px-VH-SUF_Taking_Off.jpg",
        "alt": "헬리콥터 관련 사진 1",
        "credit": "Fly45yt · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VH-SUF_Taking_Off.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/150610-Z-II459-035_%2818071389214%29.jpg/960px-150610-Z-II459-035_%2818071389214%29.jpg",
        "alt": "헬리콥터 관련 사진 2",
        "credit": "SC National Guard · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:150610-Z-II459-035_(18071389214).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/RCAF_Bell_CH-146_5D3_4156_%2843790685721%29.jpg/960px-RCAF_Bell_CH-146_5D3_4156_%2843790685721%29.jpg",
        "alt": "헬리콥터 관련 사진 3",
        "credit": "Ronnie Macdonald from Chelmsford and Largs, United Kingdom · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RCAF_Bell_CH-146_5D3_4156_(43790685721).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Hiller_YROE-1.jpg/960px-Hiller_YROE-1.jpg",
        "alt": "헬리콥터 관련 사진 4",
        "credit": "Dave West · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hiller_YROE-1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Rotor_Antitorque_System.svg/960px-Rotor_Antitorque_System.svg.png",
        "alt": "헬리콥터 관련 사진 5",
        "credit": "FOX 52 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rotor_Antitorque_System.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Igor_Sikorsky_300.jpg",
        "alt": "헬리콥터 관련 사진 6",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Igor_Sikorsky_300.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Belgium_Police_520N_%28cropped%29.jpg/960px-Belgium_Police_520N_%28cropped%29.jpg",
        "alt": "헬리콥터 관련 사진 7",
        "credit": "Collectorofinsignia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Belgium_Police_520N_(cropped).jpg"
      }
    ]
  },
  "rocket": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Soyuz_TMA-9_launch.jpg/960px-Soyuz_TMA-9_launch.jpg",
      "alt": "로켓 관련 사진 1",
      "credit": "Bill Ingalls · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Soyuz_TMA-9_launch.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Soyuz_TMA-9_launch.jpg/960px-Soyuz_TMA-9_launch.jpg",
        "alt": "로켓 관련 사진 1",
        "credit": "Bill Ingalls · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soyuz_TMA-9_launch.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Oldest_depiction_of_rocket_arrows.jpg",
        "alt": "로켓 관련 사진 2",
        "credit": "ed.: 焦玉 (Jiāo Yù and 文言 (w:Liu Bowen) · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Oldest_depiction_of_rocket_arrows.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Rocket_warfare.jpg/960px-Rocket_warfare.jpg",
        "alt": "로켓 관련 사진 3",
        "credit": "Charles H. Hubbell (1898-1971) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rocket_warfare.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/RIAN_archive_303890_A_battery_of_Katyusha_during_the_1941-1945_Great_Patriotic_War.jpg/960px-RIAN_archive_303890_A_battery_of_Katyusha_during_the_1941-1945_Great_Patriotic_War.jpg",
        "alt": "로켓 관련 사진 5",
        "credit": "Zelma / Георгий Зельма · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RIAN_archive_303890_A_battery_of_Katyusha_during_the_1941-1945_Great_Patriotic_War.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Bundesarchiv_Bild_141-1880%2C_Peenem%C3%BCnde%2C_Start_einer_V2.jpg",
        "alt": "로켓 관련 사진 6",
        "credit": "UnknownUnknown · CC BY-SA 3.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_141-1880,_Peenem%C3%BCnde,_Start_einer_V2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Viking_5C_rocketengine.jpg/960px-Viking_5C_rocketengine.jpg",
        "alt": "로켓 관련 사진 7",
        "credit": "Sanjay Acharya · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Viking_5C_rocketengine.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Bumper.jpg",
        "alt": "로켓 관련 사진 7",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bumper.jpg"
      }
    ]
  },
  "satellite": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Two_3U_CubeSats.jpg/960px-Two_3U_CubeSats.jpg",
      "alt": "인공위성 관련 사진 1",
      "credit": "NASA · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Two_3U_CubeSats.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Two_3U_CubeSats.jpg/960px-Two_3U_CubeSats.jpg",
        "alt": "인공위성 관련 사진 1",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Two_3U_CubeSats.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Yearly_number_of_objects_launched_into_outer_space%2C_World%2C_2025_%28cropped%29.svg/960px-Yearly_number_of_objects_launched_into_outer_space%2C_World%2C_2025_%28cropped%29.svg.png",
        "alt": "인공위성 관련 사진 2",
        "credit": "United Nations Office for Outer Space Affairs (2026) – with  · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Yearly_number_of_objects_launched_into_outer_space,_World,_2025_(cropped).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Sputnik_asm.jpg/960px-Sputnik_asm.jpg",
        "alt": "인공위성 관련 사진 3",
        "credit": "NSSDC, NASA[1] · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sputnik_asm.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Cumulative-number-of-objects-launched-into-outer-space-1.svg/960px-Cumulative-number-of-objects-launched-into-outer-space-1.svg.png",
        "alt": "인공위성 관련 사진 4",
        "credit": "Our World in Data · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cumulative-number-of-objects-launched-into-outer-space-1.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Ion_Engine_Test_Firing_-_GPN-2000-000482.jpg/960px-Ion_Engine_Test_Firing_-_GPN-2000-000482.jpg",
        "alt": "인공위성 관련 사진 5",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ion_Engine_Test_Firing_-_GPN-2000-000482.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/ISS-54_ELC-1%2C_main_solar_arrays_and_radiators_seen_from_the_Cupola.jpg/960px-ISS-54_ELC-1%2C_main_solar_arrays_and_radiators_seen_from_the_Cupola.jpg",
        "alt": "인공위성 관련 사진 6",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ISS-54_ELC-1,_main_solar_arrays_and_radiators_seen_from_the_Cupola.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Earth_Radiation_Budget_Satellite.jpg/960px-Earth_Radiation_Budget_Satellite.jpg",
        "alt": "인공위성 관련 사진 7",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_Radiation_Budget_Satellite.jpg"
      }
    ]
  },
  "drone": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2015_Dron_DJI_Phantom_3_Advanced.JPG/960px-2015_Dron_DJI_Phantom_3_Advanced.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "드론 대표 사진",
      "credit": "Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:2015_Dron_DJI_Phantom_3_Advanced.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2015_Dron_DJI_Phantom_3_Advanced.JPG/960px-2015_Dron_DJI_Phantom_3_Advanced.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "드론 대표 사진",
        "credit": "Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2015_Dron_DJI_Phantom_3_Advanced.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/MQ-9_Reaper_UAV_%28cropped%29.jpg/960px-MQ-9_Reaper_UAV_%28cropped%29.jpg",
        "alt": "드론 관련 사진 1",
        "credit": "Lt. Col. Leslie Pratt · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MQ-9_Reaper_UAV_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/PIA22460-Mars2020Mission-Helicopter-20180525_%28cropped%29.jpg/960px-PIA22460-Mars2020Mission-Helicopter-20180525_%28cropped%29.jpg",
        "alt": "드론 관련 사진 2",
        "credit": "NASA/JPL-Caltech · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PIA22460-Mars2020Mission-Helicopter-20180525_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Spying_quadcopter_%28cropped%29.jpg/960px-Spying_quadcopter_%28cropped%29.jpg",
        "alt": "드론 관련 사진 3",
        "credit": "succo · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spying_quadcopter_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Dr%C3%B6nare_-_Drone_-_DJI_Mini_4_pro_-_2026.jpg/960px-Dr%C3%B6nare_-_Drone_-_DJI_Mini_4_pro_-_2026.jpg",
        "alt": "드론 관련 사진 4",
        "credit": "Foto: Jonn Leffmann · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dr%C3%B6nare_-_Drone_-_DJI_Mini_4_pro_-_2026.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Schiebel_CAMCOPTER_S-100_7.jpg/960px-Schiebel_CAMCOPTER_S-100_7.jpg",
        "alt": "드론 관련 사진 5",
        "credit": "Lubos Sramek · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schiebel_CAMCOPTER_S-100_7.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/UASclassification.png/960px-UASclassification.png",
        "alt": "드론 관련 사진 6",
        "credit": "Smilin8Budda · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UASclassification.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b0/VZ-7.jpg",
        "alt": "드론 관련 사진 7",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VZ-7.jpg"
      }
    ]
  },
  "gps": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/GPS_Block_IIIA.jpg/960px-GPS_Block_IIIA.jpg",
      "alt": "GPS 관련 사진 1",
      "credit": "U.S. Air Force · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:GPS_Block_IIIA.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/GPS_Block_IIIA.jpg/960px-GPS_Block_IIIA.jpg",
        "alt": "GPS 관련 사진 1",
        "credit": "U.S. Air Force · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GPS_Block_IIIA.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Magellan_GPS_Blazer12.jpg/960px-Magellan_GPS_Blazer12.jpg",
        "alt": "GPS 관련 사진 2",
        "credit": "Nachoman-au · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magellan_GPS_Blazer12.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Globe_Atlantic.svg/960px-Globe_Atlantic.svg.png",
        "alt": "GPS 관련 사진 5",
        "credit": "U.S. Government · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Globe_Atlantic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Navigation_Technology_Satellite_%E2%80%93_II.jpg/960px-Navigation_Technology_Satellite_%E2%80%93_II.jpg",
        "alt": "GPS 관련 사진 7",
        "credit": "U.S. Navy · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Navigation_Technology_Satellite_%E2%80%93_II.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4a/GPS_roof_antenna_dsc06160.jpg",
        "alt": "GPS 관련 사진 7",
        "credit": "David Monniaux · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GPS_roof_antenna_dsc06160.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/GPS_Receivers.jpg/960px-GPS_Receivers.jpg",
        "alt": "GPS 관련 사진 6",
        "credit": "User:Stefan Kühn · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GPS_Receivers.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/EGNOS_map.svg/960px-EGNOS_map.svg.png",
        "alt": "GPS 관련 사진 7",
        "credit": "Ikonact · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EGNOS_map.svg"
      }
    ]
  },
  "parachute": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Gunfighter_Skies_2026_%289687504%29.jpg/960px-Gunfighter_Skies_2026_%289687504%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "낙하산 대표 사진",
      "credit": "U.S. Air Force photo by Senior Airman Whitney Gillespie · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Gunfighter_Skies_2026_(9687504).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Gunfighter_Skies_2026_%289687504%29.jpg/960px-Gunfighter_Skies_2026_%289687504%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "낙하산 대표 사진",
        "credit": "U.S. Air Force photo by Senior Airman Whitney Gillespie · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gunfighter_Skies_2026_(9687504).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Conical_Parachute%2C_1470s%2C_British_Museum_Add._MSS_34%2C113%2C_fol._200v.jpg",
        "alt": "낙하산 관련 사진 2",
        "credit": "Francesco di Giorgio Martini · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Conical_Parachute,_1470s,_British_Museum_Add._MSS_34,113,_fol._200v.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Homo_Volans.jpg/960px-Homo_Volans.jpg",
        "alt": "낙하산 관련 사진 3",
        "credit": "Faust Vrančić · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Homo_Volans.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Early_flight_02561u_%283%29.jpg/960px-Early_flight_02561u_%283%29.jpg",
        "alt": "낙하산 관련 사진 4",
        "credit": "Created/published: Paris : Romanet &amp; Cie., imp. edit., · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Early_flight_02561u_(3).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Early_flight_02561u_%284%29.jpg/960px-Early_flight_02561u_%284%29.jpg",
        "alt": "낙하산 관련 사진 5",
        "credit": "Created/published: Paris : Romanet &amp; Cie., imp. edit., · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Early_flight_02561u_(4).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/First_parachute2.jpg/960px-First_parachute2.jpg",
        "alt": "낙하산 관련 사진 6",
        "credit": "unknown artist, Tissandier collection · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:First_parachute2.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/FirstParachute.png",
        "alt": "낙하산 관련 사진 7",
        "credit": "V.Leers · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FirstParachute.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Apollo_15_descends_to_splashdown.jpg/960px-Apollo_15_descends_to_splashdown.jpg",
        "alt": "낙하산 관련 사진 7",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Apollo_15_descends_to_splashdown.jpg"
      }
    ]
  },
  "gunpowder": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/New_Year%27s_Eve_on_Sydney_Harbour.jpg/960px-New_Year%27s_Eve_on_Sydney_Harbour.jpg",
      "alt": "화약 관련 사진 1",
      "credit": "Rob Chandler · CC BY-SA 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:New_Year%27s_Eve_on_Sydney_Harbour.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/New_Year%27s_Eve_on_Sydney_Harbour.jpg/960px-New_Year%27s_Eve_on_Sydney_Harbour.jpg",
        "alt": "화약 관련 사진 1",
        "credit": "Rob Chandler · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:New_Year%27s_Eve_on_Sydney_Harbour.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2013_Fireworks_on_Eiffel_Tower_10.jpg/960px-2013_Fireworks_on_Eiffel_Tower_10.jpg",
        "alt": "화약 관련 사진 2",
        "credit": "Yann Caradec from Paris, France · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2013_Fireworks_on_Eiffel_Tower_10.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/85/Taipei101fireworks.jpg",
        "alt": "화약 관련 사진 3",
        "credit": "YiSean · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Taipei101fireworks.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Correfoc%2C_Vilanova_i_la_Geltru%2C_August_2012.png/960px-Correfoc%2C_Vilanova_i_la_Geltru%2C_August_2012.png",
        "alt": "화약 관련 사진 4",
        "credit": "Quezerque · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Correfoc,_Vilanova_i_la_Geltru,_August_2012.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Ming_Dynasty_Jin_Ping_Mei_fireworks.jpg",
        "alt": "화약 관련 사진 5",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ming_Dynasty_Jin_Ping_Mei_fireworks.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/34/RoyalFireworks.jpg",
        "alt": "화약 관련 사진 6",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RoyalFireworks.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/18th_century_English_illustration_of_Chinese_fireworks.jpg",
        "alt": "화약 관련 사진 7",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:18th_century_English_illustration_of_Chinese_fireworks.jpg"
      }
    ]
  },
  "car-engine": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Engine_bay_of_Merkur_XR4Ti.jpg/960px-Engine_bay_of_Merkur_XR4Ti.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "자동차 엔진 대표 사진",
      "credit": "Greg Gjerdingen from United States · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Engine_bay_of_Merkur_XR4Ti.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Engine_bay_of_Merkur_XR4Ti.jpg/960px-Engine_bay_of_Merkur_XR4Ti.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "자동차 엔진 대표 사진",
        "credit": "Greg Gjerdingen from United States · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Engine_bay_of_Merkur_XR4Ti.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/47/Four_stroke_engine_diagram.jpg",
        "alt": "자동차 엔진 관련 사진 1",
        "credit": "User:Wapcaplet · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Four_stroke_engine_diagram.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/74/Brayton_walking_beam_engine_1872.jpg",
        "alt": "자동차 엔진 관련 사진 2",
        "credit": "Georgebrayton · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Brayton_walking_beam_engine_1872.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/1970_AMX_BBG-2part3.JPG/960px-1970_AMX_BBG-2part3.JPG",
        "alt": "자동차 엔진 관련 사진 3",
        "credit": "CZmarlin — Christopher Ziemnowicz, releases all rights but a · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1970_AMX_BBG-2part3.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Montreal_power_backup.jpg/960px-Montreal_power_backup.jpg",
        "alt": "자동차 엔진 관련 사진 4",
        "credit": "Jean-Daniel Drapeau-Mc Nicoll · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Montreal_power_backup.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Clevelandblock.jpg/960px-Clevelandblock.jpg",
        "alt": "자동차 엔진 관련 사진 5",
        "credit": "Nick johns · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Clevelandblock.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Diesel_engine_valve_train.JPG/960px-Diesel_engine_valve_train.JPG",
        "alt": "자동차 엔진 관련 사진 6",
        "credit": "Panoha · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diesel_engine_valve_train.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/18XER_engine_block.jpg/960px-18XER_engine_block.jpg",
        "alt": "자동차 엔진 관련 사진 7",
        "credit": "VX1NG · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:18XER_engine_block.jpg"
      }
    ]
  },
  "disc-brake": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Disk_brake_dsc03682.jpg/960px-Disk_brake_dsc03682.jpg",
      "alt": "디스크 브레이크 관련 사진 1",
      "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Disk_brake_dsc03682.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Disk_brake_dsc03682.jpg/960px-Disk_brake_dsc03682.jpg",
        "alt": "디스크 브레이크 관련 사진 1",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Disk_brake_dsc03682.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Suspension.jpg",
        "alt": "디스크 브레이크 관련 사진 2",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Suspension.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Detail_of_-_AMC_Pacer_-_right_front_disc_brake_and_suspension_system.jpg/960px-Detail_of_-_AMC_Pacer_-_right_front_disc_brake_and_suspension_system.jpg",
        "alt": "디스크 브레이크 관련 사진 3",
        "credit": "CZmarlin — Christopher Ziemnowicz, releases all rights but a · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Detail_of_-_AMC_Pacer_-_right_front_disc_brake_and_suspension_system.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Ventilated_Plain_%28Smooth%29_Brake_Rotor_Parts.jpg/960px-Ventilated_Plain_%28Smooth%29_Brake_Rotor_Parts.jpg",
        "alt": "디스크 브레이크 관련 사진 4",
        "credit": "Atharv Chandel · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ventilated_Plain_(Smooth)_Brake_Rotor_Parts.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Upgraded-Disk-brake.JPG/960px-Upgraded-Disk-brake.JPG",
        "alt": "디스크 브레이크 관련 사진 5",
        "credit": "Luc106 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Upgraded-Disk-brake.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Non_Ventilated_%28Solid%29_Brake_Rotors.jpg",
        "alt": "디스크 브레이크 관련 사진 6",
        "credit": "Atharv Chandel · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Non_Ventilated_(Solid)_Brake_Rotors.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/54/Ventilated_Plain_%28Smooth%29_Brake_Rotor.jpg",
        "alt": "디스크 브레이크 관련 사진 7",
        "credit": "Atharv Chandel · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ventilated_Plain_(Smooth)_Brake_Rotor.jpg"
      }
    ]
  },
  "bicycle-gear": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Bicycle_cassette_-_10-speed.jpg/960px-Bicycle_cassette_-_10-speed.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "자전거 기어 대표 사진",
      "credit": "Cjp24 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Bicycle_cassette_-_10-speed.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Bicycle_cassette_-_10-speed.jpg/960px-Bicycle_cassette_-_10-speed.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "자전거 기어 대표 사진",
        "credit": "Cjp24 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bicycle_cassette_-_10-speed.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Rohloff-nabe.jpg",
        "alt": "자전거 기어 관련 사진 1",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rohloff-nabe.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Shimano_xt_rear_derailleur.jpg/960px-Shimano_xt_rear_derailleur.jpg",
        "alt": "자전거 기어 관련 사진 2",
        "credit": "C. Corleis · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Shimano_xt_rear_derailleur.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Pinion_P1.18_mounted.jpg/960px-Pinion_P1.18_mounted.jpg",
        "alt": "자전거 기어 관련 사진 3",
        "credit": "Sonty567 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pinion_P1.18_mounted.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Singlespeed-mountainbike.jpg",
        "alt": "자전거 기어 관련 사진 4",
        "credit": "Unknown · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Singlespeed-mountainbike.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2010_Cervelo_RS_02.jpg/960px-2010_Cervelo_RS_02.jpg",
        "alt": "자전거 기어 관련 사진 5",
        "credit": "Ukexpat · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2010_Cervelo_RS_02.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/2009-07-26-berlin-by-RalfR-99.jpg/960px-2009-07-26-berlin-by-RalfR-99.jpg",
        "alt": "자전거 기어 관련 사진 6",
        "credit": "Ralf Roletschek (talk) · GFDL 1.2 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2009-07-26-berlin-by-RalfR-99.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Half-step_plus_granny_crankset_on_a_Trek_620_Touring_Bicycle.JPG/960px-Half-step_plus_granny_crankset_on_a_Trek_620_Touring_Bicycle.JPG",
        "alt": "자전거 기어 관련 사진 7",
        "credit": "AndrewDressel · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Half-step_plus_granny_crankset_on_a_Trek_620_Touring_Bicycle.JPG"
      }
    ]
  },
  "hydraulic-jack": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/Hydraulic_Jack.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "유압 잭 대표 사진",
      "credit": "Vanjaxsales · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Hydraulic_Jack.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/Hydraulic_Jack.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "유압 잭 대표 사진",
        "credit": "Vanjaxsales · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hydraulic_Jack.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/%D7%9E%D7%92%D7%91%D7%94_%D7%A9%D7%9C_%D7%A7%D7%A8%D7%95%D7%95%D7%90%D7%9F.jpg/960px-%D7%9E%D7%92%D7%91%D7%94_%D7%A9%D7%9C_%D7%A7%D7%A8%D7%95%D7%95%D7%90%D7%9F.jpg",
        "alt": "유압 잭 관련 사진 2",
        "credit": "Eliran t · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D7%9E%D7%92%D7%91%D7%94_%D7%A9%D7%9C_%D7%A7%D7%A8%D7%95%D7%95%D7%90%D7%9F.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Jackscrew.jpg/960px-Jackscrew.jpg",
        "alt": "유압 잭 관련 사진 3",
        "credit": "User Interiot on en.wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Jackscrew.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/House_Jack_2.5_tons.jpg/960px-House_Jack_2.5_tons.jpg",
        "alt": "유압 잭 관련 사진 4",
        "credit": "Johnalden at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:House_Jack_2.5_tons.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Working_principle_of_a_hydraulic_jack.svg/960px-Working_principle_of_a_hydraulic_jack.svg.png",
        "alt": "유압 잭 관련 사진 5",
        "credit": "Olivier Cleynen · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Working_principle_of_a_hydraulic_jack.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Car_Floor_jack.jpg",
        "alt": "유압 잭 관련 사진 6",
        "credit": "Masum321 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Car_Floor_jack.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Cric_005.jpg/960px-Cric_005.jpg",
        "alt": "유압 잭 관련 사진 7",
        "credit": "Tiesse · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cric_005.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Rescue_demonstration_on_hydraulic_tools.jpg/960px-Rescue_demonstration_on_hydraulic_tools.jpg",
        "alt": "유압 잭 관련 사진 7",
        "credit": "Z22 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rescue_demonstration_on_hydraulic_tools.jpg"
      }
    ]
  },
  "elevator": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Schindler_330A_hydraulic_elevator_interior_with_cascading_doors.jpg/960px-Schindler_330A_hydraulic_elevator_interior_with_cascading_doors.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "엘리베이터 대표 사진",
      "credit": "Baron Maddock · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Schindler_330A_hydraulic_elevator_interior_with_cascading_doors.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Schindler_330A_hydraulic_elevator_interior_with_cascading_doors.jpg/960px-Schindler_330A_hydraulic_elevator_interior_with_cascading_doors.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "엘리베이터 대표 사진",
        "credit": "Baron Maddock · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schindler_330A_hydraulic_elevator_interior_with_cascading_doors.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Spalding_Building%2C_Portland%2C_Oregon_%282012%29_-_15.JPG/960px-Spalding_Building%2C_Portland%2C_Oregon_%282012%29_-_15.JPG",
        "alt": "엘리베이터 관련 사진 1",
        "credit": "Another Believer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spalding_Building,_Portland,_Oregon_(2012)_-_15.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/U-Bahn_Berlin_Alexanderplatz_Elevator.JPG/960px-U-Bahn_Berlin_Alexanderplatz_Elevator.JPG",
        "alt": "엘리베이터 관련 사진 2",
        "credit": "Jcornelius (talk) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:U-Bahn_Berlin_Alexanderplatz_Elevator.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Konrad_Kyeser%2C_Bellifortis%2C_Clm_30150%2C_Tafel_09%2C_Blatt_38v_%28Ausschnitt%29.jpg/960px-Konrad_Kyeser%2C_Bellifortis%2C_Clm_30150%2C_Tafel_09%2C_Blatt_38v_%28Ausschnitt%29.jpg",
        "alt": "엘리베이터 관련 사진 3",
        "credit": "Unknown illustrator · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Konrad_Kyeser,_Bellifortis,_Clm_30150,_Tafel_09,_Blatt_38v_(Ausschnitt).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/ElevatorPatentOtis1861.jpg/960px-ElevatorPatentOtis1861.jpg",
        "alt": "엘리베이터 관련 사진 5",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ElevatorPatentOtis1861.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Ekocity.jpg",
        "alt": "엘리베이터 관련 사진 6",
        "credit": "Сити Лифт · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ekocity.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/%CE%9A%CE%B9%CE%BD%CE%B7%CF%84%CE%AE%CF%81%CE%B1%CF%82_%CE%BC%CE%B7%CF%87%CE%B1%CE%BD%CE%B9%CE%BA%CE%BF%CF%8D_%CE%B1%CE%BD%CE%B5%CE%BB%CE%BA%CF%85%CF%83%CF%84%CE%AE%CF%81%CE%B1.jpg/960px-%CE%9A%CE%B9%CE%BD%CE%B7%CF%84%CE%AE%CF%81%CE%B1%CF%82_%CE%BC%CE%B7%CF%87%CE%B1%CE%BD%CE%B9%CE%BA%CE%BF%CF%8D_%CE%B1%CE%BD%CE%B5%CE%BB%CE%BA%CF%85%CF%83%CF%84%CE%AE%CF%81%CE%B1.jpg",
        "alt": "엘리베이터 관련 사진 7",
        "credit": "Leontaridis · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%CE%9A%CE%B9%CE%BD%CE%B7%CF%84%CE%AE%CF%81%CE%B1%CF%82_%CE%BC%CE%B7%CF%87%CE%B1%CE%BD%CE%B9%CE%BA%CE%BF%CF%8D_%CE%B1%CE%BD%CE%B5%CE%BB%CE%BA%CF%85%CF%83%CF%84%CE%AE%CF%81%CE%B1.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/ElevatorShaftHannoverNewCityHallLookingUp.jpg",
        "alt": "엘리베이터 관련 사진 7",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ElevatorShaftHannoverNewCityHallLookingUp.jpg"
      }
    ]
  },
  "submarine": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/US_Navy_040730-N-1234E-002_PCU_Virginia_%28SSN_774%29_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg/960px-US_Navy_040730-N-1234E-002_PCU_Virginia_%28SSN_774%29_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg",
      "alt": "잠수함 관련 사진 1",
      "credit": "U.S. Navy photo by General Dynamics Electric Boat · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:US_Navy_040730-N-1234E-002_PCU_Virginia_(SSN_774)_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/US_Navy_040730-N-1234E-002_PCU_Virginia_%28SSN_774%29_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg/960px-US_Navy_040730-N-1234E-002_PCU_Virginia_%28SSN_774%29_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg",
        "alt": "잠수함 관련 사진 1",
        "credit": "U.S. Navy photo by General Dynamics Electric Boat · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:US_Navy_040730-N-1234E-002_PCU_Virginia_(SSN_774)_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Submarine_Vepr_by_Ilya_Kurganov_crop.jpg",
        "alt": "잠수함 관련 사진 2",
        "credit": "ru:User:Курганов Илья Сергеевич, cropped by ru:User:Vlsergey · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Submarine_Vepr_by_Ilya_Kurganov_crop.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/US_Navy_submarine_types_of_1940s_and_1950s_drawing_1967.png/960px-US_Navy_submarine_types_of_1940s_and_1950s_drawing_1967.png",
        "alt": "잠수함 관련 사진 3",
        "credit": "USN · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:US_Navy_submarine_types_of_1940s_and_1950s_drawing_1967.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Van_Drebbel.jpg",
        "alt": "잠수함 관련 사진 4",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Van_Drebbel.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Fulton%27s_submarine_design.jpg/960px-Fulton%27s_submarine_design.jpg",
        "alt": "잠수함 관련 사진 6",
        "credit": "Robert Fulton · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fulton%27s_submarine_design.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Plongeur.jpg/960px-Plongeur.jpg",
        "alt": "잠수함 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plongeur.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/U995_2004_1.jpg/960px-U995_2004_1.jpg",
        "alt": "잠수함 관련 사진 7",
        "credit": "Darkone · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:U995_2004_1.jpg"
      }
    ]
  },
  "ship-propeller": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Ship-propeller_2000.jpg/960px-Ship-propeller_2000.jpg",
      "alt": "선박 프로펠러 관련 사진 1",
      "credit": "US gov · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ship-propeller_2000.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Ship-propeller_2000.jpg/960px-Ship-propeller_2000.jpg",
        "alt": "선박 프로펠러 관련 사진 1",
        "credit": "US gov · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ship-propeller_2000.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Pratt_%26_Whitney_Canada_PW100_Dash_8_OE-LGD_01.JPG/960px-Pratt_%26_Whitney_Canada_PW100_Dash_8_OE-LGD_01.JPG",
        "alt": "선박 프로펠러 관련 사진 2",
        "credit": "Ad Meskens · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pratt_%26_Whitney_Canada_PW100_Dash_8_OE-LGD_01.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/Archimedes_screw.JPG",
        "alt": "선박 프로펠러 관련 사진 3",
        "credit": "The original uploader was Ianmacm at English Wikipedia. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Archimedes_screw.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Schiffsschraube_nach_Josef_Ressel_1827.jpg/960px-Schiffsschraube_nach_Josef_Ressel_1827.jpg",
        "alt": "선박 프로펠러 관련 사진 4",
        "credit": "Josef Ressel, † 9. Oktober, 185 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schiffsschraube_nach_Josef_Ressel_1827.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/EricssonCounterRotatingScrews.png",
        "alt": "선박 프로펠러 관련 사진 5",
        "credit": "Albert Edward Steaton · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EricssonCounterRotatingScrews.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Illustrirte_Zeitung_%281843%29_21_335_1_Archimedische_Schraube_des_Dampfschiffes_Archimedes.PNG",
        "alt": "선박 프로펠러 관련 사진 6",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Illustrirte_Zeitung_(1843)_21_335_1_Archimedische_Schraube_des_Dampfschiffes_Archimedes.PNG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Great_Britain_propeller_and_rudder_wideshot.jpg/960px-Great_Britain_propeller_and_rudder_wideshot.jpg",
        "alt": "선박 프로펠러 관련 사진 7",
        "credit": "\"Derbyshire Dale\" · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Great_Britain_propeller_and_rudder_wideshot.jpg"
      }
    ]
  },
  "laser": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Guiding_the_Milky_Way_%28potw2222a%29.jpg/960px-Guiding_the_Milky_Way_%28potw2222a%29.jpg",
      "alt": "레이저 관련 사진 1",
      "credit": "ESO/A. Ghizzi Panizza (www.albertoghizzipanizza.com) · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Guiding_the_Milky_Way_(potw2222a).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Guiding_the_Milky_Way_%28potw2222a%29.jpg/960px-Guiding_the_Milky_Way_%28potw2222a%29.jpg",
        "alt": "레이저 관련 사진 1",
        "credit": "ESO/A. Ghizzi Panizza (www.albertoghizzipanizza.com) · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Guiding_the_Milky_Way_(potw2222a).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Green_Laser.jpg/960px-Green_Laser.jpg",
        "alt": "레이저 관련 사진 2",
        "credit": "Tommology · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Green_Laser.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Laser.svg/960px-Laser.svg.png",
        "alt": "레이저 관련 사진 3",
        "credit": "Tatoute · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Laser.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Stimulated_Emission.svg/960px-Stimulated_Emission.svg.png",
        "alt": "레이저 관련 사진 4",
        "credit": "V1adis1av (talk · contribs) · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stimulated_Emission.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Laser_DSC09088.JPG/960px-Laser_DSC09088.JPG",
        "alt": "레이저 관련 사진 5",
        "credit": "Copyright © 2004 David Monniaux · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Laser_DSC09088.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Helium_neon_laser_spectrum.svg/960px-Helium_neon_laser_spectrum.svg.png",
        "alt": "레이저 관련 사진 6",
        "credit": "derivative work: Papa November (talk) Helium_neon_laser_spec · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Helium_neon_laser_spectrum.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Lasers.JPG/960px-Lasers.JPG",
        "alt": "레이저 관련 사진 7",
        "credit": "彭嘉傑 · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lasers.JPG"
      }
    ]
  },
  "lens": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Magnifying_glass_with_focus_on_paper.png/960px-Magnifying_glass_with_focus_on_paper.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "렌즈 대표 사진",
      "credit": "Niabot · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Magnifying_glass_with_focus_on_paper.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Magnifying_glass_with_focus_on_paper.png/960px-Magnifying_glass_with_focus_on_paper.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "렌즈 대표 사진",
        "credit": "Niabot · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnifying_glass_with_focus_on_paper.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Double-lens_burning_apparatus%2C_Ehrenfried_Walther_von_Tschirnhaus%2C_Kieslingswalde_%28today_Slawonice%2C_Poland%29%2C_c._1690_-_Mathematisch-Physikalischer_Salon%2C_Dresden_-_DSC08133.JPG/960px-thumbnail.jpg",
        "alt": "렌즈 관련 사진 1",
        "credit": "Daderot · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Double-lens_burning_apparatus,_Ehrenfried_Walther_von_Tschirnhaus,_Kieslingswalde_(today_Slawonice,_Poland),_c._1690_-_Mathematisch-Physikalischer_Salon,_Dresden_-_DSC08133.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Optics_from_Roger_Bacon%27s_De_multiplicatone_specierum.jpg/960px-Optics_from_Roger_Bacon%27s_De_multiplicatone_specierum.jpg",
        "alt": "렌즈 관련 사진 2",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Optics_from_Roger_Bacon%27s_De_multiplicatone_specierum.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/LSST_Telescope_-_L1_Lens_of_the_camera.jpg/960px-LSST_Telescope_-_L1_Lens_of_the_camera.jpg",
        "alt": "렌즈 관련 사진 3",
        "credit": "LSST · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LSST_Telescope_-_L1_Lens_of_the_camera.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Lenses_en.svg/960px-Lenses_en.svg.png",
        "alt": "렌즈 관련 사진 4",
        "credit": "ElfQrin · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lenses_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Lens1.svg/960px-Lens1.svg.png",
        "alt": "렌즈 관련 사진 5",
        "credit": "DrBob at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lens1.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/Large_convex_lens.jpg",
        "alt": "렌즈 관련 사진 6",
        "credit": "User Fir0002 on en.wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Large_convex_lens.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Lens1b.svg/960px-Lens1b.svg.png",
        "alt": "렌즈 관련 사진 7",
        "credit": "DrBob at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lens1b.svg"
      }
    ]
  },
  "prism": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Dispersive_prism.png/960px-Dispersive_prism.png",
      "alt": "프리즘 관련 사진 1",
      "credit": "Kelvinsong · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Dispersive_prism.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Dispersive_prism.png/960px-Dispersive_prism.png",
        "alt": "프리즘 관련 사진 1",
        "credit": "Kelvinsong · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dispersive_prism.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Comparison_refraction_diffraction_spectra.svg/960px-Comparison_refraction_diffraction_spectra.svg.png",
        "alt": "프리즘 관련 사진 2",
        "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Comparison_refraction_diffraction_spectra.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Light_dispersion_of_a_compact_fluorescent_lamp_seen_through_an_Amici_direct-vision_prism_PNr%C2%B00114.jpg/960px-Light_dispersion_of_a_compact_fluorescent_lamp_seen_through_an_Amici_direct-vision_prism_PNr%C2%B00114.jpg",
        "alt": "프리즘 관련 사진 3",
        "credit": "D-Kuru · CC BY-SA 3.0 at · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Light_dispersion_of_a_compact_fluorescent_lamp_seen_through_an_Amici_direct-vision_prism_PNr%C2%B00114.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Mplwp_dispersion_curves.svg/960px-Mplwp_dispersion_curves.svg.png",
        "alt": "프리즘 관련 사진 4",
        "credit": "Geek3 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mplwp_dispersion_curves.svg"
      }
    ]
  },
  "compass": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2016_Busola.JPG/960px-2016_Busola.JPG",
      "alt": "나침반 관련 사진 1",
      "credit": "Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:2016_Busola.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2016_Busola.JPG/960px-2016_Busola.JPG",
        "alt": "나침반 관련 사진 1",
        "credit": "Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2016_Busola.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/53/Model_Si_Nan_of_Han_Dynasty.jpg",
        "alt": "나침반 관련 사진 2",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Model_Si_Nan_of_Han_Dynasty.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Walkers_compass_arp.jpg/960px-Walkers_compass_arp.jpg",
        "alt": "나침반 관련 사진 3",
        "credit": "Arpingstone · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Walkers_compass_arp.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Cammenga-lensatic-compass-model-27.jpg/960px-Cammenga-lensatic-compass-model-27.jpg",
        "alt": "나침반 관련 사진 4",
        "credit": "Siberex · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cammenga-lensatic-compass-model-27.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/CompassWick.jpg/960px-CompassWick.jpg",
        "alt": "나침반 관련 사진 5",
        "credit": "Etan J. Tal · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CompassWick.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/%D7%9E%D7%A6%D7%A4%D7%9F.jpg/960px-%D7%9E%D7%A6%D7%A4%D7%9F.jpg",
        "alt": "나침반 관련 사진 6",
        "credit": "Yannay Levi · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D7%9E%D7%A6%D7%A4%D7%9F.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Northerly_and_southerly_turning_errors.png/960px-Northerly_and_southerly_turning_errors.png",
        "alt": "나침반 관련 사진 7",
        "credit": "Federal Aviation Administration · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Northerly_and_southerly_turning_errors.png"
      }
    ]
  },
  "thermometer": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Mercury_Thermometer.jpg",
      "alt": "온도계 관련 사진 1",
      "credit": "Anonimski · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Mercury_Thermometer.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Mercury_Thermometer.jpg",
        "alt": "온도계 관련 사진 1",
        "credit": "Anonimski · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mercury_Thermometer.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Fludd_figure_of_philo_experiment.png/960px-Fludd_figure_of_philo_experiment.png",
        "alt": "온도계 관련 사진 2",
        "credit": "Nysus · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fludd_figure_of_philo_experiment.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Hasler_scale.png/960px-Hasler_scale.png",
        "alt": "온도계 관련 사진 3",
        "credit": "Nysus · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hasler_scale.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Termometri_cinquantigradi_inv_85_IF_46774.jpg",
        "alt": "온도계 관련 사진 4",
        "credit": "Museo Galileo · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Termometri_cinquantigradi_inv_85_IF_46774.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Clinical_thermometer_38.7.JPG/960px-Clinical_thermometer_38.7.JPG",
        "alt": "온도계 관련 사진 5",
        "credit": "Menchi · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Clinical_thermometer_38.7.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/Alcohol-In-Glass_Taylor_Thermometer.jpg",
        "alt": "온도계 관련 사진 6",
        "credit": "Couch-scratching-cats · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Alcohol-In-Glass_Taylor_Thermometer.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Raumthermometer_Fahrenheit%2BCelsius.jpg",
        "alt": "온도계 관련 사진 7",
        "credit": "Stilfehler · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Raumthermometer_Fahrenheit%2BCelsius.jpg"
      }
    ]
  },
  "spring-scale": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Spring_scale_-_3241.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "용수철저울 대표 사진",
      "credit": "Amada44 · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Spring_scale_-_3241.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Spring_scale_-_3241.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "용수철저울 대표 사진",
        "credit": "Amada44 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spring_scale_-_3241.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Force_Gauge.jpg/960px-Force_Gauge.jpg",
        "alt": "용수철저울 관련 사진 1",
        "credit": "Huugo · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Force_Gauge.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Machined_Spring.jpg",
        "alt": "용수철저울 관련 사진 2",
        "credit": "RKingsbury · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Machined_Spring.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Sanyo_MR-110_Battery_Contacts_%2836717564412%29.jpg/960px-Sanyo_MR-110_Battery_Contacts_%2836717564412%29.jpg",
        "alt": "용수철저울 관련 사진 3",
        "credit": "tony_duell · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sanyo_MR-110_Battery_Contacts_(36717564412).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Different-types-of-mechanical-stress_EN.svg/960px-Different-types-of-mechanical-stress_EN.svg.png",
        "alt": "용수철저울 관련 사진 4",
        "credit": "MikeRun · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Different-types-of-mechanical-stress_EN.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Springs_009.jpg/960px-Springs_009.jpg",
        "alt": "용수철저울 관련 사진 5",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Springs_009.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Reverb-3.jpg/960px-Reverb-3.jpg",
        "alt": "용수철저울 관련 사진 6",
        "credit": "Grebe · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Reverb-3.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/Torsion-Bar_with-load.jpg",
        "alt": "용수철저울 관련 사진 7",
        "credit": "User:B5o5m5b · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Torsion-Bar_with-load.jpg"
      }
    ]
  },
  "printer": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/HP_Laserjet_5_DN_1.jpg",
      "alt": "프린터 관련 사진 1",
      "credit": "Thiemo Schuff · CC BY-SA 3.0 de · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:HP_Laserjet_5_DN_1.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/HP_Laserjet_5_DN_1.jpg",
        "alt": "프린터 관련 사진 1",
        "credit": "Thiemo Schuff · CC BY-SA 3.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HP_Laserjet_5_DN_1.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/Nintendo_PocketPrinter.JPG",
        "alt": "프린터 관련 사진 2",
        "credit": "Nmaeda · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nintendo_PocketPrinter.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Epson_Wide_Carriage_9-pin_printer_-_with_legal_paper_8.5x14.jpg/960px-Epson_Wide_Carriage_9-pin_printer_-_with_legal_paper_8.5x14.jpg",
        "alt": "프린터 관련 사진 3",
        "credit": "Dale Mahalko · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Epson_Wide_Carriage_9-pin_printer_-_with_legal_paper_8.5x14.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/3D_printer_at_35c3_01.jpg/960px-3D_printer_at_35c3_01.jpg",
        "alt": "프린터 관련 사진 4",
        "credit": "Leonhard Lenz · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:3D_printer_at_35c3_01.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Toshiba_e-studio_6529a_Printer_at_Huron_University_College.jpg/960px-Toshiba_e-studio_6529a_Printer_at_Huron_University_College.jpg",
        "alt": "프린터 관련 사진 5",
        "credit": "Gogerr · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Toshiba_e-studio_6529a_Printer_at_Huron_University_College.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Ink-jet-cartridge.jpg",
        "alt": "프린터 관련 사진 6",
        "credit": "No machine-readable author provided. Julo assumed (based on  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ink-jet-cartridge.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/HP_DeskJet_2630_All-in-One_Printer.jpg/960px-HP_DeskJet_2630_All-in-One_Printer.jpg",
        "alt": "프린터 관련 사진 7",
        "credit": "Kskhh · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HP_DeskJet_2630_All-in-One_Printer.jpg"
      }
    ]
  },
  "qr-code": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/QR_Code_Linking_to_QR_Code_Apps.png/960px-QR_Code_Linking_to_QR_Code_Apps.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "QR코드 대표 사진",
      "credit": "User1042 · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:QR_Code_Linking_to_QR_Code_Apps.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/QR_Code_Linking_to_QR_Code_Apps.png/960px-QR_Code_Linking_to_QR_Code_Apps.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "QR코드 대표 사진",
        "credit": "User1042 · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:QR_Code_Linking_to_QR_Code_Apps.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/460-0095-COVID-19_7-2021-hinnerk-ruemenapf.jpg/960px-460-0095-COVID-19_7-2021-hinnerk-ruemenapf.jpg",
        "alt": "QR코드 관련 사진 1",
        "credit": "Hinnerk Rümenapf (Hinnerk R), https://hinnerk.ruemenapf.de · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:460-0095-COVID-19_7-2021-hinnerk-ruemenapf.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/How_QR_codes_are_created.jpg/960px-How_QR_codes_are_created.jpg",
        "alt": "QR코드 관련 사진 2",
        "credit": "Dicklyon · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:How_QR_codes_are_created.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Japan-qr-code-billboard.jpg/960px-Japan-qr-code-billboard.jpg",
        "alt": "QR코드 관련 사진 3",
        "credit": "Nicolas1981 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Japan-qr-code-billboard.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Z80-Tianjin_-Beijing.jpg/960px-Z80-Tianjin_-Beijing.jpg",
        "alt": "QR코드 관련 사진 4",
        "credit": "China Railway · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Z80-Tianjin_-Beijing.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/QR_code_on_Pepsi_Diet_can.jpg/960px-QR_code_on_Pepsi_Diet_can.jpg",
        "alt": "QR코드 관련 사진 5",
        "credit": "David Alcubierre · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:QR_code_on_Pepsi_Diet_can.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/460-0061-COVID-19_7-2021-hinnerk-ruemenapf.jpg/960px-460-0061-COVID-19_7-2021-hinnerk-ruemenapf.jpg",
        "alt": "QR코드 관련 사진 6",
        "credit": "Hinnerk Rümenapf (Hinnerk R), https://hinnerk.ruemenapf.de · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:460-0061-COVID-19_7-2021-hinnerk-ruemenapf.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/QR_code_Wi-Fi_generic.svg/960px-QR_code_Wi-Fi_generic.svg.png",
        "alt": "QR코드 관련 사진 7",
        "credit": "Original: FlippyFlink Vector: OmegaFallon, edited by Belbury · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:QR_code_Wi-Fi_generic.svg"
      }
    ]
  },
  "nfc": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/NFC_tag.jpg/960px-NFC_tag.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "NFC 대표 사진",
      "credit": "Andreas · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:NFC_tag.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/NFC_tag.jpg/960px-NFC_tag.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "NFC 대표 사진",
        "credit": "Andreas · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NFC_tag.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Data_Networks_classification_by_spatial_scope.svg/960px-Data_Networks_classification_by_spatial_scope.svg.png",
        "alt": "NFC 관련 사진 1",
        "credit": "Michel Bakni · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Data_Networks_classification_by_spatial_scope.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/PXE1.jpg/960px-PXE1.jpg",
        "alt": "NFC 관련 사진 2",
        "credit": "Kawe Mazidjatari · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PXE1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/NFC_Protocol_Stack.png/960px-NFC_Protocol_Stack.png",
        "alt": "NFC 관련 사진 3",
        "credit": "Erik Hubers · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NFC_Protocol_Stack.png"
      }
    ]
  },
  "clock-quartz": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Ronda_startech_quartz_movement_5040.F.tif/lossless-page1-330px-Ronda_startech_quartz_movement_5040.F.tif.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "수정시계 대표 사진",
      "credit": "Movements for watchbrands · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ronda_startech_quartz_movement_5040.F.tif"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Ronda_startech_quartz_movement_5040.F.tif/lossless-page1-330px-Ronda_startech_quartz_movement_5040.F.tif.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "수정시계 대표 사진",
        "credit": "Movements for watchbrands · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ronda_startech_quartz_movement_5040.F.tif"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Clock_lock.jpg/960px-Clock_lock.jpg",
        "alt": "수정시계 관련 사진 1",
        "credit": "FML (talk · contribs) · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Clock_lock.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Quartz_watch_ubt_EXP_123.JPG/960px-Quartz_watch_ubt_EXP_123.JPG",
        "alt": "수정시계 관련 사진 2",
        "credit": "© 2010 by Tomasz Sienicki [user: tsca, mail: tomasz.sienicki · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Quartz_watch_ubt_EXP_123.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/61/Circuitboard_from_chronograph-watch.jpg",
        "alt": "수정시계 관련 사진 3",
        "credit": "Chribbe76 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Circuitboard_from_chronograph-watch.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Quartz_Clockwork_%28disassembled%29.jpg/960px-Quartz_Clockwork_%28disassembled%29.jpg",
        "alt": "수정시계 관련 사진 4",
        "credit": "Medvedev · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Quartz_Clockwork_(disassembled).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Armbanduhr_Rueckseite.jpg/960px-Armbanduhr_Rueckseite.jpg",
        "alt": "수정시계 관련 사진 5",
        "credit": "Garitzko · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Armbanduhr_Rueckseite.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Inside_QuartzCrystal-Tuningfork.jpg",
        "alt": "수정시계 관련 사진 6",
        "credit": "Chribbe76 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Inside_QuartzCrystal-Tuningfork.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Omega_Chronometer_Megaquartz_f4.19_MHz.jpg/960px-Omega_Chronometer_Megaquartz_f4.19_MHz.jpg",
        "alt": "수정시계 관련 사진 7",
        "credit": "Omega-collector · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Omega_Chronometer_Megaquartz_f4.19_MHz.jpg"
      }
    ]
  },
  "radio-antenna": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/A_television_antenna_in_Kakinada.JPG/960px-A_television_antenna_in_Kakinada.JPG",
      "alt": "안테나 관련 사진 1",
      "credit": "Adityamadhav83 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:A_television_antenna_in_Kakinada.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/A_television_antenna_in_Kakinada.JPG/960px-A_television_antenna_in_Kakinada.JPG",
        "alt": "안테나 관련 사진 1",
        "credit": "Adityamadhav83 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_television_antenna_in_Kakinada.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Maszt_radiowy_w_Konstantynowie.jpg/960px-Maszt_radiowy_w_Konstantynowie.jpg",
        "alt": "안테나 관련 사진 2",
        "credit": "R. Kreyser · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Maszt_radiowy_w_Konstantynowie.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/The_Atacama_Large_Millimeter_submillimeter_Array_%28ALMA%29_by_night_under_the_Magellanic_Clouds.jpg/960px-The_Atacama_Large_Millimeter_submillimeter_Array_%28ALMA%29_by_night_under_the_Magellanic_Clouds.jpg",
        "alt": "안테나 관련 사진 3",
        "credit": "ESO/C. Malin · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_Atacama_Large_Millimeter_submillimeter_Array_(ALMA)_by_night_under_the_Magellanic_Clouds.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Half_%E2%80%93_Wave_Dipole.jpg/960px-Half_%E2%80%93_Wave_Dipole.jpg",
        "alt": "안테나 관련 사진 5",
        "credit": "Schwarzbeck Mess-Elektronik · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Half_%E2%80%93_Wave_Dipole.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/da/Felder_um_Dipol.jpg",
        "alt": "안테나 관련 사진 6",
        "credit": "Averse · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Felder_um_Dipol.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/6_sector_site_in_CDMA.jpg",
        "alt": "안테나 관련 사진 7",
        "credit": "hardikvasa · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:6_sector_site_in_CDMA.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Antenna.jpg/960px-Antenna.jpg",
        "alt": "안테나 관련 사진 7",
        "credit": "Yonatan Horan · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Antenna.jpg"
      }
    ]
  },
  "magnet": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/A-1_horseshoe-magnet-red-silver-iron-filings-AHD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "자석 대표 사진",
      "credit": "Oguraclutch · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:A-1_horseshoe-magnet-red-silver-iron-filings-AHD.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/A-1_horseshoe-magnet-red-silver-iron-filings-AHD.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "자석 대표 사진",
        "credit": "Oguraclutch · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A-1_horseshoe-magnet-red-silver-iron-filings-AHD.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Magnetite_sample_with_neodymium_magnet.jpg/960px-Magnetite_sample_with_neodymium_magnet.jpg",
        "alt": "자석 관련 사진 1",
        "credit": "GOKLuLe 盧樂 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetite_sample_with_neodymium_magnet.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/VFPt_Solenoid_correct2.svg/960px-VFPt_Solenoid_correct2.svg.png",
        "alt": "자석 관련 사진 2",
        "credit": "Geek3 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VFPt_Solenoid_correct2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Magnet0873.png/960px-Magnet0873.png",
        "alt": "자석 관련 사진 3",
        "credit": "Newton Henry Black · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnet0873.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Hard_disk.jpg/960px-Hard_disk.jpg",
        "alt": "자석 관련 사진 4",
        "credit": "Inklein · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hard_disk.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Magnetic_separator_hg.jpg/960px-Magnetic_separator_hg.jpg",
        "alt": "자석 관련 사진 5",
        "credit": "Hannes Grobe 19:04, 3 September 2006 (UTC) · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetic_separator_hg.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/M_tic.jpg/960px-M_tic.jpg",
        "alt": "자석 관련 사진 6",
        "credit": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Canon 70-20 · GFDL 1.2 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:M_tic.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Ceramic_magnets.jpg/960px-Ceramic_magnets.jpg",
        "alt": "자석 관련 사진 7",
        "credit": "Omegatron · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ceramic_magnets.jpg"
      }
    ]
  },
  "pressure-cooker": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Pressure_cooker.jpg/960px-Pressure_cooker.jpg",
      "alt": "압력솥 관련 사진 1",
      "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Pressure_cooker.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Pressure_cooker.jpg/960px-Pressure_cooker.jpg",
        "alt": "압력솥 관련 사진 1",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pressure_cooker.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Pressure_cooker_manufactured_by_Georg_Gutbrod%2C_Stuttgart%2C_about_1864.jpg",
        "alt": "압력솥 관련 사진 2",
        "credit": "FDrummondH · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pressure_cooker_manufactured_by_Georg_Gutbrod,_Stuttgart,_about_1864.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Super_Cocotte_decor_SEB-MGR_Lyon-IMG_9918.jpg/960px-Super_Cocotte_decor_SEB-MGR_Lyon-IMG_9918.jpg",
        "alt": "압력솥 관련 사진 3",
        "credit": "Rama · CC BY-SA 2.0 fr · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Super_Cocotte_decor_SEB-MGR_Lyon-IMG_9918.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/WMF_Schnelldrucktopf_4%2C5_Liter_Perfect_Ultra_retouched.jpg/960px-WMF_Schnelldrucktopf_4%2C5_Liter_Perfect_Ultra_retouched.jpg",
        "alt": "압력솥 관련 사진 4",
        "credit": "Stefan-Xp · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:WMF_Schnelldrucktopf_4,5_Liter_Perfect_Ultra_retouched.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Instant_Pot_DUO60_pressure_cooker.jpg/960px-Instant_Pot_DUO60_pressure_cooker.jpg",
        "alt": "압력솥 관련 사진 5",
        "credit": "Your Best Digs · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Instant_Pot_DUO60_pressure_cooker.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Dampfdruckkurve.svg/960px-Dampfdruckkurve.svg.png",
        "alt": "압력솥 관련 사진 6",
        "credit": "User:Markus Schweiss · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dampfdruckkurve.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Pressure_cooker_oval_lid.jpg/960px-Pressure_cooker_oval_lid.jpg",
        "alt": "압력솥 관련 사진 7",
        "credit": "Hustvedt · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pressure_cooker_oval_lid.jpg"
      }
    ]
  },
  "humidifier": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Ultrasonic_humidifier.jpg/960px-Ultrasonic_humidifier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "가습기 대표 사진",
      "credit": "MaxSem · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ultrasonic_humidifier.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Ultrasonic_humidifier.jpg/960px-Ultrasonic_humidifier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "가습기 대표 사진",
        "credit": "MaxSem · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ultrasonic_humidifier.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Augsburg_Schaezlerpalais_Mattes_2013-05-05_%2823%29.JPG/960px-Augsburg_Schaezlerpalais_Mattes_2013-05-05_%2823%29.JPG",
        "alt": "가습기 관련 사진 1",
        "credit": "User:Mattes · CC BY 2.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Augsburg_Schaezlerpalais_Mattes_2013-05-05_(23).JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/97/Ceiling_vent.jpg",
        "alt": "가습기 관련 사진 2",
        "credit": "Teepetersen · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ceiling_vent.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Ultrasonic_Cool_Mist_Humidifier.jpg",
        "alt": "가습기 관련 사진 3",
        "credit": "Roecrew · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ultrasonic_Cool_Mist_Humidifier.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/%D8%AF%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%A8%D8%AE%D9%88%D8%B1_%D8%B3%D8%B1%D8%AF.jpg/960px-%D8%AF%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%A8%D8%AE%D9%88%D8%B1_%D8%B3%D8%B1%D8%AF.jpg",
        "alt": "가습기 관련 사진 4",
        "credit": "Mahdijiba · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D8%AF%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%A8%D8%AE%D9%88%D8%B1_%D8%B3%D8%B1%D8%AF.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Sony_VPL-HS1_-_Delta_Electronic_Toto_TYF_300-J01-92424.jpg/960px-Sony_VPL-HS1_-_Delta_Electronic_Toto_TYF_300-J01-92424.jpg",
        "alt": "가습기 관련 사진 5",
        "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sony_VPL-HS1_-_Delta_Electronic_Toto_TYF_300-J01-92424.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Cloud_forest_mount_kinabalu.jpg/960px-Cloud_forest_mount_kinabalu.jpg",
        "alt": "가습기 관련 사진 6",
        "credit": "No machine-readable author provided. NepGrower~commonswiki a · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cloud_forest_mount_kinabalu.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/The_Paranal-Armazones_area.jpg/960px-The_Paranal-Armazones_area.jpg",
        "alt": "가습기 관련 사진 7",
        "credit": "ESO/M. Tarenghi · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_Paranal-Armazones_area.jpg"
      }
    ]
  },
  "microwave-tower": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Cell_tower_aerial.jpg/960px-Cell_tower_aerial.jpg",
      "alt": "이동통신 기지국 관련 사진 1",
      "credit": "Wikideas1 · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Cell_tower_aerial.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Cell_tower_aerial.jpg/960px-Cell_tower_aerial.jpg",
        "alt": "이동통신 기지국 관련 사진 1",
        "credit": "Wikideas1 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cell_tower_aerial.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Lattice_cell_tower-2.jpg/960px-Lattice_cell_tower-2.jpg",
        "alt": "이동통신 기지국 관련 사진 2",
        "credit": "Wikideas1 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lattice_cell_tower-2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/A_Cell_Tower_in_Peristeri%2C_Greece.jpg/960px-A_Cell_Tower_in_Peristeri%2C_Greece.jpg",
        "alt": "이동통신 기지국 관련 사진 3",
        "credit": "Spilol22 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_Cell_Tower_in_Peristeri,_Greece.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Cell_site_antenna_on_a_building_with_a_bird_on_top_in_October_2026_in_the_Netherlands.jpg/960px-Cell_site_antenna_on_a_building_with_a_bird_on_top_in_October_2026_in_the_Netherlands.jpg",
        "alt": "이동통신 기지국 관련 사진 4",
        "credit": "Alexis Jazz · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cell_site_antenna_on_a_building_with_a_bird_on_top_in_October_2026_in_the_Netherlands.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Mauston_water_tower_with_cellular_tower_on_top.jpg/960px-Mauston_water_tower_with_cellular_tower_on_top.jpg",
        "alt": "이동통신 기지국 관련 사진 5",
        "credit": "Wikideas1 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mauston_water_tower_with_cellular_tower_on_top.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Water_tower_cellular.webp/960px-Water_tower_cellular.webp",
        "alt": "이동통신 기지국 관련 사진 6",
        "credit": "Flickr - Ron Cogswell · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Water_tower_cellular.webp"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Dannenberg_Chimney.JPG/960px-Dannenberg_Chimney.JPG",
        "alt": "이동통신 기지국 관련 사진 7",
        "credit": "Zonk43 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dannenberg_Chimney.JPG"
      }
    ]
  },
  "photosynthesis": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Photosynthesis_en.svg/960px-Photosynthesis_en.svg.png",
      "alt": "광합성 관련 사진 1",
      "credit": "At09kg, Wattcle, Nefronus At09kg: original Wattcle: vector g · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Photosynthesis_en.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Photosynthesis_en.svg/960px-Photosynthesis_en.svg.png",
        "alt": "광합성 관련 사진 1",
        "credit": "At09kg, Wattcle, Nefronus At09kg: original Wattcle: vector g · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Photosynthesis_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Seawifs_global_biosphere.jpg/960px-Seawifs_global_biosphere.jpg",
        "alt": "광합성 관련 사진 2",
        "credit": "Provided by the SeaWiFS Project, Goddard Space Flight Center · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seawifs_global_biosphere.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Simple_photosynthesis_overview.svg/960px-Simple_photosynthesis_overview.svg.png",
        "alt": "광합성 관련 사진 3",
        "credit": "Daniel Mayer (mav) - original imageVector version by Yerpo · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simple_photosynthesis_overview.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Chloroplast.svg/960px-Chloroplast.svg.png",
        "alt": "광합성 관련 사진 4",
        "credit": "SuperManu · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chloroplast.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Thylakoid_membrane_3.svg/960px-Thylakoid_membrane_3.svg.png",
        "alt": "광합성 관련 사진 5",
        "credit": "Somepics · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thylakoid_membrane_3.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Z-scheme.png",
        "alt": "광합성 관련 사진 6",
        "credit": "w:User:Bensaccount · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Z-scheme.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Calvin_Cycle_5.svg/960px-Calvin_Cycle_5.svg.png",
        "alt": "광합성 관련 사진 7",
        "credit": "Tleave2000 Mike Jones · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Calvin_Cycle_5.svg"
      }
    ]
  },
  "cellular-respiration": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/CellRespiration.svg/960px-CellRespiration.svg.png",
      "alt": "세포 호흡 관련 사진 1",
      "credit": "RegisFrey · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:CellRespiration.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/CellRespiration.svg/960px-CellRespiration.svg.png",
        "alt": "세포 호흡 관련 사진 1",
        "credit": "RegisFrey · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CellRespiration.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Carbon_Catabolism.png/960px-Carbon_Catabolism.png",
        "alt": "세포 호흡 관련 사진 2",
        "credit": "Mplanine · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carbon_Catabolism.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Respiration_diagram.png",
        "alt": "세포 호흡 관련 사진 3",
        "credit": "Bio4lyfe · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Respiration_diagram.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Oxidative_phosphorylation.svg/960px-Oxidative_phosphorylation.svg.png",
        "alt": "세포 호흡 관련 사진 4",
        "credit": "Irinapickle · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Oxidative_phosphorylation.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Metabolic_Metro_Map_%28no_legends%29.svg/960px-Metabolic_Metro_Map_%28no_legends%29.svg.png",
        "alt": "세포 호흡 관련 사진 5",
        "credit": "Chakazul · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Metabolic_Metro_Map_(no_legends).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Animal_mitochondrion_diagram_en.svg/960px-Animal_mitochondrion_diagram_en.svg.png",
        "alt": "세포 호흡 관련 사진 6",
        "credit": "Mariana Ruiz Villarreal LadyofHats · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Animal_mitochondrion_diagram_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Animal_Cell.svg/960px-Animal_Cell.svg.png",
        "alt": "세포 호흡 관련 사진 7",
        "credit": "Kelvinsong · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Animal_Cell.svg"
      }
    ]
  },
  "cell-membrane": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Cell_membrane_detailed_diagram_4.svg/960px-Cell_membrane_detailed_diagram_4.svg.png",
      "alt": "세포막 관련 사진 1",
      "credit": "derivative work: Dhatfield (talk) Cell_membrane_detailed_dia · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Cell_membrane_detailed_diagram_4.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Cell_membrane_detailed_diagram_4.svg/960px-Cell_membrane_detailed_diagram_4.svg.png",
        "alt": "세포막 관련 사진 1",
        "credit": "derivative work: Dhatfield (talk) Cell_membrane_detailed_dia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cell_membrane_detailed_diagram_4.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Celltypes.svg/960px-Celltypes.svg.png",
        "alt": "세포막 관련 사진 2",
        "credit": "Science Primer (National Center for Biotechnology Informatio · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Celltypes.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Membrane_Lipids.svg/960px-Membrane_Lipids.svg.png",
        "alt": "세포막 관련 사진 3",
        "credit": "Vectorization: Hbf878 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Membrane_Lipids.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cell_membrane_detailed_diagram_en.svg/960px-Cell_membrane_detailed_diagram_en.svg.png",
        "alt": "세포막 관련 사진 4",
        "credit": "Mariana Ruiz · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cell_membrane_detailed_diagram_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Blausen_0213_CellularDiffusion.png/960px-Blausen_0213_CellularDiffusion.png",
        "alt": "세포막 관련 사진 5",
        "credit": "BruceBlaus. When using this image in external sources it can · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blausen_0213_CellularDiffusion.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Fluid_Mosaic.svg/960px-Fluid_Mosaic.svg.png",
        "alt": "세포막 관련 사진 6",
        "credit": "Jerome Walker · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fluid_Mosaic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Alpha_Intercalated_Cell_Cartoon.svg/960px-Alpha_Intercalated_Cell_Cartoon.svg.png",
        "alt": "세포막 관련 사진 7",
        "credit": "Felix-felix and Rswarbrick · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Alpha_Intercalated_Cell_Cartoon.svg"
      }
    ]
  },
  "dna": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png/960px-DNA_Structure%2BKey%2BLabelled.pn_NoBB.png",
      "alt": "DNA 관련 사진 1",
      "credit": "Zephyris · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:DNA_Structure%2BKey%2BLabelled.pn_NoBB.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png/960px-DNA_Structure%2BKey%2BLabelled.pn_NoBB.png",
        "alt": "DNA 관련 사진 1",
        "credit": "Zephyris · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_Structure%2BKey%2BLabelled.pn_NoBB.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Chromosome_DNA_Gene_unannotated.svg/960px-Chromosome_DNA_Gene_unannotated.svg.png",
        "alt": "DNA 관련 사진 2",
        "credit": "Thomas Shafee · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chromosome_DNA_Gene_unannotated.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/DNA_chemical_structure.svg/960px-DNA_chemical_structure.svg.png",
        "alt": "DNA 관련 사진 3",
        "credit": "Madprime (talk · contribs) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_chemical_structure.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/DNA-ligand-by-Abalone.png/960px-DNA-ligand-by-Abalone.png",
        "alt": "DNA 관련 사진 4",
        "credit": "P99am · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA-ligand-by-Abalone.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Base_pair_GC.svg/960px-Base_pair_GC.svg.png",
        "alt": "DNA 관련 사진 5",
        "credit": "Yikrazuul · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Base_pair_GC.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Base_pair_AT.svg/960px-Base_pair_AT.svg.png",
        "alt": "DNA 관련 사진 6",
        "credit": "Yikrazuul · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Base_pair_AT.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Human_karyotype_with_bands_and_sub-bands.png/960px-Human_karyotype_with_bands_and_sub-bands.png",
        "alt": "DNA 관련 사진 7",
        "credit": "Mikael Häggström, M.D. Author info - Reusing images- Conflic · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Human_karyotype_with_bands_and_sub-bands.png"
      }
    ]
  },
  "enzyme": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Glucosidase_enzyme.png/960px-Glucosidase_enzyme.png",
      "alt": "효소 관련 사진 1",
      "credit": "Thomas Shafee · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Glucosidase_enzyme.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Glucosidase_enzyme.png/960px-Glucosidase_enzyme.png",
        "alt": "효소 관련 사진 1",
        "credit": "Thomas Shafee · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Glucosidase_enzyme.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Myoglobin.png/960px-Myoglobin.png",
        "alt": "효소 관련 사진 2",
        "credit": "→AzaToth · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Myoglobin.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/IUPAC_definition_for_enzymes.png",
        "alt": "효소 관련 사진 3",
        "credit": "International Union of Pure and Applied Chemistry (IUPAC) · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:IUPAC_definition_for_enzymes.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Q10_graph_c.svg/960px-Q10_graph_c.svg.png",
        "alt": "효소 관련 사진 4",
        "credit": "Thomas Shafee · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Q10_graph_c.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Enzyme_structure.svg/960px-Enzyme_structure.svg.png",
        "alt": "효소 관련 사진 5",
        "credit": "Thomas Shafee · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Enzyme_structure.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Hexokinase_induced_fit.svg/960px-Hexokinase_induced_fit.svg.png",
        "alt": "효소 관련 사진 6",
        "credit": "Thomas Shafee · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hexokinase_induced_fit.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Transketolase_%2B_TPP.png/960px-Transketolase_%2B_TPP.png",
        "alt": "효소 관련 사진 7",
        "credit": "Thomas Shafee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transketolase_%2B_TPP.png"
      }
    ]
  },
  "blood-circulation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Circulatory_System_en.svg/960px-Circulatory_System_en.svg.png",
      "alt": "혈액순환 관련 사진 1",
      "credit": "LadyofHats, Mariana Ruiz Villarreal · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Circulatory_System_en.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Circulatory_System_en.svg/960px-Circulatory_System_en.svg.png",
        "alt": "혈액순환 관련 사진 1",
        "credit": "LadyofHats, Mariana Ruiz Villarreal · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Circulatory_System_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/2101_Blood_Flow_Through_the_Heart.jpg/960px-2101_Blood_Flow_Through_the_Heart.jpg",
        "alt": "혈액순환 관련 사진 2",
        "credit": "OpenStax College · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2101_Blood_Flow_Through_the_Heart.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Blood_oxygenation_to_the_pulmonary_and_systemic_circulation.svg/960px-Blood_oxygenation_to_the_pulmonary_and_systemic_circulation.svg.png",
        "alt": "혈액순환 관련 사진 3",
        "credit": "Sasha River Santilla · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blood_oxygenation_to_the_pulmonary_and_systemic_circulation.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/2119_Pulmonary_Circuit.jpg/960px-2119_Pulmonary_Circuit.jpg",
        "alt": "혈액순환 관련 사진 4",
        "credit": "OpenStax College · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2119_Pulmonary_Circuit.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/2105_Capillary_Bed.jpg/960px-2105_Capillary_Bed.jpg",
        "alt": "혈액순환 관련 사진 5",
        "credit": "OpenStax College · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2105_Capillary_Bed.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Capillary_system_CERT.jpg",
        "alt": "혈액순환 관련 사진 6",
        "credit": "Community Emergency Response Team · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Capillary_system_CERT.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Vein_art_near.png",
        "alt": "혈액순환 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vein_art_near.png"
      }
    ]
  },
  "neuron": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Blausen_0657_MultipolarNeuron.png/960px-Blausen_0657_MultipolarNeuron.png",
      "alt": "뉴런(신경세포) 관련 사진 1",
      "credit": "BruceBlaus · CC BY 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Blausen_0657_MultipolarNeuron.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Blausen_0657_MultipolarNeuron.png/960px-Blausen_0657_MultipolarNeuron.png",
        "alt": "뉴런(신경세포) 관련 사진 1",
        "credit": "BruceBlaus · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blausen_0657_MultipolarNeuron.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Complete_neuron_cell_diagram_en.svg/960px-Complete_neuron_cell_diagram_en.svg.png",
        "alt": "뉴런(신경세포) 관련 사진 2",
        "credit": "LadyofHats · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Complete_neuron_cell_diagram_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Anatomy_of_a_Neuron_with_Synapse.png/960px-Anatomy_of_a_Neuron_with_Synapse.png",
        "alt": "뉴런(신경세포) 관련 사진 3",
        "credit": "Amyleesterling · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Anatomy_of_a_Neuron_with_Synapse.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Gyrus_Dentatus_40x.jpg/960px-Gyrus_Dentatus_40x.jpg",
        "alt": "뉴런(신경세포) 관련 사진 4",
        "credit": "MethoxyRoxy · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gyrus_Dentatus_40x.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/SUM_110913_Cort_Neurons_2.5d_in_vitro_488_Phalloidin_no_perm_4_cmle-2.png/960px-SUM_110913_Cort_Neurons_2.5d_in_vitro_488_Phalloidin_no_perm_4_cmle-2.png",
        "alt": "뉴런(신경세포) 관련 사진 5",
        "credit": "Howard Vindin · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SUM_110913_Cort_Neurons_2.5d_in_vitro_488_Phalloidin_no_perm_4_cmle-2.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/GFPneuron.png",
        "alt": "뉴런(신경세포) 관련 사진 6",
        "credit": "Original uploader was Nrets at en.wikipedia · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GFPneuron.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Structural_classification_of_neurons_by_polarity_hariadhi.svg/960px-Structural_classification_of_neurons_by_polarity_hariadhi.svg.png",
        "alt": "뉴런(신경세포) 관련 사진 7",
        "credit": "Hariadhi · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Structural_classification_of_neurons_by_polarity_hariadhi.svg"
      }
    ]
  },
  "digestion": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Digestive_system_diagram_en.svg/960px-Digestive_system_diagram_en.svg.png",
      "alt": "소화 관련 사진 1",
      "credit": "Mariana Ruiz, Jmarchn · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Digestive_system_diagram_en.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Digestive_system_diagram_en.svg/960px-Digestive_system_diagram_en.svg.png",
        "alt": "소화 관련 사진 1",
        "credit": "Mariana Ruiz, Jmarchn · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Digestive_system_diagram_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/GI_normal.jpg/960px-GI_normal.jpg",
        "alt": "소화 관련 사진 2",
        "credit": "National Cancer Institute · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GI_normal.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/3D_Medical_Animation_Oral_Cavity.jpg/960px-3D_Medical_Animation_Oral_Cavity.jpg",
        "alt": "소화 관련 사진 3",
        "credit": "https://www.scientificanimations.com · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:3D_Medical_Animation_Oral_Cavity.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Blausen_0780_SalivaryGlands.png/960px-Blausen_0780_SalivaryGlands.png",
        "alt": "소화 관련 사진 4",
        "credit": "BruceBlaus. When using this image in external sources it can · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blausen_0780_SalivaryGlands.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Illu01_head_neck.jpg",
        "alt": "소화 관련 사진 5",
        "credit": "Arcadian · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Illu01_head_neck.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Gray1015.png",
        "alt": "소화 관련 사진 6",
        "credit": "Henry Vandyke Carter · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gray1015.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Gray958.png",
        "alt": "소화 관련 사진 7",
        "credit": "Henry Vandyke Carter · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gray958.png"
      }
    ]
  },
  "food-chain": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Food_chain.png",
      "alt": "먹이그물 관련 사진 1",
      "credit": "Composition by Amada44 · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Food_chain.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Food_chain.png",
        "alt": "먹이그물 관련 사진 1",
        "credit": "Composition by Amada44 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Food_chain.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Ecological_Pyramid.svg/960px-Ecological_Pyramid.svg.png",
        "alt": "먹이그물 관련 사진 2",
        "credit": "Swiggity.Swag.YOLO.Bro · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ecological_Pyramid.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Chesapeake_Waterbird_Food_Web.jpg",
        "alt": "먹이그물 관련 사진 3",
        "credit": "Matthew C. Perry · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chesapeake_Waterbird_Food_Web.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Sea_otter_cropped.jpg",
        "alt": "먹이그물 관련 사진 4",
        "credit": "Mike Baird from Morro Bay, USA · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sea_otter_cropped.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/40/Aquatic_food_web.jpg",
        "alt": "먹이그물 관련 사진 5",
        "credit": "Kestin Schulz, Mariya W. Smit, Lydie Herfort and Holly M. Si · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aquatic_food_web.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/FoodWebSimple.svg/960px-FoodWebSimple.svg.png",
        "alt": "먹이그물 관련 사진 6",
        "credit": "User:Thompsma (original), User:Kayau (SVG) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FoodWebSimple.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/TrophicWeb.jpg/960px-TrophicWeb.jpg",
        "alt": "먹이그물 관련 사진 7",
        "credit": "Thompsma · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:TrophicWeb.jpg"
      }
    ]
  },
  "osmosis": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/0307_Osmosis.jpg",
      "alt": "삼투 관련 사진 1",
      "credit": "OpenStax · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:0307_Osmosis.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/0307_Osmosis.jpg",
        "alt": "삼투 관련 사진 1",
        "credit": "OpenStax · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:0307_Osmosis.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Nouvelles_recherches_sur_l_endosmose_et_125.png/960px-Nouvelles_recherches_sur_l_endosmose_et_125.png",
        "alt": "삼투 관련 사진 2",
        "credit": "Henri Dutrochet († 1847) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nouvelles_recherches_sur_l_endosmose_et_125.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Osmose_en.svg/960px-Osmose_en.svg.png",
        "alt": "삼투 관련 사진 3",
        "credit": "Hans Hillewaert · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Osmose_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Raisin_swells_due_to_osmosis.jpg/960px-Raisin_swells_due_to_osmosis.jpg",
        "alt": "삼투 관련 사진 4",
        "credit": "Symoum Syfullah Priyo · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Raisin_swells_due_to_osmosis.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Osmotic_pressure_on_blood_cells_diagram.svg/960px-Osmotic_pressure_on_blood_cells_diagram.svg.png",
        "alt": "삼투 관련 사진 5",
        "credit": "LadyofHats · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Osmotic_pressure_on_blood_cells_diagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Human_Erythrocytes_OsmoticPressure_PhaseContrast_Plain.svg/960px-Human_Erythrocytes_OsmoticPressure_PhaseContrast_Plain.svg.png",
        "alt": "삼투 관련 사진 6",
        "credit": "Zephyris · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Human_Erythrocytes_OsmoticPressure_PhaseContrast_Plain.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Turgor_pressure_on_plant_cells_diagram.svg/960px-Turgor_pressure_on_plant_cells_diagram.svg.png",
        "alt": "삼투 관련 사진 7",
        "credit": "LadyofHats · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Turgor_pressure_on_plant_cells_diagram.svg"
      }
    ]
  },
  "atom-structure": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Helium_atom_QM.svg/960px-Helium_atom_QM.svg.png",
      "alt": "원자 구조 관련 사진 1",
      "credit": "User:Yzmo · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Helium_atom_QM.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Helium_atom_QM.svg/960px-Helium_atom_QM.svg.png",
        "alt": "원자 구조 관련 사진 1",
        "credit": "User:Yzmo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Helium_atom_QM.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Geiger-Marsden_experiment_expectation_and_result.svg/960px-Geiger-Marsden_experiment_expectation_and_result.svg.png",
        "alt": "원자 구조 관련 사진 2",
        "credit": "Kurzon · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Geiger-Marsden_experiment_expectation_and_result.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/S-p-Orbitals.svg/960px-S-p-Orbitals.svg.png",
        "alt": "원자 구조 관련 사진 3",
        "credit": "This file was made by User:Sven Translation If this image co · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:S-p-Orbitals.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Binding_energy_curve_-_common_isotopes.svg/960px-Binding_energy_curve_-_common_isotopes.svg.png",
        "alt": "원자 구조 관련 사진 4",
        "credit": "Fastfission · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Binding_energy_curve_-_common_isotopes.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Wpdms_physics_proton_proton_chain_1.svg/960px-Wpdms_physics_proton_proton_chain_1.svg.png",
        "alt": "원자 구조 관련 사진 5",
        "credit": "see below · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wpdms_physics_proton_proton_chain_1.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Potential_energy_well.svg/960px-Potential_energy_well.svg.png",
        "alt": "원자 구조 관련 사진 6",
        "credit": "Benjamin D. Esham (bdesham) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Potential_energy_well.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Atomic-orbital-clouds_spdf_m0.png/960px-Atomic-orbital-clouds_spdf_m0.png",
        "alt": "원자 구조 관련 사진 7",
        "credit": "Geek3 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atomic-orbital-clouds_spdf_m0.png"
      }
    ]
  },
  "chemical-bond": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Dihydrogen-phase-3D-balls.png/960px-Dihydrogen-phase-3D-balls.png",
      "alt": "화학 결합 관련 사진 1",
      "credit": "File:Dihydrogen-HOMO-phase-3D-balls.png: Benjah-bmm27 File:D · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Dihydrogen-phase-3D-balls.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Dihydrogen-phase-3D-balls.png/960px-Dihydrogen-phase-3D-balls.png",
        "alt": "화학 결합 관련 사진 1",
        "credit": "File:Dihydrogen-HOMO-phase-3D-balls.png: Benjah-bmm27 File:D · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dihydrogen-phase-3D-balls.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Electron_dot.svg/960px-Electron_dot.svg.png",
        "alt": "화학 결합 관련 사진 2",
        "credit": "DynaBlast · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electron_dot.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/NaCl_octahedra.svg/960px-NaCl_octahedra.svg.png",
        "alt": "화학 결합 관련 사진 3",
        "credit": "Goran_tek-en · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NaCl_octahedra.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Covalent.svg/960px-Covalent.svg.png",
        "alt": "화학 결합 관련 사진 4",
        "credit": "DynaBlast · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Covalent.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Pi-Bond.svg/960px-Pi-Bond.svg.png",
        "alt": "화학 결합 관련 사진 5",
        "credit": "Original: JoJan Vector: Vladsinger · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pi-Bond.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/NH3-BF3-adduct-bond-lengthening-2D.png/960px-NH3-BF3-adduct-bond-lengthening-2D.png",
        "alt": "화학 결합 관련 사진 6",
        "credit": "Ben Mills · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NH3-BF3-adduct-bond-lengthening-2D.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Covalent_bond_hydrogen.svg/960px-Covalent_bond_hydrogen.svg.png",
        "alt": "화학 결합 관련 사진 7",
        "credit": "Jacek FH · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Covalent_bond_hydrogen.svg"
      }
    ]
  },
  "acid-base": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Acetic-acid-dissociation-3D-balls.png/960px-Acetic-acid-dissociation-3D-balls.png",
      "alt": "산과 염기 관련 사진 1",
      "credit": "Ben Mills · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Acetic-acid-dissociation-3D-balls.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Acetic-acid-dissociation-3D-balls.png/960px-Acetic-acid-dissociation-3D-balls.png",
        "alt": "산과 염기 관련 사진 1",
        "credit": "Ben Mills · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Acetic-acid-dissociation-3D-balls.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Calcium_dihydrogen_phosphate.png",
        "alt": "산과 염기 관련 사진 3",
        "credit": "Edgar181 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Calcium_dihydrogen_phosphate.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Bronsted_lowry_3d_diagram.png/960px-Bronsted_lowry_3d_diagram.png",
        "alt": "산과 염기 관련 사진 6",
        "credit": "Minestrone_Soup (talk) (Uploads) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bronsted_lowry_3d_diagram.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/PH_scale_3.jpg/960px-PH_scale_3.jpg",
        "alt": "산과 염기 관련 사진 7",
        "credit": "Alvy16 · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PH_scale_3.jpg"
      }
    ]
  },
  "oxidation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Redox_example.svg/960px-Redox_example.svg.png",
      "alt": "산화와 환원 관련 사진 1",
      "credit": "Cmglee · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Redox_example.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Redox_example.svg/960px-Redox_example.svg.png",
        "alt": "산화와 환원 관련 사진 1",
        "credit": "Cmglee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Redox_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/GHS-pictogram-rondflam.svg/960px-GHS-pictogram-rondflam.svg.png",
        "alt": "산화와 환원 관련 사진 2",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GHS-pictogram-rondflam.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Galvanic_cell_with_no_cation_flow.svg/960px-Galvanic_cell_with_no_cation_flow.svg.png",
        "alt": "산화와 환원 관련 사진 3",
        "credit": "Original: Ohiostandard Vector: AntiCompositeNumber · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Galvanic_cell_with_no_cation_flow.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Rust_screw.jpg/960px-Rust_screw.jpg",
        "alt": "산화와 환원 관련 사진 4",
        "credit": "User:Paulnasca · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rust_screw.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/PyOx.JPG/960px-PyOx.JPG",
        "alt": "산화와 환원 관련 사진 5",
        "credit": "Matt Affolter (QFL247) (talk) (Transferred by Citypeek/Origi · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PyOx.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Extremely_overripe_banana.jpg/960px-Extremely_overripe_banana.jpg",
        "alt": "산화와 환원 관련 사진 6",
        "credit": "Park taeho · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Extremely_overripe_banana.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Collapsed_Kinzua_Bridge.jpg/960px-Collapsed_Kinzua_Bridge.jpg",
        "alt": "산화와 환원 관련 사진 7",
        "credit": "Nicholas from Pennsylvania, USA · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Collapsed_Kinzua_Bridge.jpg"
      }
    ]
  },
  "water-molecule": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/H2O_2D_labelled.svg/960px-H2O_2D_labelled.svg.png",
      "alt": "물 분자 관련 사진 1",
      "credit": "Dan Craggs · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:H2O_2D_labelled.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/H2O_2D_labelled.svg/960px-H2O_2D_labelled.svg.png",
        "alt": "물 분자 관련 사진 1",
        "credit": "Dan Craggs · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:H2O_2D_labelled.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Water-3D-balls-A.png/960px-Water-3D-balls-A.png",
        "alt": "물 분자 관련 사진 2",
        "credit": "Ben Mills · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Water-3D-balls-A.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Water_molecule_3D.svg/960px-Water_molecule_3D.svg.png",
        "alt": "물 분자 관련 사진 3",
        "credit": "Dbc334 (first version); Jynto (second version) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Water_molecule_3D.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Water_drop_001.jpg/960px-Water_drop_001.jpg",
        "alt": "물 분자 관련 사진 4",
        "credit": "José Manuel Suárez from Spain · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Water_drop_001.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/NFPA_704.svg/960px-NFPA_704.svg.png",
        "alt": "물 분자 관련 사진 5",
        "credit": "User:Denelson83 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NFPA_704.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Pillow_basalt_crop_l.jpg/960px-Pillow_basalt_crop_l.jpg",
        "alt": "물 분자 관련 사진 6",
        "credit": "National Oceanic and Atmospheric Administration · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pillow_basalt_crop_l.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Water_molecule_%281%29.svg/960px-Water_molecule_%281%29.svg.png",
        "alt": "물 분자 관련 사진 7",
        "credit": "Booyabazooka at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Water_molecule_(1).svg"
      }
    ]
  },
  "dissolve": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/SaltInWaterSolutionLiquid.jpg",
      "alt": "용해 관련 사진 1",
      "credit": "Picture taken by me -- Chris 73 14:12, 11 Dec 2004 (UTC) · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:SaltInWaterSolutionLiquid.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/SaltInWaterSolutionLiquid.jpg",
        "alt": "용해 관련 사진 1",
        "credit": "Picture taken by me -- Chris 73 14:12, 11 Dec 2004 (UTC) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SaltInWaterSolutionLiquid.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/3D_model_hydrogen_bonds_in_water.svg/960px-3D_model_hydrogen_bonds_in_water.svg.png",
        "alt": "용해 관련 사진 2",
        "credit": "User Qwerter at Czech wikipedia: Qwerter. Transferred from c · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:3D_model_hydrogen_bonds_in_water.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Na%2BH2O.svg/960px-Na%2BH2O.svg.png",
        "alt": "용해 관련 사진 3",
        "credit": "Original: Dr. Steven P. Berg Vector: Duncan Keall, Glrx, JoK · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Na%2BH2O.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Nile_red_01.jpg/960px-Nile_red_01.jpg",
        "alt": "용해 관련 사진 4",
        "credit": "Kuebi = Armin Kübelbeck · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nile_red_01.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Effect_of_solvent_on_solubility.png/960px-Effect_of_solvent_on_solubility.png",
        "alt": "용해 관련 사진 5",
        "credit": "Chem540f09grp12 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Effect_of_solvent_on_solubility.png"
      }
    ]
  },
  "combustion": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg/960px-Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg",
      "alt": "연소 관련 사진 1",
      "credit": "Vyacheslav Argenberg · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Fire,_Fireplace,_Rostov-on-Don,_Russia.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg/960px-Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg",
        "alt": "연소 관련 사진 1",
        "credit": "Vyacheslav Argenberg · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fire,_Fireplace,_Rostov-on-Don,_Russia.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Regenerative_thermal_oxidizer.jpg/960px-Regenerative_thermal_oxidizer.jpg",
        "alt": "연소 관련 사진 2",
        "credit": "Combustion2016 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Regenerative_thermal_oxidizer.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Methane-combustion.svg/960px-Methane-combustion.svg.png",
        "alt": "연소 관련 사진 3",
        "credit": "Yulo1985 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Methane-combustion.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Microgravity_Burning.jpg/960px-Microgravity_Burning.jpg",
        "alt": "연소 관련 사진 4",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Microgravity_Burning.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Disfig1.svg/960px-Disfig1.svg.png",
        "alt": "연소 관련 사진 5",
        "credit": "User:Slashme · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Disfig1.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Zoom_lunette_ardente.jpg",
        "alt": "연소 관련 사진 6",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Zoom_lunette_ardente.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/DancingFlames.jpg/960px-DancingFlames.jpg",
        "alt": "연소 관련 사진 7",
        "credit": "Oscar · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DancingFlames.jpg"
      }
    ]
  },
  "catalyst": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Catalysts.JPG/960px-Catalysts.JPG",
      "alt": "촉매 관련 사진 1",
      "credit": "Shubhrapdil · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Catalysts.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Catalysts.JPG/960px-Catalysts.JPG",
        "alt": "촉매 관련 사진 1",
        "credit": "Shubhrapdil · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Catalysts.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Low_Temperature_Oxidation_Catalyst.jpeg/960px-Low_Temperature_Oxidation_Catalyst.jpeg",
        "alt": "촉매 관련 사진 2",
        "credit": "NASA Langley Research Center · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Low_Temperature_Oxidation_Catalyst.jpeg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/CatalysisScheme-en.svg/960px-CatalysisScheme-en.svg.png",
        "alt": "촉매 관련 사진 3",
        "credit": "Д.Ильин: vectorization · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CatalysisScheme-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Zeolite-ZSM-5-vdW.png/960px-Zeolite-ZSM-5-vdW.png",
        "alt": "촉매 관련 사진 4",
        "credit": "Thomas Splettstoesser (www.scistyle.com) · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Zeolite-ZSM-5-vdW.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Ceolite_nax.JPG",
        "alt": "촉매 관련 사진 5",
        "credit": "Seaterror · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ceolite_nax.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Verbrennung_eines_Zuckerw%C3%BCrfels.png/960px-Verbrennung_eines_Zuckerw%C3%BCrfels.png",
        "alt": "촉매 관련 사진 6",
        "credit": "Robin Müller · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Verbrennung_eines_Zuckerw%C3%BCrfels.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/CataylstExampleSulfuricAcidPlant.jpg",
        "alt": "촉매 관련 사진 7",
        "credit": "PennyBrowns23651 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CataylstExampleSulfuricAcidPlant.jpg"
      }
    ]
  },
  "electrolysis": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Electrolysis_of_Water.png",
      "alt": "전기분해 관련 사진 5",
      "credit": "JSquish · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Electrolysis_of_Water.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Chloralkali_membrane.svg/960px-Chloralkali_membrane.svg.png",
        "alt": "전기분해 관련 사진 2",
        "credit": "Jkwchui · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chloralkali_membrane.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Hall-heroult-kk-2008-12-31.png",
        "alt": "전기분해 관련 사진 3",
        "credit": "Kashkhan at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hall-heroult-kk-2008-12-31.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Aa-battery-electrolysis.jpg",
        "alt": "전기분해 관련 사진 4",
        "credit": "Chlordk · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aa-battery-electrolysis.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Electrolysis_of_Water.png",
        "alt": "전기분해 관련 사진 5",
        "credit": "JSquish · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electrolysis_of_Water.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/PourbaixWater.png",
        "alt": "전기분해 관련 사진 6",
        "credit": "tem5psu · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PourbaixWater.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Elektrolyse1.jpg",
        "alt": "전기분해 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Elektrolyse1.jpg"
      }
    ]
  },
  "polymer": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Polyacetylene-3D-balls.png/960px-Polyacetylene-3D-balls.png",
      "alt": "고분자(플라스틱) 관련 사진 1",
      "credit": "Ben Mills and Jynto · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Polyacetylene-3D-balls.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Polyacetylene-3D-balls.png/960px-Polyacetylene-3D-balls.png",
        "alt": "고분자(플라스틱) 관련 사진 1",
        "credit": "Ben Mills and Jynto · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Polyacetylene-3D-balls.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Single_Polymer_Chains_AFM.jpg",
        "alt": "고분자(플라스틱) 관련 사진 2",
        "credit": "Yurko · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Single_Polymer_Chains_AFM.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/XBio_illustration_%E2%80%93_Polymer.png/960px-XBio_illustration_%E2%80%93_Polymer.png",
        "alt": "고분자(플라스틱) 관련 사진 3",
        "credit": "explorebiology · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:XBio_illustration_%E2%80%93_Polymer.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Styrene-butadiene_chain2.png/960px-Styrene-butadiene_chain2.png",
        "alt": "고분자(플라스틱) 관련 사진 4",
        "credit": "Gmrozz · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Styrene-butadiene_chain2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Polymerization_classification_ENmod.png/960px-Polymerization_classification_ENmod.png",
        "alt": "고분자(플라스틱) 관련 사진 5",
        "credit": "SPT JanMerna · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Polymerization_classification_ENmod.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Polymerstruktur-teilkristallin.svg/960px-Polymerstruktur-teilkristallin.svg.png",
        "alt": "고분자(플라스틱) 관련 사진 6",
        "credit": "Roland.chem · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Polymerstruktur-teilkristallin.svg"
      }
    ]
  },
  "earthquake": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Rescue_workers_near_the_semi-collapsed_ten-story_Uranus_Building_on_Xuanyuan_Road_after_the_2024_Hualien_earthquake.jpg/960px-Rescue_workers_near_the_semi-collapsed_ten-story_Uranus_Building_on_Xuanyuan_Road_after_the_2024_Hualien_earthquake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "지진 대표 사진",
      "credit": "總統府 (Office of the President, Taiwan) / Basile Morin · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Rescue_workers_near_the_semi-collapsed_ten-story_Uranus_Building_on_Xuanyuan_Road_after_the_2024_Hualien_earthquake.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Rescue_workers_near_the_semi-collapsed_ten-story_Uranus_Building_on_Xuanyuan_Road_after_the_2024_Hualien_earthquake.jpg/960px-Rescue_workers_near_the_semi-collapsed_ten-story_Uranus_Building_on_Xuanyuan_Road_after_the_2024_Hualien_earthquake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "지진 대표 사진",
        "credit": "總統府 (Office of the President, Taiwan) / Basile Morin · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rescue_workers_near_the_semi-collapsed_ten-story_Uranus_Building_on_Xuanyuan_Road_after_the_2024_Hualien_earthquake.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Quake_epicenters_1963-98.png",
        "alt": "지진 관련 사진 1",
        "credit": "NASA, DTAM project team · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Quake_epicenters_1963-98.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Earthquake_-_The_Noun_Project.svg/960px-Earthquake_-_The_Noun_Project.svg.png",
        "alt": "지진 관련 사진 2",
        "credit": "OCHA Visual Information Unit · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earthquake_-_The_Noun_Project.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Map_of_earthquakes_1900-.svg/960px-Map_of_earthquakes_1900-.svg.png",
        "alt": "지진 관련 사진 3",
        "credit": "Phoenix7777 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Map_of_earthquakes_1900-.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/USGS_magnitude_8_earthquakes_since_1900.svg/960px-USGS_magnitude_8_earthquakes_since_1900.svg.png",
        "alt": "지진 관련 사진 4",
        "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:USGS_magnitude_8_earthquakes_since_1900.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Significant_earthquakes%2C_World%2C_2024_%28cropped%29.svg/960px-Significant_earthquakes%2C_World%2C_2024_%28cropped%29.svg.png",
        "alt": "지진 관련 사진 5",
        "credit": "National Geophysical Data Center / World Data Service (2025) · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Significant_earthquakes,_World,_2024_(cropped).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Fault_types.svg/960px-Fault_types.svg.png",
        "alt": "지진 관련 사진 6",
        "credit": "Karta24 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fault_types.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Kluft-photo-Carrizo-Plain-Nov-2007-Img_0327.jpg/960px-Kluft-photo-Carrizo-Plain-Nov-2007-Img_0327.jpg",
        "alt": "지진 관련 사진 7",
        "credit": "Ikluft · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kluft-photo-Carrizo-Plain-Nov-2007-Img_0327.jpg"
      }
    ]
  },
  "plate-tectonics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Tectonic_plates_%282022%29.svg/960px-Tectonic_plates_%282022%29.svg.png",
      "alt": "판구조운동 관련 사진 1",
      "credit": "M.Bitton · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Tectonic_plates_(2022).svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Tectonic_plates_%282022%29.svg/960px-Tectonic_plates_%282022%29.svg.png",
        "alt": "판구조운동 관련 사진 1",
        "credit": "M.Bitton · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tectonic_plates_(2022).svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "판구조운동 관련 사진 2",
        "credit": "CharlesC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_cutaway.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Continental-continental_constructive_plate_boundary.svg/960px-Continental-continental_constructive_plate_boundary.svg.png",
        "alt": "판구조운동 관련 사진 3",
        "credit": "domdomegg · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Continental-continental_constructive_plate_boundary.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Continental-continental_destructive_plate_boundary.svg/960px-Continental-continental_destructive_plate_boundary.svg.png",
        "alt": "판구조운동 관련 사진 4",
        "credit": "domdomegg · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Continental-continental_destructive_plate_boundary.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Continental-continental_conservative_plate_boundary_opposite_directions.svg/960px-Continental-continental_conservative_plate_boundary_opposite_directions.svg.png",
        "alt": "판구조운동 관련 사진 5",
        "credit": "domdomegg · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Continental-continental_conservative_plate_boundary_opposite_directions.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Global_plate_motion_2008-04-17.jpg",
        "alt": "판구조운동 관련 사진 6",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Global_plate_motion_2008-04-17.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Tectonic_plates_boundaries_physical_World_map_Wt_180degE_centered-en.svg/960px-Tectonic_plates_boundaries_physical_World_map_Wt_180degE_centered-en.svg.png",
        "alt": "판구조운동 관련 사진 7",
        "credit": "Eric Gaba (Sting - fr:Sting) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tectonic_plates_boundaries_physical_World_map_Wt_180degE_centered-en.svg"
      }
    ]
  },
  "volcano": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg/960px-Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg",
      "alt": "화산 관련 사진 1",
      "credit": "Cyrus Read Geophysicist USGS, Alaska Volcano Observatory cre · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg/960px-Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg",
        "alt": "화산 관련 사진 1",
        "credit": "Cyrus Read Geophysicist USGS, Alaska Volcano Observatory cre · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Spreading_ridges_volcanoes_map-en.svg/960px-Spreading_ridges_volcanoes_map-en.svg.png",
        "alt": "화산 관련 사진 2",
        "credit": "Eric Gaba (Sting - fr:Sting) · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spreading_ridges_volcanoes_map-en.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/Lakagigar_Iceland_2004-07-01.jpg",
        "alt": "화산 관련 사진 3",
        "credit": "Juhász Péter · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lakagigar_Iceland_2004-07-01.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Skjaldbreidur_Herbst_2004.jpg",
        "alt": "화산 관련 사진 4",
        "credit": "User:Reykholt · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Skjaldbreidur_Herbst_2004.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/East_Dome_Mount_St._Helens.jpg/960px-East_Dome_Mount_St._Helens.jpg",
        "alt": "화산 관련 사진 5",
        "credit": "USGS / Rick Hoblitt · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:East_Dome_Mount_St._Helens.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Izalco_Volcano.jpg/960px-Izalco_Volcano.jpg",
        "alt": "화산 관련 사진 6",
        "credit": "David Stanley · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Izalco_Volcano.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Volcano_scheme.svg/960px-Volcano_scheme.svg.png",
        "alt": "화산 관련 사진 7",
        "credit": "MesserWoland · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Volcano_scheme.svg"
      }
    ]
  },
  "tsunami": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2004-tsunami.jpg/960px-2004-tsunami.jpg",
      "alt": "쓰나미 관련 사진 1",
      "credit": "David Rydevik (email: david.rydevikgmail.com), Stockholm, Sw · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:2004-tsunami.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2004-tsunami.jpg/960px-2004-tsunami.jpg",
        "alt": "쓰나미 관련 사진 1",
        "credit": "David Rydevik (email: david.rydevikgmail.com), Stockholm, Sw · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2004-tsunami.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Earthquake_-_The_Noun_Project.svg/960px-Earthquake_-_The_Noun_Project.svg.png",
        "alt": "쓰나미 관련 사진 2",
        "credit": "OCHA Visual Information Unit · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earthquake_-_The_Noun_Project.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Tsunami_2004_aftermath._Aceh%2C_Indonesia%2C_2005._Photo-_AusAID_%2810730863873%29.jpg/960px-Tsunami_2004_aftermath._Aceh%2C_Indonesia%2C_2005._Photo-_AusAID_%2810730863873%29.jpg",
        "alt": "쓰나미 관련 사진 3",
        "credit": "AusAID · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tsunami_2004_aftermath._Aceh,_Indonesia,_2005._Photo-_AusAID_(10730863873).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/1755_Lisbon_earthquake.jpg/960px-1755_Lisbon_earthquake.jpg",
        "alt": "쓰나미 관련 사진 4",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1755_Lisbon_earthquake.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Tsunami2.JPG",
        "alt": "쓰나미 관련 사진 5",
        "credit": "-Ilhador- · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tsunami2.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/Calculated_Travel_Time_Map_for_1964_Alaska_Tsunami.jpg",
        "alt": "쓰나미 관련 사진 6",
        "credit": "NGDC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Calculated_Travel_Time_Map_for_1964_Alaska_Tsunami.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Bamfield_Tsunami_Hazard_Zone_sign.jpg/960px-Bamfield_Tsunami_Hazard_Zone_sign.jpg",
        "alt": "쓰나미 관련 사진 7",
        "credit": "Mimigu at English Wikipedia · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bamfield_Tsunami_Hazard_Zone_sign.jpg"
      }
    ]
  },
  "water-cycle": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/USGS_WaterCycle_English_ONLINE_20221013.png/960px-USGS_WaterCycle_English_ONLINE_20221013.png",
      "alt": "물의 순환 관련 사진 1",
      "credit": "Hayley Corson-Dosch, Cee Nell, Rachel Volentine, Althea Arch · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:USGS_WaterCycle_English_ONLINE_20221013.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/USGS_WaterCycle_English_ONLINE_20221013.png/960px-USGS_WaterCycle_English_ONLINE_20221013.png",
        "alt": "물의 순환 관련 사진 1",
        "credit": "Hayley Corson-Dosch, Cee Nell, Rachel Volentine, Althea Arch · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:USGS_WaterCycle_English_ONLINE_20221013.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Rock_cycle_nps_2.png",
        "alt": "물의 순환 관련 사진 2",
        "credit": "NPS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rock_cycle_nps_2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/HydrologicalCycle1.png/960px-HydrologicalCycle1.png",
        "alt": "물의 순환 관련 사진 3",
        "credit": "Anishct · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HydrologicalCycle1.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/HumanIntegratedWaterCycle_%282%29.jpg/960px-HumanIntegratedWaterCycle_%282%29.jpg",
        "alt": "물의 순환 관련 사진 4",
        "credit": "LangeLeslie and Anna Wright · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HumanIntegratedWaterCycle_(2).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/46/Natural_%26_impervious_cover_diagrams_EPA.jpg",
        "alt": "물의 순환 관련 사진 5",
        "credit": "U.S. Environmental Protection Agency, Washington, D.C. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Natural_%26_impervious_cover_diagrams_EPA.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/20211109_Frequency_of_extreme_weather_for_different_degrees_of_global_warming_-_bar_chart_IPCC_AR6_WG1_SPM.svg/960px-20211109_Frequency_of_extreme_weather_for_different_degrees_of_global_warming_-_bar_chart_IPCC_AR6_WG1_SPM.svg.png",
        "alt": "물의 순환 관련 사진 6",
        "credit": "RCraig09 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:20211109_Frequency_of_extreme_weather_for_different_degrees_of_global_warming_-_bar_chart_IPCC_AR6_WG1_SPM.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Soil_moisture_and_climate_change.svg/960px-Soil_moisture_and_climate_change.svg.png",
        "alt": "물의 순환 관련 사진 7",
        "credit": "Efbrazil · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soil_moisture_and_climate_change.svg"
      }
    ]
  },
  "seasons": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/ChangingSeasons_NH_01.png/960px-ChangingSeasons_NH_01.png",
      "alt": "계절의 변화 관련 사진 1",
      "credit": "NOAA Office of Education · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:ChangingSeasons_NH_01.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/ChangingSeasons_NH_01.png/960px-ChangingSeasons_NH_01.png",
        "alt": "계절의 변화 관련 사진 1",
        "credit": "NOAA Office of Education · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ChangingSeasons_NH_01.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/MatheranPanoramaPointDrySeasonCrop.jpg/960px-MatheranPanoramaPointDrySeasonCrop.jpg",
        "alt": "계절의 변화 관련 사진 2",
        "credit": "Arne Hückelheim · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MatheranPanoramaPointDrySeasonCrop.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/MatheranPanoramaPointMonsoonCrop.jpg/960px-MatheranPanoramaPointMonsoonCrop.jpg",
        "alt": "계절의 변화 관련 사진 3",
        "credit": "Arne Hückelheim · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MatheranPanoramaPointMonsoonCrop.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/North_season.jpg/960px-North_season.jpg",
        "alt": "계절의 변화 관련 사진 4",
        "credit": "Tauʻolunga · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:North_season.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Earth-lighting-summer-solstice_EN_-_corrected.png/960px-Earth-lighting-summer-solstice_EN_-_corrected.png",
        "alt": "계절의 변화 관련 사진 5",
        "credit": "Przemyslaw \"Blueshade\" Idzkiewicz · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth-lighting-summer-solstice_EN_-_corrected.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Earth-lighting-winter-solstice_EN.png/960px-Earth-lighting-winter-solstice_EN.png",
        "alt": "계절의 변화 관련 사진 6",
        "credit": "Image by Przemyslaw \"Blueshade\" Idzkiewicz · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth-lighting-winter-solstice_EN.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Earth_seasons_2021-2022.jpg/960px-Earth_seasons_2021-2022.jpg",
        "alt": "계절의 변화 관련 사진 7",
        "credit": "AHI image captured by the Japan Meteorological Agency’s Hima · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_seasons_2021-2022.jpg"
      }
    ]
  },
  "greenhouse-effect": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Climate_Change_Schematic.svg/960px-Climate_Change_Schematic.svg.png",
      "alt": "온실효과 관련 사진 1",
      "credit": "Efbrazil · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Climate_Change_Schematic.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Climate_Change_Schematic.svg/960px-Climate_Change_Schematic.svg.png",
        "alt": "온실효과 관련 사진 1",
        "credit": "Efbrazil · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Climate_Change_Schematic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Greenhouse_effect_with_energy_flows_shown_by_altitude.svg/960px-Greenhouse_effect_with_energy_flows_shown_by_altitude.svg.png",
        "alt": "온실효과 관련 사진 2",
        "credit": "Efbrazil · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Greenhouse_effect_with_energy_flows_shown_by_altitude.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/191203_Furnaces_of_the_world_-_Popular_Mechanics_-_Global_warming.jpg/960px-191203_Furnaces_of_the_world_-_Popular_Mechanics_-_Global_warming.jpg",
        "alt": "온실효과 관련 사진 4",
        "credit": "Writers for Popular Mechanics magazine, March 1912. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:191203_Furnaces_of_the_world_-_Popular_Mechanics_-_Global_warming.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Mauna_Loa_CO2_monthly_mean_concentration.svg/960px-Mauna_Loa_CO2_monthly_mean_concentration.svg.png",
        "alt": "온실효과 관련 사진 5",
        "credit": "Oeneis · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mauna_Loa_CO2_monthly_mean_concentration.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Earth%27s_heating_rate_since_2005.jpg/960px-Earth%27s_heating_rate_since_2005.jpg",
        "alt": "온실효과 관련 사진 6",
        "credit": "Loeb, Norman G.; Johnson, Gregory C.; Thorsen, Tyler J.; Lym · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth%27s_heating_rate_since_2005.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/1960-_Damages_caused_by_countries%27_emissions_of_greenhouse_gases.svg/960px-1960-_Damages_caused_by_countries%27_emissions_of_greenhouse_gases.svg.png",
        "alt": "온실효과 관련 사진 7",
        "credit": "RCraig09 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1960-_Damages_caused_by_countries%27_emissions_of_greenhouse_gases.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Soda_bubbles_macro.jpg",
        "alt": "온실효과 관련 사진 7",
        "credit": "en:User:Spiff · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soda_bubbles_macro.jpg"
      }
    ]
  },
  "moon-tide": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Tide_overview.svg/960px-Tide_overview.svg.png",
      "alt": "조석(밀물·썰물) 관련 사진 1",
      "credit": "The SVG code is valid. This vector image was created with In · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Tide_overview.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Tide_overview.svg/960px-Tide_overview.svg.png",
        "alt": "조석(밀물·썰물) 관련 사진 1",
        "credit": "The SVG code is valid. This vector image was created with In · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tide_overview.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Tide_type.svg/960px-Tide_type.svg.png",
        "alt": "조석(밀물·썰물) 관련 사진 2",
        "credit": "Snubcube · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tide_type.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/Diurnal_tide_types_map.jpg",
        "alt": "조석(밀물·썰물) 관련 사진 3",
        "credit": "KVDP · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diurnal_tide_types_map.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Tide_schematic.svg/960px-Tide_schematic.svg.png",
        "alt": "조석(밀물·썰물) 관련 사진 4",
        "credit": "User:KVDP, SVG conversion by Surachit · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tide_schematic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/High_tide_sun_moon_same_side_beginning.png/960px-High_tide_sun_moon_same_side_beginning.png",
        "alt": "조석(밀물·썰물) 관련 사진 5",
        "credit": "Lookang many thanks to author of original simulation = Todd  · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:High_tide_sun_moon_same_side_beginning.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Low_tide_sun_moon_90_degrees.png/960px-Low_tide_sun_moon_90_degrees.png",
        "alt": "조석(밀물·썰물) 관련 사진 6",
        "credit": "Lookang many thanks to author of original simulation = Todd  · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Low_tide_sun_moon_90_degrees.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/High_tide_sun_moon_opposite_side.png/960px-High_tide_sun_moon_opposite_side.png",
        "alt": "조석(밀물·썰물) 관련 사진 7",
        "credit": "Lookang many thanks to author of original simulation = Todd  · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:High_tide_sun_moon_opposite_side.png"
      }
    ]
  },
  "rock-cycle": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Rock_cycle_diagram.png",
      "alt": "암석의 순환 관련 사진 1",
      "credit": "Emily Haddad · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Rock_cycle_diagram.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Rock_cycle_diagram.png",
        "alt": "암석의 순환 관련 사진 1",
        "credit": "Emily Haddad · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rock_cycle_diagram.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Rock_Cycle_Stages.png",
        "alt": "암석의 순환 관련 사진 2",
        "credit": "Eudaemon-editor · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rock_Cycle_Stages.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Rock_cycle_nps.PNG",
        "alt": "암석의 순환 관련 사진 3",
        "credit": "NPS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rock_cycle_nps.PNG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Rough_diamond.jpg",
        "alt": "암석의 순환 관련 사진 4",
        "credit": "Unknown authorUnknown author / U.S. Geological Survey · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rough_diamond.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Igneous_structures.jpg/960px-Igneous_structures.jpg",
        "alt": "암석의 순환 관련 사진 5",
        "credit": "user:Woudloper Please report to me when errors or inconsiste · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Igneous_structures.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/World_geologic_provinces.jpg/960px-World_geologic_provinces.jpg",
        "alt": "암석의 순환 관련 사진 6",
        "credit": "USGS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_geologic_provinces.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Mayon_0021.jpg/960px-Mayon_0021.jpg",
        "alt": "암석의 순환 관련 사진 7",
        "credit": "Top1963 / Tryfon Topalidis · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mayon_0021.jpg"
      }
    ]
  },
  "atmosphere": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Top_of_Atmosphere.jpg/960px-Top_of_Atmosphere.jpg",
      "alt": "대기 구조 관련 사진 1",
      "credit": "NASA Earth Observatory · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Top_of_Atmosphere.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Top_of_Atmosphere.jpg/960px-Top_of_Atmosphere.jpg",
        "alt": "대기 구조 관련 사진 1",
        "credit": "NASA Earth Observatory · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Top_of_Atmosphere.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Msis_atmospheric_composition_by_height.svg/960px-Msis_atmospheric_composition_by_height.svg.png",
        "alt": "대기 구조 관련 사진 2",
        "credit": "Amaurea · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Msis_atmospheric_composition_by_height.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Earth%27s_atmosphere.svg/960px-Earth%27s_atmosphere.svg.png",
        "alt": "대기 구조 관련 사진 3",
        "credit": "Kelvinsong · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth%27s_atmosphere.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/ISS-46_Soyuz_TMA-17M_reentry.jpg/960px-ISS-46_Soyuz_TMA-17M_reentry.jpg",
        "alt": "대기 구조 관련 사진 4",
        "credit": "NASA/Scott Kelly · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ISS-46_Soyuz_TMA-17M_reentry.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/ISS-47_Islands_In_The_Sky%2C_Indonesia.jpg/960px-ISS-47_Islands_In_The_Sky%2C_Indonesia.jpg",
        "alt": "대기 구조 관련 사진 6",
        "credit": "NASA/Jeff Williams · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ISS-47_Islands_In_The_Sky,_Indonesia.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Comparison_US_standard_atmosphere_1962.svg/960px-Comparison_US_standard_atmosphere_1962.svg.png",
        "alt": "대기 구조 관련 사진 7",
        "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Comparison_US_standard_atmosphere_1962.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/de/Atmosphere_model.png",
        "alt": "대기 구조 관련 사진 7",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atmosphere_model.png"
      }
    ]
  },
  "weather-front": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Unusually_well_defined_warm_front.jpg/960px-Unusually_well_defined_warm_front.jpg",
      "alt": "전선과 날씨 관련 사진 1",
      "credit": "The Great Cloudwatcher · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Unusually_well_defined_warm_front.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Unusually_well_defined_warm_front.jpg/960px-Unusually_well_defined_warm_front.jpg",
        "alt": "전선과 날씨 관련 사진 1",
        "credit": "The Great Cloudwatcher · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Unusually_well_defined_warm_front.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg/960px-ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg",
        "alt": "전선과 날씨 관련 사진 2",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_(2).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Airmassesorigin.png",
        "alt": "전선과 날씨 관련 사진 3",
        "credit": "The original uploader was Gopher backer at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Airmassesorigin.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/NWS_weather_fronts.svg/960px-NWS_weather_fronts.svg.png",
        "alt": "전선과 날씨 관련 사진 4",
        "credit": "cs:User:-xfi- · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NWS_weather_fronts.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Occluded_cyclone.svg/960px-Occluded_cyclone.svg.png",
        "alt": "전선과 날씨 관련 사진 5",
        "credit": "Ravedave · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Occluded_cyclone.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/DangerousShelfCloud.jpg",
        "alt": "전선과 날씨 관련 사진 6",
        "credit": "NOAA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DangerousShelfCloud.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Konvektionsregen.jpg",
        "alt": "전선과 날씨 관련 사진 7",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Konvektionsregen.jpg"
      }
    ]
  },
  "earth-magnetic-field": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
      "alt": "지구 자기장 관련 사진 1",
      "credit": "CharlesC · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Earth_cutaway.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "지구 자기장 관련 사진 1",
        "credit": "CharlesC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_cutaway.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/World_Magnetic_Field_Model_Total_Intensity.jpg/960px-World_Magnetic_Field_Model_Total_Intensity.jpg",
        "alt": "지구 자기장 관련 사진 2",
        "credit": "https://www.ncei.noaa.gov/ · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_Magnetic_Field_Model_Total_Intensity.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/World_Magnetic_Field_Model_Inclination.jpg/960px-World_Magnetic_Field_Model_Inclination.jpg",
        "alt": "지구 자기장 관련 사진 3",
        "credit": "https://www.ncei.noaa.gov/ · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_Magnetic_Field_Model_Inclination.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/World_Magnetic_Field_Model_2025.jpg/960px-World_Magnetic_Field_Model_2025.jpg",
        "alt": "지구 자기장 관련 사진 4",
        "credit": "https://www.ncei.noaa.gov/ · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_Magnetic_Field_Model_2025.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Geographical_and_Magnetic_Poles.png/960px-Geographical_and_Magnetic_Poles.png",
        "alt": "지구 자기장 관련 사진 5",
        "credit": "DMY · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Geographical_and_Magnetic_Poles.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Magnetic_North_Pole_Positions_2025.svg/960px-Magnetic_North_Pole_Positions_2025.svg.png",
        "alt": "지구 자기장 관련 사진 6",
        "credit": "Ecrusized · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetic_North_Pole_Positions_2025.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Magnetosphere_Levels.svg/960px-Magnetosphere_Levels.svg.png",
        "alt": "지구 자기장 관련 사진 7",
        "credit": "Magnetosphere_Levels.jpg: Dennis Gallagher derivative work:  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetosphere_Levels.svg"
      }
    ]
  },
  "state-change": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Phase_change_-_en.svg/960px-Phase_change_-_en.svg.png",
      "alt": "상태 변화 관련 사진 1",
      "credit": "F l a n k e r, penubag · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Phase_change_-_en.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Phase_change_-_en.svg/960px-Phase_change_-_en.svg.png",
        "alt": "상태 변화 관련 사진 1",
        "credit": "F l a n k e r, penubag · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Phase_change_-_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Phase_diagram_of_water_simplified.svg/960px-Phase_diagram_of_water_simplified.svg.png",
        "alt": "상태 변화 관련 사진 2",
        "credit": "Original work: Cmglee. Simplified version and Catalan transl · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Phase_diagram_of_water_simplified.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Pure_iron_phase_diagram_%28EN%29.svg/960px-Pure_iron_phase_diagram_%28EN%29.svg.png",
        "alt": "상태 변화 관련 사진 3",
        "credit": "Diagramma_di_fase_del_ferro_puro.svg: Daniele Pugliesi deriv · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pure_iron_phase_diagram_(EN).svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c6/MnSi_magnetic_phase_diagram.png",
        "alt": "상태 변화 관련 사진 4",
        "credit": "Fumitaka Kagawa et al. · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MnSi_magnetic_phase_diagram.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Binary_phase_diagram_of_NiTI_%28phase_and_temperature%29.JPG",
        "alt": "상태 변화 관련 사진 5",
        "credit": "Doomgiver · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Binary_phase_diagram_of_NiTI_(phase_and_temperature).JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Argon_ice_1.jpg/960px-Argon_ice_1.jpg",
        "alt": "상태 변화 관련 사진 6",
        "credit": "No machine-readable author provided. Deglr6328~commonswiki a · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Argon_ice_1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/QuantumPhaseTransition.svg/960px-QuantumPhaseTransition.svg.png",
        "alt": "상태 변화 관련 사진 7",
        "credit": "Vectorized version by AG Caesar, original by DG85 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:QuantumPhaseTransition.svg"
      }
    ]
  },
  "friction": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Friction_between_surfaces.jpg/960px-Friction_between_surfaces.jpg",
      "alt": "마찰 관련 사진 1",
      "credit": "CaoHao · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Friction_between_surfaces.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Friction_between_surfaces.jpg/960px-Friction_between_surfaces.jpg",
        "alt": "마찰 관련 사진 1",
        "credit": "CaoHao · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Friction_between_surfaces.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Static_kinetic_friction_vs_time.png",
        "alt": "마찰 관련 사진 2",
        "credit": "Loodog · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Static_kinetic_friction_vs_time.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Asperities.svg/960px-Asperities.svg.png",
        "alt": "마찰 관련 사진 3",
        "credit": "TotoBaggins, Mckdandy · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Asperities.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Tribometre_Vinci_1.jpg",
        "alt": "마찰 관련 사진 4",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tribometre_Vinci_1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Static_Friction_%26_Kinetic_Friction.jpeg/960px-Static_Friction_%26_Kinetic_Friction.jpeg",
        "alt": "마찰 관련 사진 5",
        "credit": "Hanjin Deviasse · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Static_Friction_%26_Kinetic_Friction.jpeg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Bathpool_-_GWR_150266_Bristol_train_in_the_snow.JPG/960px-Bathpool_-_GWR_150266_Bristol_train_in_the_snow.JPG",
        "alt": "마찰 관련 사진 6",
        "credit": "Geof Sheppard · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bathpool_-_GWR_150266_Bristol_train_in_the_snow.JPG"
      }
    ]
  },
  "inertia": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Inertial-vs-gravitational-mass-experiment.svg/960px-Inertial-vs-gravitational-mass-experiment.svg.png",
      "alt": "관성 관련 사진 3",
      "credit": "MikeRun · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Inertial-vs-gravitational-mass-experiment.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Inertial-vs-gravitational-mass-experiment.svg/960px-Inertial-vs-gravitational-mass-experiment.svg.png",
        "alt": "관성 관련 사진 3",
        "credit": "MikeRun · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Inertial-vs-gravitational-mass-experiment.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Newton_cradle_wave_propagation_3_balls.svg/960px-Newton_cradle_wave_propagation_3_balls.svg.png",
        "alt": "관성 관련 사진 4",
        "credit": "Cmglee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Newton_cradle_wave_propagation_3_balls.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/American_Science_and_Surplus_-_Newton%27s_Cradle.jpg/960px-American_Science_and_Surplus_-_Newton%27s_Cradle.jpg",
        "alt": "관성 관련 사진 5",
        "credit": "Y0ssarian22 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:American_Science_and_Surplus_-_Newton%27s_Cradle.jpg"
      }
    ]
  },
  "density": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Density_column.JPG/960px-Density_column.JPG",
      "alt": "밀도 관련 사진 1",
      "credit": "PRHaney · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Density_column.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Density_column.JPG/960px-Density_column.JPG",
        "alt": "밀도 관련 사진 1",
        "credit": "PRHaney · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Density_column.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Ingots_of_Ge%2C_Fe%2C_Al%2C_Re%2C_Os%2C_one_troy_ounce_each_%282%29.jpg/960px-Ingots_of_Ge%2C_Fe%2C_Al%2C_Re%2C_Os%2C_one_troy_ounce_each_%282%29.jpg",
        "alt": "밀도 관련 사진 2",
        "credit": "Karl432 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ingots_of_Ge,_Fe,_Al,_Re,_Os,_one_troy_ounce_each_(2).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Air_density_vs_temperature.svg/960px-Air_density_vs_temperature.svg.png",
        "alt": "밀도 관련 사진 3",
        "credit": "T.seppelt · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Air_density_vs_temperature.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Molar_volumes_of_liquid-solid_phase_of_elements.svg/960px-Molar_volumes_of_liquid-solid_phase_of_elements.svg.png",
        "alt": "밀도 관련 사진 4",
        "credit": "Goran tek-en, following request by DePiep · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Molar_volumes_of_liquid-solid_phase_of_elements.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Saccharometer%2C_Merseyside_Maritime_Museum.jpg/960px-Saccharometer%2C_Merseyside_Maritime_Museum.jpg",
        "alt": "밀도 관련 사진 6",
        "credit": "Photograph by Mike Peel (www.mikepeel.net). · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Saccharometer,_Merseyside_Maritime_Museum.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Hydrometer_in_a_still_%28cropped%29.jpg/960px-Hydrometer_in_a_still_%28cropped%29.jpg",
        "alt": "밀도 관련 사진 7",
        "credit": "Michel · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hydrometer_in_a_still_(cropped).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Coolant_indicator.jpg",
        "alt": "밀도 관련 사진 7",
        "credit": "Butch · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Coolant_indicator.jpg"
      }
    ]
  },
  "pressure": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Barometer_mercury_column_hg.jpg/960px-Barometer_mercury_column_hg.jpg",
      "alt": "압력 관련 사진 3",
      "credit": "Hannes Grobe 19:02, 3 September 2006 (UTC) · CC BY-SA 2.5 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Barometer_mercury_column_hg.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Pressure_force_area.svg/960px-Pressure_force_area.svg.png",
        "alt": "압력 관련 사진 2",
        "credit": "Klaus-Dieter Keller · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pressure_force_area.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Barometer_mercury_column_hg.jpg/960px-Barometer_mercury_column_hg.jpg",
        "alt": "압력 관련 사진 3",
        "credit": "Hannes Grobe 19:02, 3 September 2006 (UTC) · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Barometer_mercury_column_hg.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Aluminium_cylinder.jpg/960px-Aluminium_cylinder.jpg",
        "alt": "압력 관련 사진 4",
        "credit": "This illustration was made by Citron You must credit this :  · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aluminium_cylinder.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Defekter_unterflurhydrant_goettingen.jpg/960px-Defekter_unterflurhydrant_goettingen.jpg",
        "alt": "압력 관련 사진 5",
        "credit": "SeSchu · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Defekter_unterflurhydrant_goettingen.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/13-07-23-kienbaum-unterdruckkammer-33.jpg/960px-13-07-23-kienbaum-unterdruckkammer-33.jpg",
        "alt": "압력 관련 사진 6",
        "credit": "Ralf Roletschek · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:13-07-23-kienbaum-unterdruckkammer-33.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Psidial.jpg/960px-Psidial.jpg",
        "alt": "압력 관련 사진 7",
        "credit": "leapingllamas · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Psidial.jpg"
      }
    ]
  },
  "eye-vision": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Human_eye_with_blood_vessels.jpg/960px-Human_eye_with_blood_vessels.jpg",
      "alt": "눈의 시각 관련 사진 1",
      "credit": "ROTFLOLEB · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Human_eye_with_blood_vessels.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Human_eye_with_blood_vessels.jpg/960px-Human_eye_with_blood_vessels.jpg",
        "alt": "눈의 시각 관련 사진 1",
        "credit": "ROTFLOLEB · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Human_eye_with_blood_vessels.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Eye-diagram_no_circles_border.svg/960px-Eye-diagram_no_circles_border.svg.png",
        "alt": "눈의 시각 관련 사진 2",
        "credit": "Chabacano · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Eye-diagram_no_circles_border.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Arizona_eye_model.png",
        "alt": "눈의 시각 관련 사진 3",
        "credit": "Jim Shwiegerling · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Arizona_eye_model.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/3D_Medical_Animation_Eye_Structure.jpg/960px-3D_Medical_Animation_Eye_Structure.jpg",
        "alt": "눈의 시각 관련 사진 4",
        "credit": "https://www.scientificanimations.com · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:3D_Medical_Animation_Eye_Structure.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Schematic_diagram_of_the_human_eye_en.svg/960px-Schematic_diagram_of_the_human_eye_en.svg.png",
        "alt": "눈의 시각 관련 사진 5",
        "credit": "Rhcastilhos. And Jmarchn. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schematic_diagram_of_the_human_eye_en.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Gray892.png",
        "alt": "눈의 시각 관련 사진 6",
        "credit": "Henry Vandyke Carter · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gray892.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Eye_orbit_anterior.jpg/960px-Eye_orbit_anterior.jpg",
        "alt": "눈의 시각 관련 사진 7",
        "credit": "Patrick J. Lynch, medical illustrator · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Eye_orbit_anterior.jpg"
      }
    ]
  },
  "mitosis": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Animal_cell_cycle-en.svg/960px-Animal_cell_cycle-en.svg.png",
      "alt": "체세포 분열 관련 사진 1",
      "credit": "Kelvinsong · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Animal_cell_cycle-en.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Animal_cell_cycle-en.svg/960px-Animal_cell_cycle-en.svg.png",
        "alt": "체세포 분열 관련 사진 1",
        "credit": "Kelvinsong · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Animal_cell_cycle-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Mitosis_Stages.svg/960px-Mitosis_Stages.svg.png",
        "alt": "체세포 분열 관련 사진 2",
        "credit": "Ali Zifan · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mitosis_Stages.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Stages_of_early_mitosis_in_a_vertebrate_cell_with_micrographs_of_chromatids.svg/960px-Stages_of_early_mitosis_in_a_vertebrate_cell_with_micrographs_of_chromatids.svg.png",
        "alt": "체세포 분열 관련 사진 3",
        "credit": "David O Morgan · Attribution · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stages_of_early_mitosis_in_a_vertebrate_cell_with_micrographs_of_chromatids.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/CONDENSING_CHROMOSOMES_2.jpg/960px-CONDENSING_CHROMOSOMES_2.jpg",
        "alt": "체세포 분열 관련 사진 4",
        "credit": "Simon Caulton · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CONDENSING_CHROMOSOMES_2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Prophase_diagram.svg/960px-Prophase_diagram.svg.png",
        "alt": "체세포 분열 관련 사진 5",
        "credit": "Mollybates · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Prophase_diagram.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Mitosis-fluorescent.jpg",
        "alt": "체세포 분열 관련 사진 6",
        "credit": "US government · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mitosis-fluorescent.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Metaphase_during_Mitosis.svg/960px-Metaphase_during_Mitosis.svg.png",
        "alt": "체세포 분열 관련 사진 7",
        "credit": "Mollybates · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Metaphase_during_Mitosis.svg"
      }
    ]
  },
  "transpiration": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Transpiration_Overview.svg/960px-Transpiration_Overview.svg.png",
      "alt": "증산 관련 사진 1",
      "credit": "Laurel Jules · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Transpiration_Overview.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Transpiration_Overview.svg/960px-Transpiration_Overview.svg.png",
        "alt": "증산 관련 사진 1",
        "credit": "Laurel Jules · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transpiration_Overview.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Transpiration_of_Water_in_Xylem.svg/960px-Transpiration_of_Water_in_Xylem.svg.png",
        "alt": "증산 관련 사진 2",
        "credit": "FeltyRacketeer6 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transpiration_of_Water_in_Xylem.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Tomato_leaf_stomate_1-color.jpg/960px-Tomato_leaf_stomate_1-color.jpg",
        "alt": "증산 관련 사진 3",
        "credit": "Photohound · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tomato_leaf_stomate_1-color.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Afternoon_Clouds_over_the_Amazon_Rainforest.jpg/960px-Afternoon_Clouds_over_the_Amazon_Rainforest.jpg",
        "alt": "증산 관련 사진 4",
        "credit": "NASA image courtesy Jeff Schmaltz, MODIS Rapid Response at N · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Afternoon_Clouds_over_the_Amazon_Rainforest.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Transpiration_Temperature_Graph.svg/960px-Transpiration_Temperature_Graph.svg.png",
        "alt": "증산 관련 사진 5",
        "credit": "DGmann · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transpiration_Temperature_Graph.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Transpiration_WindVelocity_Graph.svg/960px-Transpiration_WindVelocity_Graph.svg.png",
        "alt": "증산 관련 사진 6",
        "credit": "DGmann · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transpiration_WindVelocity_Graph.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Transpiration_Humidity_Graph.svg/960px-Transpiration_Humidity_Graph.svg.png",
        "alt": "증산 관련 사진 7",
        "credit": "DGmann · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transpiration_Humidity_Graph.svg"
      }
    ]
  },
  "fermentation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Fermentation_%28Uchtelfangen%29_2023-11-29_%2801%29.jpg/960px-Fermentation_%28Uchtelfangen%29_2023-11-29_%2801%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "발효 대표 사진",
      "credit": "Simon Mannweiler · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Fermentation_(Uchtelfangen)_2023-11-29_(01).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Fermentation_%28Uchtelfangen%29_2023-11-29_%2801%29.jpg/960px-Fermentation_%28Uchtelfangen%29_2023-11-29_%2801%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "발효 대표 사진",
        "credit": "Simon Mannweiler · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fermentation_(Uchtelfangen)_2023-11-29_(01).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Phylogenetic_tree_of_bacteria_and_archaea%2C_highlighting_those_that_carry_out_fermentation.png/960px-Phylogenetic_tree_of_bacteria_and_archaea%2C_highlighting_those_that_carry_out_fermentation.png",
        "alt": "발효 관련 사진 1",
        "credit": "Tjhackmann · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Phylogenetic_tree_of_bacteria_and_archaea,_highlighting_those_that_carry_out_fermentation.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/The_most_common_substrates_and_products_of_fermentation.png/960px-The_most_common_substrates_and_products_of_fermentation.png",
        "alt": "발효 관련 사진 2",
        "credit": "Tjhackmann · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_most_common_substrates_and_products_of_fermentation.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Overview_of_the_biochemical_pathways_for_fermentation_of_glucose.png/960px-Overview_of_the_biochemical_pathways_for_fermentation_of_glucose.png",
        "alt": "발효 관련 사진 3",
        "credit": "Tjhackmann · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Overview_of_the_biochemical_pathways_for_fermentation_of_glucose.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/The_biochemical_pathways_of_fermentation_of_glucose.png/960px-The_biochemical_pathways_of_fermentation_of_glucose.png",
        "alt": "발효 관련 사진 4",
        "credit": "Tjhackmann · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_biochemical_pathways_of_fermentation_of_glucose.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Impossible_Burger_-_Gott%27s_Roadside-_2018_-_Stierch.jpg/960px-Impossible_Burger_-_Gott%27s_Roadside-_2018_-_Stierch.jpg",
        "alt": "발효 관련 사진 5",
        "credit": "Missvain · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Impossible_Burger_-_Gott%27s_Roadside-_2018_-_Stierch.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/XBio_illustration_%E2%80%93_Fermentation.png/960px-XBio_illustration_%E2%80%93_Fermentation.png",
        "alt": "발효 관련 사진 6",
        "credit": "explorebiology · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:XBio_illustration_%E2%80%93_Fermentation.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/C_albicans_en.jpg",
        "alt": "발효 관련 사진 7",
        "credit": "Y tambe · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:C_albicans_en.jpg"
      }
    ]
  },
  "vaccine": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Smallpox_vaccine.jpg/960px-Smallpox_vaccine.jpg",
      "alt": "백신 관련 사진 1",
      "credit": "Photo Credit: James Gathany Content Providers(s): CDC · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Smallpox_vaccine.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Smallpox_vaccine.jpg/960px-Smallpox_vaccine.jpg",
        "alt": "백신 관련 사진 1",
        "credit": "Photo Credit: James Gathany Content Providers(s): CDC · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Smallpox_vaccine.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Syringe_%28NIH_BioArt_505%29.svg/960px-Syringe_%28NIH_BioArt_505%29.svg.png",
        "alt": "백신 관련 사진 2",
        "credit": "Courtesy of NIAID Ryan Kissinger · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Syringe_(NIH_BioArt_505).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Vaccination-introduction-and-cases-or-deaths-scaled.jpg/960px-Vaccination-introduction-and-cases-or-deaths-scaled.jpg",
        "alt": "백신 관련 사진 3",
        "credit": "Max Roser · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vaccination-introduction-and-cases-or-deaths-scaled.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/WHO_EN_Vaccines_Topics_Race_for_a_COVID-19_vaccine_01_12Jan2021.jpg/960px-WHO_EN_Vaccines_Topics_Race_for_a_COVID-19_vaccine_01_12Jan2021.jpg",
        "alt": "백신 관련 사진 5",
        "credit": "World Health Organization · CC BY-SA 3.0 igo · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:WHO_EN_Vaccines_Topics_Race_for_a_COVID-19_vaccine_01_12Jan2021.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/ReverseGeneticsFlu.svg/960px-ReverseGeneticsFlu.svg.png",
        "alt": "백신 관련 사진 6",
        "credit": "Mouagip · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ReverseGeneticsFlu.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/WHO_EN_Vaccines_Topic_Two_Ingredients_static_8Dec2020.jpg/960px-WHO_EN_Vaccines_Topic_Two_Ingredients_static_8Dec2020.jpg",
        "alt": "백신 관련 사진 7",
        "credit": "World Health Organization · CC BY-SA 3.0 igo · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:WHO_EN_Vaccines_Topic_Two_Ingredients_static_8Dec2020.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Inoculation_day_16.png",
        "alt": "백신 관련 사진 7",
        "credit": "George Kirtland · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Inoculation_day_16.png"
      }
    ]
  },
  "neutralization": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Weak_acid_titrations.png",
      "alt": "중화 반응 관련 사진 1",
      "credit": "Petergans · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Weak_acid_titrations.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Weak_acid_titrations.png",
        "alt": "중화 반응 관련 사진 1",
        "credit": "Petergans · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Weak_acid_titrations.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Antacid-L478.jpg/960px-Antacid-L478.jpg",
        "alt": "중화 반응 관련 사진 2",
        "credit": "Midnightcomm · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Antacid-L478.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Basic_structure_of_tetracycline_chelating_a_metal.svg/960px-Basic_structure_of_tetracycline_chelating_a_metal.svg.png",
        "alt": "중화 반응 관련 사진 3",
        "credit": "Vaccinationist · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Basic_structure_of_tetracycline_chelating_a_metal.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Bismuth_Subsalicylate_Bottle.png",
        "alt": "중화 반응 관련 사진 4",
        "credit": "User:Chemicalinterest · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bismuth_Subsalicylate_Bottle.png"
      }
    ]
  },
  "rainbow": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Ring-billed_gull_and_a_rainbow_%2852910%29.jpg/960px-Ring-billed_gull_and_a_rainbow_%2852910%29.jpg",
      "alt": "무지개 관련 사진 2",
      "credit": "Rhododendrites · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ring-billed_gull_and_a_rainbow_(52910).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Ring-billed_gull_and_a_rainbow_%2852910%29.jpg/960px-Ring-billed_gull_and_a_rainbow_%2852910%29.jpg",
        "alt": "무지개 관련 사진 2",
        "credit": "Rhododendrites · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ring-billed_gull_and_a_rainbow_(52910).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Rainbow_single_reflection.svg/960px-Rainbow_single_reflection.svg.png",
        "alt": "무지개 관련 사진 3",
        "credit": "KES47 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rainbow_single_reflection.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Rainbow1.svg/960px-Rainbow1.svg.png",
        "alt": "무지개 관련 사진 4",
        "credit": "KES47 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rainbow1.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Raindrop_optics.jpg",
        "alt": "무지개 관련 사진 5",
        "credit": "Algocu; derived from KES47 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Raindrop_optics.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Regenbogen_%C3%BCber_dem_Lipno-Stausee.JPG/960px-Regenbogen_%C3%BCber_dem_Lipno-Stausee.JPG",
        "alt": "무지개 관련 사진 6",
        "credit": "Alexis Dworsky · CC BY 2.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Regenbogen_%C3%BCber_dem_Lipno-Stausee.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Circular_rainbow.jpg/960px-Circular_rainbow.jpg",
        "alt": "무지개 관련 사진 7",
        "credit": "Steve Kaufman · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Circular_rainbow.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Descartes_Rainbow.png/960px-Descartes_Rainbow.png",
        "alt": "무지개 관련 사진 7",
        "credit": "René Descartes · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Descartes_Rainbow.png"
      }
    ]
  },
  "aurora": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/960px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
      "alt": "오로라 관련 사진 1",
      "credit": "United States Air Force photo by Senior Airman Joshua Strang · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Aurora_borealis_over_Eielson_Air_Force_Base,_Alaska.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/960px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
        "alt": "오로라 관련 사진 1",
        "credit": "United States Air Force photo by Senior Airman Joshua Strang · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aurora_borealis_over_Eielson_Air_Force_Base,_Alaska.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Flames_in_the_sky.jpg/960px-Flames_in_the_sky.jpg",
        "alt": "오로라 관련 사진 2",
        "credit": "AstroAnthony · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Flames_in_the_sky.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/G5_aurora_over_Tuntorp%2C_Lysekil_Municipality_15.jpg/960px-G5_aurora_over_Tuntorp%2C_Lysekil_Municipality_15.jpg",
        "alt": "오로라 관련 사진 3",
        "credit": "W.carter · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:G5_aurora_over_Tuntorp,_Lysekil_Municipality_15.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/Aurora_australis_ISS.jpg",
        "alt": "오로라 관련 사진 4",
        "credit": "NAsa Astronaut photograph from ISS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aurora_australis_ISS.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Antarctic_aurora_ESA313457.jpg/960px-Antarctic_aurora_ESA313457.jpg",
        "alt": "오로라 관련 사진 5",
        "credit": "Alexander Gerst · CC BY-SA 3.0 igo · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Antarctic_aurora_ESA313457.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Aurora_Kp_Map_South_America.png",
        "alt": "오로라 관련 사진 6",
        "credit": "NOAA National Weather Service Space Weather Prediction Cente · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aurora_Kp_Map_South_America.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Aurora_Kp_Map_Africa_and_Oceania.png",
        "alt": "오로라 관련 사진 7",
        "credit": "NOAA National Weather Service Space Weather Prediction Cente · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aurora_Kp_Map_Africa_and_Oceania.png"
      }
    ]
  },
  "typhoon": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Sinlaku_2026-04-12_2100z.png/960px-Sinlaku_2026-04-12_2100z.png",
      "alt": "태풍 관련 사진 1",
      "credit": "JMA Himawari-9 · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Sinlaku_2026-04-12_2100z.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Sinlaku_2026-04-12_2100z.png/960px-Sinlaku_2026-04-12_2100z.png",
        "alt": "태풍 관련 사진 1",
        "credit": "JMA Himawari-9 · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sinlaku_2026-04-12_2100z.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Pacific_typhoon_tracks_1980-2005.jpg/960px-Pacific_typhoon_tracks_1980-2005.jpg",
        "alt": "태풍 관련 사진 2",
        "credit": "Nilfanion · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pacific_typhoon_tracks_1980-2005.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Pacific_typhoon_tracks_1951-2026_%28JMA_Best_Track_Archive_with_JMA_scale%29.png/960px-Pacific_typhoon_tracks_1951-2026_%28JMA_Best_Track_Archive_with_JMA_scale%29.png",
        "alt": "태풍 관련 사진 3",
        "credit": "MarioVashito · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pacific_typhoon_tracks_1951-2026_(JMA_Best_Track_Archive_with_JMA_scale).png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Dramatic_Views_of_Hurricane_Florence_from_the_International_Space_Station_From_9_12_%2842828603210%29_%28cropped%29.jpg/960px-Dramatic_Views_of_Hurricane_Florence_from_the_International_Space_Station_From_9_12_%2842828603210%29_%28cropped%29.jpg",
        "alt": "태풍 관련 사진 4",
        "credit": "NASA/Goddard Space Flight Center · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dramatic_Views_of_Hurricane_Florence_from_the_International_Space_Station_From_9_12_(42828603210)_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Hurricane-en.svg/960px-Hurricane-en.svg.png",
        "alt": "태풍 관련 사진 5",
        "credit": "IsadoraofIbiza · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hurricane-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/1980-_Atlantic_region_category_4_and_5_hurricanes_-_NYTimes_and_NOAA.svg/960px-1980-_Atlantic_region_category_4_and_5_hurricanes_-_NYTimes_and_NOAA.svg.png",
        "alt": "태풍 관련 사진 6",
        "credit": "RCraig09 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1980-_Atlantic_region_category_4_and_5_hurricanes_-_NYTimes_and_NOAA.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/1982-_Category_5_storms_annually.svg/960px-1982-_Category_5_storms_annually.svg.png",
        "alt": "태풍 관련 사진 7",
        "credit": "RCraig09 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1982-_Category_5_storms_annually.svg"
      }
    ]
  },
  "fossil": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Ammonite_fossil_3.jpg/960px-Ammonite_fossil_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "화석 대표 사진",
      "credit": "Michael Rowe · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ammonite_fossil_3.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Ammonite_fossil_3.jpg/960px-Ammonite_fossil_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "화석 대표 사진",
        "credit": "Michael Rowe · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ammonite_fossil_3.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Fossil_Diversity.png/960px-Fossil_Diversity.png",
        "alt": "화석 관련 사진 1",
        "credit": "PaleoNeolitic (montage creator) · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fossil_Diversity.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tyrannosaurus_Rex_Holotype.jpg/960px-Tyrannosaurus_Rex_Holotype.jpg",
        "alt": "화석 관련 사진 2",
        "credit": "ScottRobertAnselmo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tyrannosaurus_Rex_Holotype.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Hyperborean-gryphon-persepolis-protoceratops-psittacosaurus-skeletons.jpg/960px-Hyperborean-gryphon-persepolis-protoceratops-psittacosaurus-skeletons.jpg",
        "alt": "화석 관련 사진 3",
        "credit": "Originally compiled by Kazvorpal · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hyperborean-gryphon-persepolis-protoceratops-psittacosaurus-skeletons.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Micraster_coranguinum.4_-_Cretacico_superior.JPG/960px-Micraster_coranguinum.4_-_Cretacico_superior.JPG",
        "alt": "화석 관련 사진 4",
        "credit": "porshunta · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Micraster_coranguinum.4_-_Cretacico_superior.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Anoplotherium_1812_Skeleton_Sketch.jpg",
        "alt": "화석 관련 사진 5",
        "credit": "Georges Cuvier · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Anoplotherium_1812_Skeleton_Sketch.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Rozprawa_o_p%C5%99ewratech_k%C5%AFry_zemnj%2C_Ichthyosaurus_and_Plesiosaurus.jpg/960px-Rozprawa_o_p%C5%99ewratech_k%C5%AFry_zemnj%2C_Ichthyosaurus_and_Plesiosaurus.jpg",
        "alt": "화석 관련 사진 6",
        "credit": "HTO · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rozprawa_o_p%C5%99ewratech_k%C5%AFry_zemnj,_Ichthyosaurus_and_Plesiosaurus.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Eldredgeops-rana-crassituberculata.jpg",
        "alt": "화석 관련 사진 7",
        "credit": "SNP · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Eldredgeops-rana-crassituberculata.jpg"
      }
    ]
  },
  "erosion": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Eroding_rill_in_field_in_eastern_Germany.jpg/960px-Eroding_rill_in_field_in_eastern_Germany.jpg",
      "alt": "침식과 풍화 관련 사진 1",
      "credit": "Katharina Helming · CC BY-SA 1.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Eroding_rill_in_field_in_eastern_Germany.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Eroding_rill_in_field_in_eastern_Germany.jpg/960px-Eroding_rill_in_field_in_eastern_Germany.jpg",
        "alt": "침식과 풍화 관련 사진 1",
        "credit": "Katharina Helming · CC BY-SA 1.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Eroding_rill_in_field_in_eastern_Germany.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/KharazaArch.jpg/960px-KharazaArch.jpg",
        "alt": "침식과 풍화 관련 사진 2",
        "credit": "Etan J. Tal · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:KharazaArch.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/79/Water_and_soil_splashed_by_the_impact_of_a_single_raindrop.jpg",
        "alt": "침식과 풍화 관련 사진 3",
        "credit": "US Department of Agriculture · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Water_and_soil_splashed_by_the_impact_of_a_single_raindrop.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Rummu_aherainem%C3%A4gi2.jpg/960px-Rummu_aherainem%C3%A4gi2.jpg",
        "alt": "침식과 풍화 관련 사진 4",
        "credit": "Ivar Leidus · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rummu_aherainem%C3%A4gi2.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Dobbingstone_Burn_-_geograph.org.uk_-_1291882.jpg",
        "alt": "침식과 풍화 관련 사진 5",
        "credit": "Mary and Angus Hogg · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dobbingstone_Burn_-_geograph.org.uk_-_1291882.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Tauglbach_4.JPG/960px-Tauglbach_4.JPG",
        "alt": "침식과 풍화 관련 사진 6",
        "credit": "Eudherz · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tauglbach_4.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Wavecut_platform_southerndown_pano.jpg/960px-Wavecut_platform_southerndown_pano.jpg",
        "alt": "침식과 풍화 관련 사진 7",
        "credit": "Unknown · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wavecut_platform_southerndown_pano.jpg"
      }
    ]
  },
  "heat-transfer": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Convection-snapshot.png",
      "alt": "열의 이동 관련 사진 1",
      "credit": "The original uploader was Harroschmeling at German Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Convection-snapshot.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Convection-snapshot.png",
        "alt": "열의 이동 관련 사진 1",
        "credit": "The original uploader was Harroschmeling at German Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Convection-snapshot.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Heat-transmittance-means2.jpg",
        "alt": "열의 이동 관련 사진 2",
        "credit": "Kmecfiunit, cmglee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Heat-transmittance-means2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Hot_metalwork.jpg/960px-Hot_metalwork.jpg",
        "alt": "열의 이동 관련 사진 3",
        "credit": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Tamron 28-7 · GFDL 1.2 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hot_metalwork.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Lightning_in_Arlington.jpg/960px-Lightning_in_Arlington.jpg",
        "alt": "열의 이동 관련 사진 4",
        "credit": "Postdlf · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lightning_in_Arlington.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/18/Kochendes_wasser02.jpg",
        "alt": "열의 이동 관련 사진 5",
        "credit": "user:Markus Schweiss · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kochendes_wasser02.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Heat_engine.png",
        "alt": "열의 이동 관련 사진 7",
        "credit": "Gonfer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Heat_engine.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Earth_Global_Circulation.jpg",
        "alt": "열의 이동 관련 사진 7",
        "credit": "Public domainPublic domainfalsefalse This file is in the pub · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_Global_Circulation.jpg"
      }
    ]
  },
  "reflection": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Mount_Hood_reflected_in_Mirror_Lake%2C_Oregon.jpg/960px-Mount_Hood_reflected_in_Mirror_Lake%2C_Oregon.jpg",
      "alt": "빛의 반사 관련 사진 1",
      "credit": "Oregon's Mt. Hood Territory. · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Mount_Hood_reflected_in_Mirror_Lake,_Oregon.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Mount_Hood_reflected_in_Mirror_Lake%2C_Oregon.jpg/960px-Mount_Hood_reflected_in_Mirror_Lake%2C_Oregon.jpg",
        "alt": "빛의 반사 관련 사진 1",
        "credit": "Oregon's Mt. Hood Territory. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mount_Hood_reflected_in_Mirror_Lake,_Oregon.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/MIT_4.492_Daylighting%2C_Fall_2004_-_Types_of_Reflection_-_4815499473.jpg",
        "alt": "빛의 반사 관련 사진 2",
        "credit": "mitopencourseware · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MIT_4.492_Daylighting,_Fall_2004_-_Types_of_Reflection_-_4815499473.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/RefractionReflextion.svg/960px-RefractionReflextion.svg.png",
        "alt": "빛의 반사 관련 사진 3",
        "credit": "Josell7 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RefractionReflextion.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/F%C3%A9nyvisszaver%C5%91d%C3%A9s.jpg/960px-F%C3%A9nyvisszaver%C5%91d%C3%A9s.jpg",
        "alt": "빛의 반사 관련 사진 4",
        "credit": "Zátonyi Sándor (ifj.) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:F%C3%A9nyvisszaver%C5%91d%C3%A9s.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Diffuse_reflection1.svg/960px-Diffuse_reflection1.svg.png",
        "alt": "빛의 반사 관련 사진 5",
        "credit": "DnaX · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diffuse_reflection1.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Corner-reflector.svg/960px-Corner-reflector.svg.png",
        "alt": "빛의 반사 관련 사진 6",
        "credit": "No machine-readable author provided. Alureiter~commonswiki a · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Corner-reflector.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/MultipleReflections60Degrees.svg/960px-MultipleReflections60Degrees.svg.png",
        "alt": "빛의 반사 관련 사진 7",
        "credit": "Respublika Narodnaya · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MultipleReflections60Degrees.svg"
      }
    ]
  },
  "buoyancy": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Buoyancy.svg/960px-Buoyancy.svg.png",
      "alt": "부력 관련 사진 1",
      "credit": "Original: Yupi666 Vector: Pbrks · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Buoyancy.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Buoyancy.svg/960px-Buoyancy.svg.png",
        "alt": "부력 관련 사진 1",
        "credit": "Original: Yupi666 Vector: Pbrks · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Buoyancy.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Pound-coin-floating-in-mercury.jpg/960px-Pound-coin-floating-in-mercury.jpg",
        "alt": "부력 관련 사진 2",
        "credit": "Alby (talk) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pound-coin-floating-in-mercury.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Canard_Colvert_02.jpg/960px-Canard_Colvert_02.jpg",
        "alt": "부력 관련 사진 3",
        "credit": "FreCha · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Canard_Colvert_02.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Pressure_distribution_on_an_immersed_cube.png/960px-Pressure_distribution_on_an_immersed_cube.png",
        "alt": "부력 관련 사진 4",
        "credit": "Peter Southwood · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pressure_distribution_on_an_immersed_cube.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Forces_on_an_immersed_cube.png/960px-Forces_on_an_immersed_cube.png",
        "alt": "부력 관련 사진 5",
        "credit": "Peter Southwood · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Forces_on_an_immersed_cube.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Approximation_of_an_arbitrary_volume_as_a_group_of_cubes.png/960px-Approximation_of_an_arbitrary_volume_as_a_group_of_cubes.png",
        "alt": "부력 관련 사진 6",
        "credit": "Peter Southwood · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Approximation_of_an_arbitrary_volume_as_a_group_of_cubes.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Ship_stability.svg/960px-Ship_stability.svg.png",
        "alt": "부력 관련 사진 7",
        "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ship_stability.svg"
      }
    ]
  },
  "sound-wave": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Tuning_Fork_288_HZ.jpg/960px-Tuning_Fork_288_HZ.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "소리(음파) 대표 사진",
      "credit": "K.Venkataramana · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Tuning_Fork_288_HZ.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Tuning_Fork_288_HZ.jpg/960px-Tuning_Fork_288_HZ.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "소리(음파) 대표 사진",
        "credit": "K.Venkataramana · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tuning_Fork_288_HZ.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/MIT_4.401_Introduction_to_Building_Technology%2C_Spring_2006_-_Sound_source%2C_Wavelength%2C_and_Amplitude_-_3043793636.jpg",
        "alt": "소리(음파) 관련 사진 2",
        "credit": "mitopencourseware · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MIT_4.401_Introduction_to_Building_Technology,_Spring_2006_-_Sound_source,_Wavelength,_and_Amplitude_-_3043793636.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/The_Elements_of_Sound_jpg.jpg",
        "alt": "소리(음파) 관련 사진 3",
        "credit": "Rburtonresearch · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_Elements_of_Sound_jpg.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/FA-18_Hornet_breaking_sound_barrier_%287_July_1999%29.jpg/960px-FA-18_Hornet_breaking_sound_barrier_%287_July_1999%29.jpg",
        "alt": "소리(음파) 관련 사진 4",
        "credit": "Ensign John Gay, U.S. Navy · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FA-18_Hornet_breaking_sound_barrier_(7_July_1999).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Pitch_perception.png",
        "alt": "소리(음파) 관련 사진 5",
        "credit": "Rburtonresearch · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pitch_perception.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/Duration_perception.png",
        "alt": "소리(음파) 관련 사진 6",
        "credit": "Rburtonresearch · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Duration_perception.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Timbre_perception.png",
        "alt": "소리(음파) 관련 사진 7",
        "credit": "Rburtonresearch · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Timbre_perception.png"
      }
    ]
  },
  "ecosystem": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Forest_by_the_pond_at_ESRI_Marsh_Plant_and_Pond_Ecosystem_Area%2C_looking_south-southeast%2C_as_taken_on_13_March_2021.jpg/960px-Forest_by_the_pond_at_ESRI_Marsh_Plant_and_Pond_Ecosystem_Area%2C_looking_south-southeast%2C_as_taken_on_13_March_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "생태계 대표 사진",
      "credit": "Kai3952 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Forest_by_the_pond_at_ESRI_Marsh_Plant_and_Pond_Ecosystem_Area,_looking_south-southeast,_as_taken_on_13_March_2021.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Forest_by_the_pond_at_ESRI_Marsh_Plant_and_Pond_Ecosystem_Area%2C_looking_south-southeast%2C_as_taken_on_13_March_2021.jpg/960px-Forest_by_the_pond_at_ESRI_Marsh_Plant_and_Pond_Ecosystem_Area%2C_looking_south-southeast%2C_as_taken_on_13_March_2021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "생태계 대표 사진",
        "credit": "Kai3952 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Forest_by_the_pond_at_ESRI_Marsh_Plant_and_Pond_Ecosystem_Area,_looking_south-southeast,_as_taken_on_13_March_2021.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Blue_Linckia_Starfish.JPG/960px-Blue_Linckia_Starfish.JPG",
        "alt": "생태계 관련 사진 1",
        "credit": "Richard Ling &lt;wikipedia@rling.com&gt; · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blue_Linckia_Starfish.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/HohRiverTrail_7322.jpg/960px-HohRiverTrail_7322.jpg",
        "alt": "생태계 관련 사진 2",
        "credit": "Wsiegmund · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HohRiverTrail_7322.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Baja_California_Desert.jpg/960px-Baja_California_Desert.jpg",
        "alt": "생태계 관련 사진 3",
        "credit": "Tomas Castelazo · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Baja_California_Desert.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Seawifs_global_biosphere.jpg/960px-Seawifs_global_biosphere.jpg",
        "alt": "생태계 관련 사진 4",
        "credit": "Provided by the SeaWiFS Project, Goddard Space Flight Center · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seawifs_global_biosphere.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/de/Nitrogen_Cycle.jpg",
        "alt": "생태계 관련 사진 5",
        "credit": "U.S. Environmental Protection Agency · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nitrogen_Cycle.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/View_of_loch_lomond.JPG/960px-View_of_loch_lomond.JPG",
        "alt": "생태계 관련 사진 6",
        "credit": "Abubakr Hussain, Mohammed-Hayat Ashrafi, Maaz Farooq, Farmaa · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:View_of_loch_lomond.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Spiny_Forest_Ifaty_Madagascar.jpg/960px-Spiny_Forest_Ifaty_Madagascar.jpg",
        "alt": "생태계 관련 사진 7",
        "credit": "JialiangGao www.peace-on-earth.org · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spiny_Forest_Ifaty_Madagascar.jpg"
      }
    ]
  },
  "pH-scale": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/PH_scale_3.jpg/960px-PH_scale_3.jpg",
      "alt": "pH 관련 사진 1",
      "credit": "Alvy16 · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:PH_scale_3.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/PH_scale_3.jpg/960px-PH_scale_3.jpg",
        "alt": "pH 관련 사진 1",
        "credit": "Alvy16 · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PH_scale_3.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Acetic-acid-dissociation-3D-balls.png/960px-Acetic-acid-dissociation-3D-balls.png",
        "alt": "pH 관련 사진 2",
        "credit": "Ben Mills · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Acetic-acid-dissociation-3D-balls.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/PHscalenolang.svg/960px-PHscalenolang.svg.png",
        "alt": "pH 관련 사진 3",
        "credit": "PHscalenolang.png: myself, PatríciaR derivative work: Chris8 · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PHscalenolang.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Soil_pH_effect_on_nutrient_availability.svg/960px-Soil_pH_effect_on_nutrient_availability.svg.png",
        "alt": "pH 관련 사진 4",
        "credit": "CoolKoon · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soil_pH_effect_on_nutrient_availability.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Lemon_-_whole_and_split.jpg/960px-Lemon_-_whole_and_split.jpg",
        "alt": "pH 관련 사진 5",
        "credit": "Ivar Leidus · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lemon_-_whole_and_split.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Universal_indicator_paper.jpg/960px-Universal_indicator_paper.jpg",
        "alt": "pH 관련 사진 6",
        "credit": "Bordercolliez · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Universal_indicator_paper.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Skala_boja_2.JPG/960px-Skala_boja_2.JPG",
        "alt": "pH 관련 사진 7",
        "credit": "Dejan Jovic DJ · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Skala_boja_2.JPG"
      }
    ]
  },
  "diffusion": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Diffusion.svg/960px-Diffusion.svg.png",
      "alt": "확산 관련 사진 1",
      "credit": "JrPol · CC BY 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Diffusion.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Diffusion.svg/960px-Diffusion.svg.png",
        "alt": "확산 관련 사진 1",
        "credit": "JrPol · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diffusion.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Blausen_0315_Diffusion.png/960px-Blausen_0315_Diffusion.png",
        "alt": "확산 관련 사진 2",
        "credit": "BruceBlaus · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blausen_0315_Diffusion.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Centrotherm_diffusion_furnaces_at_LAAS_0481.jpg/960px-Centrotherm_diffusion_furnaces_at_LAAS_0481.jpg",
        "alt": "확산 관련 사진 3",
        "credit": "Guillaume Paumier (user:guillom) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Centrotherm_diffusion_furnaces_at_LAAS_0481.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Semipermeable_membrane_%28svg%29.svg/960px-Semipermeable_membrane_%28svg%29.svg.png",
        "alt": "확산 관련 사진 4",
        "credit": "Freemesm · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Semipermeable_membrane_(svg).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/PerrinPlot2.svg/960px-PerrinPlot2.svg.png",
        "alt": "확산 관련 사진 5",
        "credit": "J. B. Perrin, SVG drawing by MiraiWarren · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PerrinPlot2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Diffusion_of_Brownian_particles.svg/960px-Diffusion_of_Brownian_particles.svg.png",
        "alt": "확산 관련 사진 6",
        "credit": "Source author: Bernard H. LavendaVector version: Rubber Duck · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diffusion_of_Brownian_particles.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Brownian_motion_gamboge.jpg",
        "alt": "확산 관련 사진 7",
        "credit": "Bernard H. Lavenda · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Brownian_motion_gamboge.jpg"
      }
    ]
  },
  "carbon-cycle": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Carbon_cycle.jpg/960px-Carbon_cycle.jpg",
      "alt": "탄소 순환 관련 사진 1",
      "credit": "Diagram adapted from U.S. DOE, Biological and Environmental  · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Carbon_cycle.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Carbon_cycle.jpg/960px-Carbon_cycle.jpg",
        "alt": "탄소 순환 관련 사진 1",
        "credit": "Diagram adapted from U.S. DOE, Biological and Environmental  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carbon_cycle.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Carbon_cycle-cute_diagram.svg/960px-Carbon_cycle-cute_diagram.svg.png",
        "alt": "탄소 순환 관련 사진 2",
        "credit": "Original: Kevin Saff Vector: FischX · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carbon_cycle-cute_diagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Carbon_Dioxide_800kyr.svg/960px-Carbon_Dioxide_800kyr.svg.png",
        "alt": "탄소 순환 관련 사진 3",
        "credit": "Femke Nijsse · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carbon_Dioxide_800kyr.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Carbon_stored_in_ecosystems.png/960px-Carbon_stored_in_ecosystems.png",
        "alt": "탄소 순환 관련 사진 4",
        "credit": "Zac Kayler, Maria Janowiak, Chris Swanston · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carbon_stored_in_ecosystems.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Global_carbon_stocks.png/960px-Global_carbon_stocks.png",
        "alt": "탄소 순환 관련 사진 6",
        "credit": "Zac Kayler, Maria Janowiak, Chris Swanston · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Global_carbon_stocks.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Rock_cycle_nps.PNG",
        "alt": "탄소 순환 관련 사진 7",
        "credit": "NPS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rock_cycle_nps.PNG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Phanerozoic_Carbon_Dioxide.png",
        "alt": "탄소 순환 관련 사진 7",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Phanerozoic_Carbon_Dioxide.png"
      }
    ]
  },
  "lever": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Stand-up_seesaw_playground_Achim.jpg/960px-Stand-up_seesaw_playground_Achim.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "지레와 수평 대표 사진",
      "credit": "RogerWiki · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Stand-up_seesaw_playground_Achim.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Stand-up_seesaw_playground_Achim.jpg/960px-Stand-up_seesaw_playground_Achim.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "지레와 수평 대표 사진",
        "credit": "RogerWiki · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stand-up_seesaw_playground_Achim.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Palanca-ejemplo.jpg",
        "alt": "지레와 수평 관련 사진 1",
        "credit": "CR at Spanish Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Palanca-ejemplo.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Lever_Principle_3D.svg/960px-Lever_Principle_3D.svg.png",
        "alt": "지레와 수평 관련 사진 2",
        "credit": "Tristanevanslee · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lever_Principle_3D.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Lever_%28PSF%29.png/960px-Lever_%28PSF%29.png",
        "alt": "지레와 수평 관련 사진 3",
        "credit": "Pearson Scott Foresman · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lever_(PSF).png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Levers_of_the_Human_Body.svg/960px-Levers_of_the_Human_Body.svg.png",
        "alt": "지레와 수평 관련 사진 4",
        "credit": "Ncl3167 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Levers_of_the_Human_Body.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Nail_clipper_compound_lever.svg/960px-Nail_clipper_compound_lever.svg.png",
        "alt": "지레와 수평 관련 사진 5",
        "credit": "File:Coupe ongle.png: KoS derivative work: Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nail_clipper_compound_lever.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/Archimedes_lever_%28Small%29.jpg",
        "alt": "지레와 수평 관련 사진 6",
        "credit": "Mechanics Magazine · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Archimedes_lever_(Small).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/df/Seesaw-aa.jpg",
        "alt": "지레와 수평 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seesaw-aa.jpg"
      }
    ]
  },
  "moon-phases": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Moon_phases_and_visible_features.jpg/960px-Moon_phases_and_visible_features.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "달의 위상 대표 사진",
      "credit": "Unmismoobjetivo · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Moon_phases_and_visible_features.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Moon_phases_and_visible_features.jpg/960px-Moon_phases_and_visible_features.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "달의 위상 대표 사진",
        "credit": "Unmismoobjetivo · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Moon_phases_and_visible_features.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Moondrop.jpg/960px-Moondrop.jpg",
        "alt": "달의 위상 관련 사진 1",
        "credit": "Jessie Eastland · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Moondrop.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Moon_phases_en.jpg/960px-Moon_phases_en.jpg",
        "alt": "달의 위상 관련 사진 2",
        "credit": "Orion 8 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Moon_phases_en.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Moon_phase_0.svg/960px-Moon_phase_0.svg.png",
        "alt": "달의 위상 관련 사진 3",
        "credit": "Daniel Kmiec · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Moon_phase_0.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/New_Moon.jpg/960px-New_Moon.jpg",
        "alt": "달의 위상 관련 사진 4",
        "credit": "NASA Goddard Space Flight Center · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:New_Moon.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Moon_phase_1.svg/960px-Moon_phase_1.svg.png",
        "alt": "달의 위상 관련 사진 5",
        "credit": "Daniel Kmiec · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Moon_phase_1.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Moon_phase_7.svg/960px-Moon_phase_7.svg.png",
        "alt": "달의 위상 관련 사진 6",
        "credit": "Daniel Kmiec · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Moon_phase_7.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Waxing_crescent_moon%2C_October_28%2C_2025._Taken_with_with_a_Nikon_Z6II_camera_and_Sigma_150-600mm_f_5-6.3_DG_OS_HSM_lens.jpg/960px-Waxing_crescent_moon%2C_October_28%2C_2025._Taken_with_with_a_Nikon_Z6II_camera_and_Sigma_150-600mm_f_5-6.3_DG_OS_HSM_lens.jpg",
        "alt": "달의 위상 관련 사진 7",
        "credit": "Neuroforever · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Waxing_crescent_moon,_October_28,_2025._Taken_with_with_a_Nikon_Z6II_camera_and_Sigma_150-600mm_f_5-6.3_DG_OS_HSM_lens.jpg"
      }
    ]
  },
  "constellations": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Orion_constellation_-_Prodromus_astronomiae_1690_%285590584%29.jpg/960px-Orion_constellation_-_Prodromus_astronomiae_1690_%285590584%29.jpg",
      "alt": "별자리 관련 사진 1",
      "credit": "Jan Heweliusz · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Orion_constellation_-_Prodromus_astronomiae_1690_(5590584).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Orion_constellation_-_Prodromus_astronomiae_1690_%285590584%29.jpg/960px-Orion_constellation_-_Prodromus_astronomiae_1690_%285590584%29.jpg",
        "alt": "별자리 관련 사진 1",
        "credit": "Jan Heweliusz · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Orion_constellation_-_Prodromus_astronomiae_1690_(5590584).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Book_of_the_Fixed_Stars_Auv0333_Orion.jpg/960px-Book_of_the_Fixed_Stars_Auv0333_Orion.jpg",
        "alt": "별자리 관련 사진 2",
        "credit": "Abd al-Rahman al-Sufi · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Book_of_the_Fixed_Stars_Auv0333_Orion.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Orion_IAU.svg/960px-Orion_IAU.svg.png",
        "alt": "별자리 관련 사진 3",
        "credit": "IAU and Sky &amp; Telescope magazine (Roger Sinnott &amp; Ri · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Orion_IAU.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/OrionCC.jpg",
        "alt": "별자리 관련 사진 4",
        "credit": "Till Credner · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:OrionCC.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Simple_Constellation_Map.png/960px-Simple_Constellation_Map.png",
        "alt": "별자리 관련 사진 5",
        "credit": "Pablo Carlos Budassi · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simple_Constellation_Map.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/North_season.jpg/960px-North_season.jpg",
        "alt": "별자리 관련 사진 6",
        "credit": "Tauʻolunga · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:North_season.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Pole01-eng.svg/960px-Pole01-eng.svg.png",
        "alt": "별자리 관련 사진 7",
        "credit": "original by Micke (usurped)vectorization by B. Jankuloski · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pole01-eng.svg"
      }
    ]
  },
  "life-cycle-insect": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Monarch_Chrysalis_%2848671250082%29.jpg/960px-Monarch_Chrysalis_%2848671250082%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "곤충의 한살이 대표 사진",
      "credit": "U. S. Fish and Wildlife Service - Northeast Region · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Monarch_Chrysalis_(48671250082).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Monarch_Chrysalis_%2848671250082%29.jpg/960px-Monarch_Chrysalis_%2848671250082%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "곤충의 한살이 대표 사진",
        "credit": "U. S. Fish and Wildlife Service - Northeast Region · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Monarch_Chrysalis_(48671250082).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/79/Ontwikkelstadia_wespenpoppen.jpg",
        "alt": "곤충의 한살이 관련 사진 1",
        "credit": "Asaf at Dutch Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ontwikkelstadia_wespenpoppen.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/PSM_V48_D269_Insect_eggs.jpg/960px-PSM_V48_D269_Insect_eggs.jpg",
        "alt": "곤충의 한살이 관련 사진 2",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PSM_V48_D269_Insect_eggs.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Annual_report_of_the_Regents_%281891%29_%2814595203290%29.jpg/960px-Annual_report_of_the_Regents_%281891%29_%2814595203290%29.jpg",
        "alt": "곤충의 한살이 관련 사진 3",
        "credit": "New York State Museum; University of the State of New York.  · No restrictions · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Annual_report_of_the_Regents_(1891)_(14595203290).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Emergent_midge._Rhopalomyia_solidaginis.jpg/960px-Emergent_midge._Rhopalomyia_solidaginis.jpg",
        "alt": "곤충의 한살이 관련 사진 4",
        "credit": "Beatriz Moisset · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Emergent_midge._Rhopalomyia_solidaginis.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Monarch_life-cycle.jpg/960px-Monarch_life-cycle.jpg",
        "alt": "곤충의 한살이 관련 사진 5",
        "credit": "Chiswick Chap · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Monarch_life-cycle.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Fesoj_-_Papilio_machaon_%28by%29.jpg",
        "alt": "곤충의 한살이 관련 사진 6",
        "credit": "fesoj · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fesoj_-_Papilio_machaon_(by).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Common_brimstone_butterfly_%28Gonepteryx_rhamni%29_male_in_flight.jpg/960px-Common_brimstone_butterfly_%28Gonepteryx_rhamni%29_male_in_flight.jpg",
        "alt": "곤충의 한살이 관련 사진 7",
        "credit": "Charles J. Sharp · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Common_brimstone_butterfly_(Gonepteryx_rhamni)_male_in_flight.jpg"
      }
    ]
  },
  "plant-life-cycle": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Navy_Bean_Seed_to_Seedling_Germination.jpg/960px-Navy_Bean_Seed_to_Seedling_Germination.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "식물의 한살이 대표 사진",
      "credit": "B. Domangue · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Navy_Bean_Seed_to_Seedling_Germination.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Navy_Bean_Seed_to_Seedling_Germination.jpg/960px-Navy_Bean_Seed_to_Seedling_Germination.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "식물의 한살이 대표 사진",
        "credit": "B. Domangue · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Navy_Bean_Seed_to_Seedling_Germination.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Mice_X_Y_chromosomes.jpg",
        "alt": "식물의 한살이 관련 사진 1",
        "credit": "Janice Y Ahn, Jeannie T Lee · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mice_X_Y_chromosomes.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Orchidflower3.jpg/960px-Orchidflower3.jpg",
        "alt": "식물의 한살이 관련 사진 2",
        "credit": "Hardyplants at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Orchidflower3.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Telekiaflowers.jpg",
        "alt": "식물의 한살이 관련 사진 3",
        "credit": "Hardyplants at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Telekiaflowers.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Scots_pine_seedling_in_natural_environment_%28cropped%29.jpg/960px-Scots_pine_seedling_in_natural_environment_%28cropped%29.jpg",
        "alt": "식물의 한살이 관련 사진 4",
        "credit": "MPorciusCato · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Scots_pine_seedling_in_natural_environment_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Nandina_domestica-Clapiers-4050~2015_03_29.JPG/960px-Nandina_domestica-Clapiers-4050~2015_03_29.JPG",
        "alt": "식물의 한살이 관련 사진 5",
        "credit": "This picture is a work by Emmanuel Douzery. Please credit th · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nandina_domestica-Clapiers-4050~2015_03_29.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Scots_pine_seedling_in_natural_environment.jpg/960px-Scots_pine_seedling_in_natural_environment.jpg",
        "alt": "식물의 한살이 관련 사진 6",
        "credit": "MPorciusCato · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Scots_pine_seedling_in_natural_environment.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Seedling-477.jpg/960px-Seedling-477.jpg",
        "alt": "식물의 한살이 관련 사진 7",
        "credit": "Momali · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seedling-477.jpg"
      }
    ]
  },
  "electric-circuit": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Batteries.jpg",
      "alt": "전기 회로 관련 사진 3",
      "credit": "en:User:Brianiac · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Batteries.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/VFPt_Solenoid_correct2.svg/960px-VFPt_Solenoid_correct2.svg.png",
        "alt": "전기 회로 관련 사진 1",
        "credit": "Geek3 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VFPt_Solenoid_correct2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Ohm%27s_Law_with_Voltage_source_TeX.svg/960px-Ohm%27s_Law_with_Voltage_source_TeX.svg.png",
        "alt": "전기 회로 관련 사진 2",
        "credit": "GorillaWarfare · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ohm%27s_Law_with_Voltage_source_TeX.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Batteries.jpg",
        "alt": "전기 회로 관련 사진 3",
        "credit": "en:User:Brianiac · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Batteries.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Pila_di_Volta.jpg/960px-Pila_di_Volta.jpg",
        "alt": "전기 회로 관련 사진 4",
        "credit": "Luigi Chiesa · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pila_di_Volta.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/ElectrochemCell.png",
        "alt": "전기 회로 관련 사진 6",
        "credit": "Alksub at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ElectrochemCell.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Batteries_comparison_4%2C5_D_C_AA_AAA_AAAA_A23_9V_CR2032_LR44_matchstick-vertical.jpeg/960px-Batteries_comparison_4%2C5_D_C_AA_AAA_AAAA_A23_9V_CR2032_LR44_matchstick-vertical.jpeg",
        "alt": "전기 회로 관련 사진 7",
        "credit": "Lead holder · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Batteries_comparison_4,5_D_C_AA_AAA_AAAA_A23_9V_CR2032_LR44_matchstick-vertical.jpeg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Incandescent_light_bulb.svg/960px-Incandescent_light_bulb.svg.png",
        "alt": "전기 회로 관련 사진 7",
        "credit": "Created by Fastfission in Inkscape. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Incandescent_light_bulb.svg"
      }
    ]
  },
  "electromagnet": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Electromagnet-with-9V-battery.jpg/960px-Electromagnet-with-9V-battery.jpg",
      "alt": "전자석 관련 사진 1",
      "credit": "MikeRun · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Electromagnet-with-9V-battery.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Electromagnet-with-9V-battery.jpg/960px-Electromagnet-with-9V-battery.jpg",
        "alt": "전자석 관련 사진 1",
        "credit": "MikeRun · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electromagnet-with-9V-battery.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Sturgeon_electromagnet.png",
        "alt": "전자석 관련 사진 2",
        "credit": "William Sturgeon · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sturgeon_electromagnet.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Joseph_Henry_electromagnet.png",
        "alt": "전자석 관련 사진 3",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Joseph_Henry_electromagnet.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/Joseph_Henry_electromagnet_closeup.jpg",
        "alt": "전자석 관련 사진 4",
        "credit": "Edward W. Byrn · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Joseph_Henry_electromagnet_closeup.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Industrial_lifting_magnet.jpg",
        "alt": "전자석 관련 사진 5",
        "credit": "Cyril Methodius Jansky · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Industrial_lifting_magnet.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/AGEM5520.jpg/960px-AGEM5520.jpg",
        "alt": "전자석 관련 사진 6",
        "credit": "Antennamax · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AGEM5520.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/ICP-SFMS_Magnet_1.JPG/960px-ICP-SFMS_Magnet_1.JPG",
        "alt": "전자석 관련 사진 7",
        "credit": "Superchilum · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ICP-SFMS_Magnet_1.JPG"
      }
    ]
  },
  "insulation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Rockwool_4lbs_per_ft3_fibrex4.jpg/960px-Rockwool_4lbs_per_ft3_fibrex4.jpg",
      "alt": "단열 관련 사진 1",
      "credit": "Achim Hering · CC BY 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Rockwool_4lbs_per_ft3_fibrex4.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Rockwool_4lbs_per_ft3_fibrex4.jpg/960px-Rockwool_4lbs_per_ft3_fibrex4.jpg",
        "alt": "단열 관련 사진 1",
        "credit": "Achim Hering · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rockwool_4lbs_per_ft3_fibrex4.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/MIT_4.401_Introduction_to_Building_Technology%2C_Spring_2006_-_Heat_Transfer_and_Insulation_-_3037536691.jpg",
        "alt": "단열 관련 사진 2",
        "credit": "mitopencourseware · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MIT_4.401_Introduction_to_Building_Technology,_Spring_2006_-_Heat_Transfer_and_Insulation_-_3037536691.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Hallway_insulation.jpg/960px-Hallway_insulation.jpg",
        "alt": "단열 관련 사진 3",
        "credit": "Achim Hering · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hallway_insulation.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/06_Thermal_insulation_retrofit_works_on_a_department_store_building_with_mineral_wool_and_Aluthermo_aluminium_composite_mat.jpg/960px-06_Thermal_insulation_retrofit_works_on_a_department_store_building_with_mineral_wool_and_Aluthermo_aluminium_composite_mat.jpg",
        "alt": "단열 관련 사진 4",
        "credit": "Marek Ślusarczyk (Tupungato) Photo portfolio · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:06_Thermal_insulation_retrofit_works_on_a_department_store_building_with_mineral_wool_and_Aluthermo_aluminium_composite_mat.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Water_Boiler_Supply_and_Return_Piping.jpg/960px-Water_Boiler_Supply_and_Return_Piping.jpg",
        "alt": "단열 관련 사진 5",
        "credit": "Saud · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Water_Boiler_Supply_and_Return_Piping.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Coloured_ceramic_thermal_barrier_coating_on_exhaust_component.jpg",
        "alt": "단열 관련 사진 6",
        "credit": "http://www.zircotec.com · Attribution · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Coloured_ceramic_thermal_barrier_coating_on_exhaust_component.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Huygens_thermal_multilayer_insulation.jpg/960px-Huygens_thermal_multilayer_insulation.jpg",
        "alt": "단열 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Huygens_thermal_multilayer_insulation.jpg"
      }
    ]
  },
  "light-refraction": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Refraction_photo.png/960px-Refraction_photo.png",
      "alt": "빛의 굴절 관련 사진 1",
      "credit": "ajizai · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Refraction_photo.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Refraction_photo.png/960px-Refraction_photo.png",
        "alt": "빛의 굴절 관련 사진 1",
        "credit": "ajizai · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Refraction_photo.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Snells_law.svg/960px-Snells_law.svg.png",
        "alt": "빛의 굴절 관련 사진 2",
        "credit": "Cristan at English Wikipedia, Sawims at Dutch Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Snells_law.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Pen_in_water.jpg/960px-Pen_in_water.jpg",
        "alt": "빛의 굴절 관련 사진 3",
        "credit": "Ulflund · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pen_in_water.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Hetch_Hetchy_Releases_%285910591819%29.jpg/960px-Hetch_Hetchy_Releases_%285910591819%29.jpg",
        "alt": "빛의 굴절 관련 사진 4",
        "credit": "Dyniss Rainer from Toronto, Canada · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hetch_Hetchy_Releases_(5910591819).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Pencil_in_a_bowl_of_water.svg/960px-Pencil_in_a_bowl_of_water.svg.png",
        "alt": "빛의 굴절 관련 사진 5",
        "credit": "Pencil_in_a_bowl_of_water.png: User:Theresa_knott derivative · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pencil_in_a_bowl_of_water.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/GGB_reflection_in_raindrops.jpg/960px-GGB_reflection_in_raindrops.jpg",
        "alt": "빛의 굴절 관련 사진 6",
        "credit": "Brocken Inaglory · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GGB_reflection_in_raindrops.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Mirage_principle.svg/960px-Mirage_principle.svg.png",
        "alt": "빛의 굴절 관련 사진 7",
        "credit": "cmglee (talk · contribs), Antilived (talk · contribs), Jmarc · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mirage_principle.svg"
      }
    ]
  },
  "mixture-separation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/FilterDiagram.svg/960px-FilterDiagram.svg.png",
      "alt": "혼합물의 분리 관련 사진 1",
      "credit": "Wikiwayman · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:FilterDiagram.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/FilterDiagram.svg/960px-FilterDiagram.svg.png",
        "alt": "혼합물의 분리 관련 사진 1",
        "credit": "Wikiwayman · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FilterDiagram.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Hot_Filtration_set_up.jpg",
        "alt": "혼합물의 분리 관련 사진 2",
        "credit": "Suman6395 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hot_Filtration_set_up.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Hot_FIltration.jpg",
        "alt": "혼합물의 분리 관련 사진 3",
        "credit": "Suman6395 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hot_FIltration.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Cold_Filtration.jpg",
        "alt": "혼합물의 분리 관련 사진 4",
        "credit": "Suman6395 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cold_Filtration.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ea/FilterFunnelApparatus.png",
        "alt": "혼합물의 분리 관련 사진 5",
        "credit": "Smokefoot · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FilterFunnelApparatus.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Small_stationary_Bauer_HP_compressor_installation_DSC09403.JPG/960px-Small_stationary_Bauer_HP_compressor_installation_DSC09403.JPG",
        "alt": "혼합물의 분리 관련 사진 6",
        "credit": "Peter Southwood · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Small_stationary_Bauer_HP_compressor_installation_DSC09403.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Simple_distillation_apparatus.svg/960px-Simple_distillation_apparatus.svg.png",
        "alt": "혼합물의 분리 관련 사진 7",
        "credit": "Original PNG by User:Quantockgoblin, SVG adaptation by User: · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus.svg"
      }
    ]
  },
  "gas-properties": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/50/Congrats_bqt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
      "alt": "기체의 성질 대표 사진",
      "credit": "Warren Denning · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Congrats_bqt.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/50/Congrats_bqt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
        "alt": "기체의 성질 대표 사진",
        "credit": "Warren Denning · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Congrats_bqt.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Purplesmoke.jpg/960px-Purplesmoke.jpg",
        "alt": "기체의 성질 관련 사진 1",
        "credit": "Macluskie · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Purplesmoke.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/CFD_Shuttle.jpg",
        "alt": "기체의 성질 관련 사진 2",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CFD_Shuttle.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Compressibility_Factor_of_Air_75-200_K.png/960px-Compressibility_Factor_of_Air_75-200_K.png",
        "alt": "기체의 성질 관련 사진 3",
        "credit": "Power.corrupts · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Compressibility_Factor_of_Air_75-200_K.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/MountRedoubtEruption.jpg/960px-MountRedoubtEruption.jpg",
        "alt": "기체의 성질 관련 사진 4",
        "credit": "R. Clucas · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MountRedoubtEruption.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/Boyle_air_pump.jpg",
        "alt": "기체의 성질 관련 사진 5",
        "credit": "Robert Boyle · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Boyle_air_pump.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Schlierenfoto_Mach_17_Delta_-_NASA.jpg",
        "alt": "기체의 성질 관련 사진 6",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schlierenfoto_Mach_17_Delta_-_NASA.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Vortex-street-1.jpg/960px-Vortex-street-1.jpg",
        "alt": "기체의 성질 관련 사진 7",
        "credit": "Robert Cahalan, NASA/GSFC · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vortex-street-1.jpg"
      }
    ]
  },
  "sedimentary-layers": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Channel-StellartonFm-CoalburnPit.JPG/960px-Channel-StellartonFm-CoalburnPit.JPG",
      "alt": "지층과 퇴적 관련 사진 1",
      "credit": "Michael C. Rygel · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Channel-StellartonFm-CoalburnPit.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Channel-StellartonFm-CoalburnPit.JPG/960px-Channel-StellartonFm-CoalburnPit.JPG",
        "alt": "지층과 퇴적 관련 사진 1",
        "credit": "Michael C. Rygel · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Channel-StellartonFm-CoalburnPit.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Triassic_Utah.JPG/960px-Triassic_Utah.JPG",
        "alt": "지층과 퇴적 관련 사진 2",
        "credit": "Wilson44691 at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Triassic_Utah.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Ulu%E1%B9%9Fu_%28Ayers_Rock%29%2C_Sunset.jpg/960px-Ulu%E1%B9%9Fu_%28Ayers_Rock%29%2C_Sunset.jpg",
        "alt": "지층과 퇴적 관련 사진 3",
        "credit": "Weyf · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ulu%E1%B9%9Fu_(Ayers_Rock),_Sunset.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/GLMsed.jpg/960px-GLMsed.jpg",
        "alt": "지층과 퇴적 관련 사진 4",
        "credit": "Matt Affolter (talk) (Transferred by Citypeek/Original uploa · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GLMsed.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Sedimentgesteine_auf_Malta.JPG/960px-Sedimentgesteine_auf_Malta.JPG",
        "alt": "지층과 퇴적 관련 사진 5",
        "credit": "Marco Almbauer · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sedimentgesteine_auf_Malta.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lower_antelope_3_md.jpg/960px-Lower_antelope_3_md.jpg",
        "alt": "지층과 퇴적 관련 사진 6",
        "credit": "User:Moondigger · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lower_antelope_3_md.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Tootuskihind_l%C3%A4bil%C3%B5ige.jpg/960px-Tootuskihind_l%C3%A4bil%C3%B5ige.jpg",
        "alt": "지층과 퇴적 관련 사진 7",
        "credit": "Siim Roov · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tootuskihind_l%C3%A4bil%C3%B5ige.jpg"
      }
    ]
  },
  "bones-muscles": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/14/Human-Skeleton.jpg",
      "alt": "뼈와 근육 관련 사진 1",
      "credit": "Sklmsta · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Human-Skeleton.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/14/Human-Skeleton.jpg",
        "alt": "뼈와 근육 관련 사진 1",
        "credit": "Sklmsta · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Human-Skeleton.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Yorkshire_Museum_-_skeleton_of_a_wealthy_woman_1.jpg/960px-Yorkshire_Museum_-_skeleton_of_a_wealthy_woman_1.jpg",
        "alt": "뼈와 근육 관련 사진 2",
        "credit": "Photograph by Mike Peel (www.mikepeel.net). · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Yorkshire_Museum_-_skeleton_of_a_wealthy_woman_1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Vesalius_Fabrica_p163.jpg/960px-Vesalius_Fabrica_p163.jpg",
        "alt": "뼈와 근육 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vesalius_Fabrica_p163.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Blausen_0801_SkeletalMuscle.png/960px-Blausen_0801_SkeletalMuscle.png",
        "alt": "뼈와 근육 관련 사진 4",
        "credit": "BruceBlaus. When using this image in external sources it can · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blausen_0801_SkeletalMuscle.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Muscles_anterior_labeled.png/960px-Muscles_anterior_labeled.png",
        "alt": "뼈와 근육 관련 사진 5",
        "credit": "Mikael Häggström. When using this image in external works, i · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Muscles_anterior_labeled.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Muscle_posterior_labeled.png/960px-Muscle_posterior_labeled.png",
        "alt": "뼈와 근육 관련 사진 6",
        "credit": "Mikael Häggström. When using this image in external works, i · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Muscle_posterior_labeled.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Multinuclear_muscle_fiber_cells_and_some_associated_mononuclear_cells.jpg/960px-Multinuclear_muscle_fiber_cells_and_some_associated_mononuclear_cells.jpg",
        "alt": "뼈와 근육 관련 사진 7",
        "credit": "MethylC5 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Multinuclear_muscle_fiber_cells_and_some_associated_mononuclear_cells.jpg"
      }
    ]
  },
  "plant-organs": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/29/Plant_nodes_c.jpg",
      "alt": "뿌리·줄기·잎 관련 사진 1",
      "credit": "Knulclunk at English Wikipedia · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Plant_nodes_c.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/29/Plant_nodes_c.jpg",
        "alt": "뿌리·줄기·잎 관련 사진 1",
        "credit": "Knulclunk at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plant_nodes_c.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Polygonum_amphibium_%284973671699%29.jpg/960px-Polygonum_amphibium_%284973671699%29.jpg",
        "alt": "뿌리·줄기·잎 관련 사진 2",
        "credit": "Matt Lavin from Bozeman, Montana, USA · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Polygonum_amphibium_(4973671699).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Translocation_from_the_source_to_the_sink_within_the_phloem.svg/960px-Translocation_from_the_source_to_the_sink_within_the_phloem.svg.png",
        "alt": "뿌리·줄기·잎 관련 사진 3",
        "credit": "Alyssa Pham · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Translocation_from_the_source_to_the_sink_within_the_phloem.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Illustration_of_various_types_of_plant_stems.png/960px-Illustration_of_various_types_of_plant_stems.png",
        "alt": "뿌리·줄기·잎 관련 사진 4",
        "credit": "Munajad.MH · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Illustration_of_various_types_of_plant_stems.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Senecio_angulatus_stems.jpg/960px-Senecio_angulatus_stems.jpg",
        "alt": "뿌리·줄기·잎 관련 사진 5",
        "credit": "Zroota · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Senecio_angulatus_stems.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Cucurbita_maxima_Zapallo_Plomo_semiller%C3%ADa_Costanzi_-_vine_detail_decumbent_shoot_and_tendril.jpg/960px-Cucurbita_maxima_Zapallo_Plomo_semiller%C3%ADa_Costanzi_-_vine_detail_decumbent_shoot_and_tendril.jpg",
        "alt": "뿌리·줄기·잎 관련 사진 6",
        "credit": "RoRo · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cucurbita_maxima_Zapallo_Plomo_semiller%C3%ADa_Costanzi_-_vine_detail_decumbent_shoot_and_tendril.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Labeledstemforposter_copy_new.jpg/960px-Labeledstemforposter_copy_new.jpg",
        "alt": "뿌리·줄기·잎 관련 사진 7",
        "credit": "derivative work: Curtis Clark (talk) Labeledstemforposter_co · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Labeledstemforposter_copy_new.jpg"
      }
    ]
  },
  "solar-system": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Solar_System_True_Color_EN.png/960px-Solar_System_True_Color_EN.png",
      "alt": "태양계 관련 사진 1",
      "credit": "Omarius257 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Solar_System_True_Color_EN.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Solar_System_True_Color_EN.png/960px-Solar_System_True_Color_EN.png",
        "alt": "태양계 관련 사진 1",
        "credit": "Omarius257 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Solar_System_True_Color_EN.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Soot-line1.jpg/960px-Soot-line1.jpg",
        "alt": "태양계 관련 사진 2",
        "credit": "NASA/JPL-Caltech edited by Invader Xan · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soot-line1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Sun_red_giant.svg/960px-Sun_red_giant.svg.png",
        "alt": "태양계 관련 사진 3",
        "credit": "Oona Räisänen (User:Mysid), User:Mrsanitazier. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sun_red_giant.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Plane_of_Ecliptic.jpg",
        "alt": "태양계 관련 사진 4",
        "credit": "The Clementine Project, commissioned by NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plane_of_Ecliptic.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Orbital_distances_in_the_solar_system_linear_scale.png",
        "alt": "태양계 관련 사진 5",
        "credit": "Pablo Carlos Budassi · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Orbital_distances_in_the_solar_system_linear_scale.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/PIA21424_-_The_TRAPPIST-1_Habitable_Zone.jpg/960px-PIA21424_-_The_TRAPPIST-1_Habitable_Zone.jpg",
        "alt": "태양계 관련 사진 6",
        "credit": "NASA/JPL-Caltech · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PIA21424_-_The_TRAPPIST-1_Habitable_Zone.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Diagram_of_different_habitable_zone_regions_by_Chester_Harman.jpg/960px-Diagram_of_different_habitable_zone_regions_by_Chester_Harman.jpg",
        "alt": "태양계 관련 사진 7",
        "credit": "Chester Harman · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diagram_of_different_habitable_zone_regions_by_Chester_Harman.jpg"
      }
    ]
  },
  "periodic-table": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Colour_18-col_PT_with_labels.svg/960px-Colour_18-col_PT_with_labels.svg.png",
      "alt": "주기율표 관련 사진 1",
      "credit": "Lekritz · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Colour_18-col_PT_with_labels.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Colour_18-col_PT_with_labels.svg/960px-Colour_18-col_PT_with_labels.svg.png",
        "alt": "주기율표 관련 사진 1",
        "credit": "Lekritz · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Colour_18-col_PT_with_labels.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Simple_Periodic_Table_Chart-blocks.svg/960px-Simple_Periodic_Table_Chart-blocks.svg.png",
        "alt": "주기율표 관련 사진 2",
        "credit": "Double sharp, Own work based on: Simple Periodic Table Chart · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simple_Periodic_Table_Chart-blocks.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Atomic-orbital-clouds_spdf_m0.png/960px-Atomic-orbital-clouds_spdf_m0.png",
        "alt": "주기율표 관련 사진 3",
        "credit": "Geek3 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atomic-orbital-clouds_spdf_m0.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Aufbau_Principle-en.svg/960px-Aufbau_Principle-en.svg.png",
        "alt": "주기율표 관련 사진 4",
        "credit": "Д.Ильин: vectorization · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aufbau_Principle-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Pouring_liquid_mercury_bionerd.jpg/960px-Pouring_liquid_mercury_bionerd.jpg",
        "alt": "주기율표 관련 사진 5",
        "credit": "Bionerd · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pouring_liquid_mercury_bionerd.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/First_Ionization_Energy_blocks.svg/960px-First_Ionization_Energy_blocks.svg.png",
        "alt": "주기율표 관련 사진 6",
        "credit": "Double sharp · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:First_Ionization_Energy_blocks.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Electron_affinity_of_the_elements.svg/960px-Electron_affinity_of_the_elements.svg.png",
        "alt": "주기율표 관련 사진 7",
        "credit": "Agung Karjono · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electron_affinity_of_the_elements.svg"
      }
    ]
  },
  "newton-laws": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Four-ball_carom_billiard_balls.jpg/960px-Four-ball_carom_billiard_balls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "뉴턴의 운동 법칙 대표 사진",
      "credit": "Countakeshi · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Four-ball_carom_billiard_balls.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Four-ball_carom_billiard_balls.jpg/960px-Four-ball_carom_billiard_balls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "뉴턴의 운동 법칙 대표 사진",
        "credit": "Countakeshi · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Four-ball_carom_billiard_balls.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Skylab_and_Earth_Limb_-_GPN-2000-001055.jpg/960px-Skylab_and_Earth_Limb_-_GPN-2000-001055.jpg",
        "alt": "뉴턴의 운동 법칙 관련 사진 1",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Skylab_and_Earth_Limb_-_GPN-2000-001055.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Free_body1.3.svg/960px-Free_body1.3.svg.png",
        "alt": "뉴턴의 운동 법칙 관련 사진 2",
        "credit": "Jer S · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Free_body1.3.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Iridium-1_Launch_%2832312419215%29.jpg/960px-Iridium-1_Launch_%2832312419215%29.jpg",
        "alt": "뉴턴의 운동 법칙 관련 사진 3",
        "credit": "SpaceX · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Iridium-1_Launch_(32312419215).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Bouncing_ball_strobe_edit.jpg/960px-Bouncing_ball_strobe_edit.jpg",
        "alt": "뉴턴의 운동 법칙 관련 사진 4",
        "credit": "MichaelMaggs Edit by Richard Bartz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bouncing_ball_strobe_edit.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Space_Shuttle_Atlantis_launches_from_KSC_on_STS-132_side_view.jpg/960px-Space_Shuttle_Atlantis_launches_from_KSC_on_STS-132_side_view.jpg",
        "alt": "뉴턴의 운동 법칙 관련 사진 5",
        "credit": "NASA/Tony Gray and Tom Farrar · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Space_Shuttle_Atlantis_launches_from_KSC_on_STS-132_side_view.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Newtonssailboat.jpg",
        "alt": "뉴턴의 운동 법칙 관련 사진 6",
        "credit": "I AM NEFERTITI · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Newtonssailboat.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Masocentro1.jpg/960px-Masocentro1.jpg",
        "alt": "뉴턴의 운동 법칙 관련 사진 7",
        "credit": "Walber · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Masocentro1.jpg"
      }
    ]
  },
  "work-energy": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Force-distance-diagram.svg/960px-Force-distance-diagram.svg.png",
      "alt": "일과 에너지 관련 사진 2",
      "credit": "MartinThoma · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Force-distance-diagram.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Force-distance-diagram.svg/960px-Force-distance-diagram.svg.png",
        "alt": "일과 에너지 관련 사진 2",
        "credit": "MartinThoma · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Force-distance-diagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Work_on_lever_arm.svg/960px-Work_on_lever_arm.svg.png",
        "alt": "일과 에너지 관련 사진 3",
        "credit": "Д.Ильин: vectorization · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Work_on_lever_arm.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/LotusType119B.jpg/960px-LotusType119B.jpg",
        "alt": "일과 에너지 관련 사진 4",
        "credit": "Brian Snelson · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LotusType119B.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/59/Campeonato_de_carrinhos_de_rolim%C3%A3_em_Campos_Novos_SC.jpg",
        "alt": "일과 에너지 관련 사진 5",
        "credit": "Éliton Torri from Campos Novos, SC, Brasil · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Campeonato_de_carrinhos_de_rolim%C3%A3_em_Campos_Novos_SC.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cc/R_%3D_geo_Re_2012-10-08_1809.png",
        "alt": "일과 에너지 관련 사진 6",
        "credit": "Lookang many thanks to author of original simulation = Todd  · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:R_%3D_geo_Re_2012-10-08_1809.png"
      }
    ]
  },
  "genetics-mendel": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Dominant-recessive_inheritance_-_flowers_of_pea_plants.png/960px-Dominant-recessive_inheritance_-_flowers_of_pea_plants.png",
      "alt": "유전의 기본 관련 사진 1",
      "credit": "Sciencia58 · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Dominant-recessive_inheritance_-_flowers_of_pea_plants.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Dominant-recessive_inheritance_-_flowers_of_pea_plants.png/960px-Dominant-recessive_inheritance_-_flowers_of_pea_plants.png",
        "alt": "유전의 기본 관련 사진 1",
        "credit": "Sciencia58 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dominant-recessive_inheritance_-_flowers_of_pea_plants.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Gregor_Mendel_-_characteristics_of_pea_plants_-_english.png/960px-Gregor_Mendel_-_characteristics_of_pea_plants_-_english.png",
        "alt": "유전의 기본 관련 사진 3",
        "credit": "LadyofHats, reworked by Sciencia58 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gregor_Mendel_-_characteristics_of_pea_plants_-_english.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Mendel-flowers.jpg/960px-Mendel-flowers.jpg",
        "alt": "유전의 기본 관련 사진 4",
        "credit": "Photograph by S. Metzing-Blau, Germany · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mendel-flowers.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Dominant-recessive_inheritance_P_-_F1_-_F2.png/960px-Dominant-recessive_inheritance_P_-_F1_-_F2.png",
        "alt": "유전의 기본 관련 사진 5",
        "credit": "Sciencia58 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dominant-recessive_inheritance_P_-_F1_-_F2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Intermediate_inheritance_P_-_F1_-_F2.png/960px-Intermediate_inheritance_P_-_F1_-_F2.png",
        "alt": "유전의 기본 관련 사진 6",
        "credit": "Sciencia58 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Intermediate_inheritance_P_-_F1_-_F2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Punnett_square_mendel_flowers.svg/960px-Punnett_square_mendel_flowers.svg.png",
        "alt": "유전의 기본 관련 사진 7",
        "credit": "Madprime · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Punnett_square_mendel_flowers.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Blauwschokker_Kapucijner_rijserwt_bloem_Pisum_sativum.jpg/960px-Blauwschokker_Kapucijner_rijserwt_bloem_Pisum_sativum.jpg",
        "alt": "유전의 기본 관련 사진 7",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blauwschokker_Kapucijner_rijserwt_bloem_Pisum_sativum.jpg"
      }
    ]
  },
  "stimulus-response": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Improved_General_Reflex_Diagram.png/960px-Improved_General_Reflex_Diagram.png",
      "alt": "자극과 반응 관련 사진 1",
      "credit": "F4at96 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Improved_General_Reflex_Diagram.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Improved_General_Reflex_Diagram.png/960px-Improved_General_Reflex_Diagram.png",
        "alt": "자극과 반응 관련 사진 1",
        "credit": "F4at96 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Improved_General_Reflex_Diagram.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/Greifreflex.JPG",
        "alt": "자극과 반응 관련 사진 2",
        "credit": "User:Mattes · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Greifreflex.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Pu%C4%89i_%2855026762933%29.jpg/960px-Pu%C4%89i_%2855026762933%29.jpg",
        "alt": "자극과 반응 관련 사진 3",
        "credit": "Christian Ursilva from Copenhagen, Denmark · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pu%C4%89i_(55026762933).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Demonstration_of_reflex_reversal.svg/960px-Demonstration_of_reflex_reversal.svg.png",
        "alt": "자극과 반응 관련 사진 4",
        "credit": "Lambdaloop · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Demonstration_of_reflex_reversal.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/TE-Nervous_system_diagram.svg/960px-TE-Nervous_system_diagram.svg.png",
        "alt": "자극과 반응 관련 사진 5",
        "credit": "Unknown · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:TE-Nervous_system_diagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Autonomic_and_Somatic_Nervous_System.png/960px-Autonomic_and_Somatic_Nervous_System.png",
        "alt": "자극과 반응 관련 사진 6",
        "credit": "Christinelmiller · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Autonomic_and_Somatic_Nervous_System.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Neuron.svg/960px-Neuron.svg.png",
        "alt": "자극과 반응 관련 사진 7",
        "credit": "User:Dhp1080 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Neuron.svg"
      }
    ]
  },
  "reaction-stoichiometry": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Combustion_reaction_of_methane.jpg/960px-Combustion_reaction_of_methane.jpg",
      "alt": "화학 반응의 규칙성 관련 사진 1",
      "credit": "Jynto Robert A. Rohde Jacek FH Jynto · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Combustion_reaction_of_methane.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Combustion_reaction_of_methane.jpg/960px-Combustion_reaction_of_methane.jpg",
        "alt": "화학 반응의 규칙성 관련 사진 1",
        "credit": "Jynto Robert A. Rohde Jacek FH Jynto · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Combustion_reaction_of_methane.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/ThermiteReaction.jpg/960px-ThermiteReaction.jpg",
        "alt": "화학 반응의 규칙성 관련 사진 4",
        "credit": "User:Nikthestunned (Wikipedia) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ThermiteReaction.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Baeyer-Villiger-Oxidation-V1.svg/960px-Baeyer-Villiger-Oxidation-V1.svg.png",
        "alt": "화학 반응의 규칙성 관련 사진 6",
        "credit": "Faynara · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Baeyer-Villiger-Oxidation-V1.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Azobenzene_isomerization_de.svg/960px-Azobenzene_isomerization_de.svg.png",
        "alt": "화학 반응의 규칙성 관련 사진 7",
        "credit": "Yikrazuul · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Azobenzene_isomerization_de.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Cope_Rearrangement_Scheme.png",
        "alt": "화학 반응의 규칙성 관련 사진 5",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cope_Rearrangement_Scheme.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/SN2_reaction_mechanism.png/960px-SN2_reaction_mechanism.png",
        "alt": "화학 반응의 규칙성 관련 사진 6",
        "credit": "Calvero. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SN2_reaction_mechanism.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/SN1_reaction_mechanism.png/960px-SN1_reaction_mechanism.png",
        "alt": "화학 반응의 규칙성 관련 사진 7",
        "credit": "Calvero. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SN1_reaction_mechanism.png"
      }
    ]
  },
  "ocean-circulation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Corrientes-oceanicas.png/960px-Corrientes-oceanicas.png",
      "alt": "해수의 순환 관련 사진 1",
      "credit": "Dr. Michael Pidwirny (see http://www.physicalgeography.net) · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Corrientes-oceanicas.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Corrientes-oceanicas.png/960px-Corrientes-oceanicas.png",
        "alt": "해수의 순환 관련 사진 1",
        "credit": "Dr. Michael Pidwirny (see http://www.physicalgeography.net) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Corrientes-oceanicas.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/CSIRO_ScienceImage_11128_The_bathymetry_of_the_Kerguelen_Plateau_in_the_Southern_Ocean_governs_the_course_of_the_new_current_part_of_the_global_network_of_ocean_currents.jpg/960px-thumbnail.jpg",
        "alt": "해수의 순환 관련 사진 2",
        "credit": "division, CSIRO · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_11128_The_bathymetry_of_the_Kerguelen_Plateau_in_the_Southern_Ocean_governs_the_course_of_the_new_current_part_of_the_global_network_of_ocean_currents.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Meddes-20060320-browse.jpg",
        "alt": "해수의 순환 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Meddes-20060320-browse.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Marine_microplankton.jpg/960px-Marine_microplankton.jpg",
        "alt": "해수의 순환 관련 사진 4",
        "credit": "Jay Nadeau, Chris Lindensmith, Jody W. Deming, Vicente I. Fe · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Marine_microplankton.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/Fig_1.4.1_Atmospheric_circulation_cells%2C_dominant_wind_directions.png",
        "alt": "해수의 순환 관련 사진 5",
        "credit": "University of Exeter · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fig_1.4.1_Atmospheric_circulation_cells,_dominant_wind_directions.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Ocean_currents_1943_%28borderless%293.png/960px-Ocean_currents_1943_%28borderless%293.png",
        "alt": "해수의 순환 관련 사진 7",
        "credit": "US army · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ocean_currents_1943_(borderless)3.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Recording_Current_Meter.jpg",
        "alt": "해수의 순환 관련 사진 7",
        "credit": "Rémi Kaupp · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Recording_Current_Meter.jpg"
      }
    ]
  },
  "star-universe": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Stars_01_%28MK%29.jpg/960px-Stars_01_%28MK%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "별과 우주 대표 사진",
      "credit": "Mathias Krumbholz · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Stars_01_(MK).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Stars_01_%28MK%29.jpg/960px-Stars_01_%28MK%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "별과 우주 대표 사진",
        "credit": "Mathias Krumbholz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stars_01_(MK).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/The_Sun_in_white_light.jpg/960px-The_Sun_in_white_light.jpg",
        "alt": "별과 우주 관련 사진 1",
        "credit": "Matúš Motlo · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_Sun_in_white_light.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Starsinthesky.jpg/960px-Starsinthesky.jpg",
        "alt": "별과 우주 관련 사진 2",
        "credit": "European Space Agency (ESA/Hubble). Credit ESA/Hubble in any · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Starsinthesky.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Dibuix_de_Leo.png",
        "alt": "별과 우주 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dibuix_de_Leo.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/%D0%A1%D0%B2%D0%B5%D1%82_%D0%BE%D1%82_%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%D0%BD%D0%B8_-_panoramio.jpg/960px-%D0%A1%D0%B2%D0%B5%D1%82_%D0%BE%D1%82_%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%D0%BD%D0%B8_-_panoramio.jpg",
        "alt": "별과 우주 관련 사진 4",
        "credit": "Alexey Elfimov · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B2%D0%B5%D1%82_%D0%BE%D1%82_%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%D0%BD%D0%B8_-_panoramio.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Milky_Way_IR_Spitzer.jpg/960px-Milky_Way_IR_Spitzer.jpg",
        "alt": "별과 우주 관련 사진 5",
        "credit": "Credit: NASA/JPL-Caltech/S. Stolovy (Spitzer Science Center/ · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Milky_Way_IR_Spitzer.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Star_life_cycles_red_dwarf_en.svg/960px-Star_life_cycles_red_dwarf_en.svg.png",
        "alt": "별과 우주 관련 사진 6",
        "credit": "cmglee, NASA Goddard Space Flight Center · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Star_life_cycles_red_dwarf_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/A_Comparison_of_Star_Sizes.jpg/960px-A_Comparison_of_Star_Sizes.jpg",
        "alt": "별과 우주 관련 사진 7",
        "credit": "NASA, ESA and A. Feild (STScI) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_Comparison_of_Star_Sizes.jpg"
      }
    ]
  },
  "heat-equilibrium": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Thermal_equilibrium_in_closed_system.png",
      "alt": "열평형 관련 사진 1",
      "credit": "Kku · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Thermal_equilibrium_in_closed_system.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Thermal_equilibrium_in_closed_system.png",
        "alt": "열평형 관련 사진 1",
        "credit": "Kku · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thermal_equilibrium_in_closed_system.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Glowing_metal.jpg/960px-Glowing_metal.jpg",
        "alt": "열평형 관련 사진 2",
        "credit": "alex lines from brooklyn, usa · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Glowing_metal.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Carnot_heat_engine_2.svg/960px-Carnot_heat_engine_2.svg.png",
        "alt": "열평형 관련 사진 3",
        "credit": "Eric Gaba (Sting - fr:Sting) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carnot_heat_engine_2.svg"
      }
    ]
  },
  "force-equilibrium": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/WeightNormal.svg/960px-WeightNormal.svg.png",
      "alt": "힘의 평형 관련 사진 1",
      "credit": "Mog_peso.jpg: Algarabia derivative work: kismalac · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:WeightNormal.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/WeightNormal.svg/960px-WeightNormal.svg.png",
        "alt": "힘의 평형 관련 사진 1",
        "credit": "Mog_peso.jpg: Algarabia derivative work: kismalac · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:WeightNormal.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Diagram_of_a_ball_placed_in_an_unstable_equilibrium.svg/960px-Diagram_of_a_ball_placed_in_an_unstable_equilibrium.svg.png",
        "alt": "힘의 평형 관련 사진 2",
        "credit": "OrdinaryArtery · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diagram_of_a_ball_placed_in_an_unstable_equilibrium.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Diagram_of_a_ball_placed_in_a_stable_equilibrium.svg/960px-Diagram_of_a_ball_placed_in_a_stable_equilibrium.svg.png",
        "alt": "힘의 평형 관련 사진 3",
        "credit": "OrdinaryArtery · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diagram_of_a_ball_placed_in_a_stable_equilibrium.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Ship_stability.svg/960px-Ship_stability.svg.png",
        "alt": "힘의 평형 관련 사진 4",
        "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ship_stability.svg"
      }
    ]
  },
  "electromagnetic-induction": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Induction_experiment.png",
      "alt": "전자기 유도 관련 사진 1",
      "credit": "J. Lambert · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Induction_experiment.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Induction_experiment.png",
        "alt": "전자기 유도 관련 사진 1",
        "credit": "J. Lambert · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Induction_experiment.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Faraday_emf_experiment.svg/960px-Faraday_emf_experiment.svg.png",
        "alt": "전자기 유도 관련 사진 2",
        "credit": "Eviatar Bach · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Faraday_emf_experiment.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Solenoid-1.png/960px-Solenoid-1.png",
        "alt": "전자기 유도 관련 사진 3",
        "credit": "Zureks · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Solenoid-1.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/VFPt_Solenoid_correct2.svg/960px-VFPt_Solenoid_correct2.svg.png",
        "alt": "전자기 유도 관련 사진 4",
        "credit": "Geek3 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VFPt_Solenoid_correct2.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/Spindle.PNG",
        "alt": "전자기 유도 관련 사진 5",
        "credit": "Brews_ohare · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spindle.PNG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Current_Clamp.jpg",
        "alt": "전자기 유도 관련 사진 6",
        "credit": "Headbomb (original C_J_Cowie) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Current_Clamp.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Hawkins_Electrical_Guide_-_Figure_292_-_Eddy_currents_in_a_solid_armature.jpg/960px-Hawkins_Electrical_Guide_-_Figure_292_-_Eddy_currents_in_a_solid_armature.jpg",
        "alt": "전자기 유도 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hawkins_Electrical_Guide_-_Figure_292_-_Eddy_currents_in_a_solid_armature.jpg"
      }
    ]
  },
  "energy-conservation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Loop_Coaster_MOMOnGA_helix_-_Yomiuriland.jpg/960px-Loop_Coaster_MOMOnGA_helix_-_Yomiuriland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "역학적 에너지 보존 대표 사진",
      "credit": "Jeremy Thompson · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Loop_Coaster_MOMOnGA_helix_-_Yomiuriland.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Loop_Coaster_MOMOnGA_helix_-_Yomiuriland.jpg/960px-Loop_Coaster_MOMOnGA_helix_-_Yomiuriland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "역학적 에너지 보존 대표 사진",
        "credit": "Jeremy Thompson · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Loop_Coaster_MOMOnGA_helix_-_Yomiuriland.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Joule%27s_Apparatus_%28Harper%27s_Scan%29.png/960px-Joule%27s_Apparatus_%28Harper%27s_Scan%29.png",
        "alt": "역학적 에너지 보존 관련 사진 6",
        "credit": "Jacob Abbott · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Joule%27s_Apparatus_(Harper%27s_Scan).png"
      }
    ]
  },
  "chemical-equilibrium": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Al_hydrolysis.svg/960px-Al_hydrolysis.svg.png",
      "alt": "화학 평형 관련 사진 1",
      "credit": "Krishnavedala · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Al_hydrolysis.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Al_hydrolysis.svg/960px-Al_hydrolysis.svg.png",
        "alt": "화학 평형 관련 사진 1",
        "credit": "Krishnavedala · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Al_hydrolysis.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/NO2-N2O4.jpg",
        "alt": "화학 평형 관련 사진 2",
        "credit": "en:User:Greenhorn1 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NO2-N2O4.jpg"
      }
    ]
  },
  "redox-battery": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Galvanic_cell_with_no_cation_flow.svg/960px-Galvanic_cell_with_no_cation_flow.svg.png",
      "alt": "산화환원과 전지 관련 사진 1",
      "credit": "Original: Ohiostandard Vector: AntiCompositeNumber · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Galvanic_cell_with_no_cation_flow.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Galvanic_cell_with_no_cation_flow.svg/960px-Galvanic_cell_with_no_cation_flow.svg.png",
        "alt": "산화환원과 전지 관련 사진 1",
        "credit": "Original: Ohiostandard Vector: AntiCompositeNumber · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Galvanic_cell_with_no_cation_flow.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Galvanic_cell_labeled.svg/960px-Galvanic_cell_labeled.svg.png",
        "alt": "산화환원과 전지 관련 사진 2",
        "credit": "Rehua · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Galvanic_cell_labeled.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Redox_example.svg/960px-Redox_example.svg.png",
        "alt": "산화환원과 전지 관련 사진 3",
        "credit": "Cmglee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Redox_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/GHS-pictogram-rondflam.svg/960px-GHS-pictogram-rondflam.svg.png",
        "alt": "산화환원과 전지 관련 사진 4",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GHS-pictogram-rondflam.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Rust_screw.jpg/960px-Rust_screw.jpg",
        "alt": "산화환원과 전지 관련 사진 5",
        "credit": "User:Paulnasca · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rust_screw.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/PyOx.JPG/960px-PyOx.JPG",
        "alt": "산화환원과 전지 관련 사진 6",
        "credit": "Matt Affolter (QFL247) (talk) (Transferred by Citypeek/Origi · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PyOx.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Extremely_overripe_banana.jpg/960px-Extremely_overripe_banana.jpg",
        "alt": "산화환원과 전지 관련 사진 7",
        "credit": "Park taeho · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Extremely_overripe_banana.jpg"
      }
    ]
  },
  "dna-replication": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/DNA_replication_split.svg/960px-DNA_replication_split.svg.png",
      "alt": "DNA 복제 관련 사진 1",
      "credit": "Madprime · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:DNA_replication_split.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/DNA_replication_split.svg/960px-DNA_replication_split.svg.png",
        "alt": "DNA 복제 관련 사진 1",
        "credit": "Madprime · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_replication_split.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png/960px-DNA_Structure%2BKey%2BLabelled.pn_NoBB.png",
        "alt": "DNA 복제 관련 사진 2",
        "credit": "Zephyris · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_Structure%2BKey%2BLabelled.pn_NoBB.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/DNA_polymerase.svg/960px-DNA_polymerase.svg.png",
        "alt": "DNA 복제 관련 사진 3",
        "credit": "Madprime · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_polymerase.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Asymmetry_in_the_synthesis_of_leading_and_lagging_strands.svg/960px-Asymmetry_in_the_synthesis_of_leading_and_lagging_strands.svg.png",
        "alt": "DNA 복제 관련 사진 4",
        "credit": "David O Morgan · Attribution · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Asymmetry_in_the_synthesis_of_leading_and_lagging_strands.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Steps_in_DNA_synthesis.svg/960px-Steps_in_DNA_synthesis.svg.png",
        "alt": "DNA 복제 관련 사진 5",
        "credit": "David O Morgan · Attribution · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Steps_in_DNA_synthesis.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Figure_Role_of_initiators_for_initiation_of_DNA_replication.png",
        "alt": "DNA 복제 관련 사진 6",
        "credit": "Emply shell China dry · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Figure_Role_of_initiators_for_initiation_of_DNA_replication.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/45/EukPreRC.jpg",
        "alt": "DNA 복제 관련 사진 7",
        "credit": "Lsanman · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EukPreRC.jpg"
      }
    ]
  },
  "big-bang": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/CMB_Timeline300_no_WMAP.jpg/960px-CMB_Timeline300_no_WMAP.jpg",
      "alt": "빅뱅과 우주 관련 사진 1",
      "credit": "NASA/WMAP Science Team · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:CMB_Timeline300_no_WMAP.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/CMB_Timeline300_no_WMAP.jpg/960px-CMB_Timeline300_no_WMAP.jpg",
        "alt": "빅뱅과 우주 관련 사진 1",
        "credit": "NASA/WMAP Science Team · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CMB_Timeline300_no_WMAP.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/WMAP_2012.png/960px-WMAP_2012.png",
        "alt": "빅뱅과 우주 관련 사진 2",
        "credit": "NASA / WMAP Science Team · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:WMAP_2012.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/UniverseComposition.svg/960px-UniverseComposition.svg.png",
        "alt": "빅뱅과 우주 관련 사진 3",
        "credit": "Aflafla1 translator: Manlleus (ca) WikiHelper1982 (French tr · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UniverseComposition.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/2MASS_LSS_chart-NEW_Nasa.jpg/960px-2MASS_LSS_chart-NEW_Nasa.jpg",
        "alt": "빅뱅과 우주 관련 사진 4",
        "credit": "IPAC/Caltech, by Thomas Jarrett · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2MASS_LSS_chart-NEW_Nasa.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Heic1401a-Abell2744-20140107.jpg/960px-Heic1401a-Abell2744-20140107.jpg",
        "alt": "빅뱅과 우주 관련 사진 5",
        "credit": "NASA, ESA, and J. Lotz, M. Mountain, A. Koekemoer, and the H · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Heic1401a-Abell2744-20140107.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/XDF-scale.jpg/960px-XDF-scale.jpg",
        "alt": "빅뱅과 우주 관련 사진 6",
        "credit": "NASA, ESA, and Z. Levay (STScI) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:XDF-scale.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/The_Hubble_eXtreme_Deep_Field.jpg/960px-The_Hubble_eXtreme_Deep_Field.jpg",
        "alt": "빅뱅과 우주 관련 사진 7",
        "credit": "NASA, ESA, G. Illingworth, D. Magee, and P. Oesch (Universit · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_Hubble_eXtreme_Deep_Field.jpg"
      }
    ]
  },
  "stellar-evolution": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg/960px-Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg.png",
      "alt": "별의 진화 관련 사진 1",
      "credit": "Carlos A. Bertulani · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg/960px-Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg.png",
        "alt": "별의 진화 관련 사진 1",
        "credit": "Carlos A. Bertulani · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Triangle_of_everything_-_Stellar_Evolution.png/960px-Triangle_of_everything_-_Stellar_Evolution.png",
        "alt": "별의 진화 관련 사진 2",
        "credit": "Avsa · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Triangle_of_everything_-_Stellar_Evolution.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Starlifesimple.png/960px-Starlifesimple.png",
        "alt": "별의 진화 관련 사진 3",
        "credit": "BedrockPerson · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Starlifesimple.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Stellar_evolution_L_vs_T.png",
        "alt": "별의 진화 관련 사진 4",
        "credit": "Illustration by contributor. · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stellar_evolution_L_vs_T.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Zams_and_tracks.png/960px-Zams_and_tracks.png",
        "alt": "별의 진화 관련 사진 5",
        "credit": "Lithopsian · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Zams_and_tracks.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/The_violent_youth_of_solar_proxies.jpg/960px-The_violent_youth_of_solar_proxies.jpg",
        "alt": "별의 진화 관련 사진 6",
        "credit": "IAU/E. Guinan · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_violent_youth_of_solar_proxies.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Star_types.svg/960px-Star_types.svg.png",
        "alt": "별의 진화 관련 사진 7",
        "credit": "Estrellatipos.png: The original uploader was Xenoforme at Sp · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Star_types.svg"
      }
    ]
  },
  "climate-change": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Change_in_Average_Temperature_With_Fahrenheit.svg/960px-Change_in_Average_Temperature_With_Fahrenheit.svg.png",
      "alt": "기후변화 관련 사진 1",
      "credit": "NASA’s Scientific Visualization Studio, Key and Title by upl · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Change_in_Average_Temperature_With_Fahrenheit.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Change_in_Average_Temperature_With_Fahrenheit.svg/960px-Change_in_Average_Temperature_With_Fahrenheit.svg.png",
        "alt": "기후변화 관련 사진 1",
        "credit": "NASA’s Scientific Visualization Studio, Key and Title by upl · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Change_in_Average_Temperature_With_Fahrenheit.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Global_Temperature_And_Forces_With_Fahrenheit.svg/960px-Global_Temperature_And_Forces_With_Fahrenheit.svg.png",
        "alt": "기후변화 관련 사진 2",
        "credit": "Efbrazil · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Global_Temperature_And_Forces_With_Fahrenheit.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Bobcat_Fire%2C_Los_Angeles%2C_San_Gabriel_Mountains.jpg/960px-Bobcat_Fire%2C_Los_Angeles%2C_San_Gabriel_Mountains.jpg",
        "alt": "기후변화 관련 사진 3",
        "credit": "Eddiem360 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bobcat_Fire,_Los_Angeles,_San_Gabriel_Mountains.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Bleached_colony_of_Acropora_coral.jpg/960px-Bleached_colony_of_Acropora_coral.jpg",
        "alt": "기후변화 관련 사진 4",
        "credit": "Vardhanjp · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bleached_colony_of_Acropora_coral.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/California_Drought_Dry_Lakebed_2009.jpg",
        "alt": "기후변화 관련 사진 5",
        "credit": "National Oceanic and Atmospheric Administration · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:California_Drought_Dry_Lakebed_2009.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Common_Era_Temperature.svg/960px-Common_Era_Temperature.svg.png",
        "alt": "기후변화 관련 사진 6",
        "credit": "Efbrazil · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Common_Era_Temperature.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/1951-_Percent_of_record_temperatures_that_are_cold_or_warm_records.svg/960px-1951-_Percent_of_record_temperatures_that_are_cold_or_warm_records.svg.png",
        "alt": "기후변화 관련 사진 7",
        "credit": "RCraig09 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1951-_Percent_of_record_temperatures_that_are_cold_or_warm_records.svg"
      }
    ]
  },
  "special-relativity": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/World_line.svg/960px-World_line.svg.png",
      "alt": "특수상대성 관련 사진 1",
      "credit": "SVG version: K. Aainsqatsi at en.wikipedia Original PNG vers · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:World_line.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/World_line.svg/960px-World_line.svg.png",
        "alt": "특수상대성 관련 사진 1",
        "credit": "SVG version: K. Aainsqatsi at en.wikipedia Original PNG vers · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_line.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Frames_of_reference_in_relative_motion.svg/960px-Frames_of_reference_in_relative_motion.svg.png",
        "alt": "특수상대성 관련 사진 3",
        "credit": "Krea · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Frames_of_reference_in_relative_motion.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Spacetime_diagram_development_A.svg/960px-Spacetime_diagram_development_A.svg.png",
        "alt": "특수상대성 관련 사진 4",
        "credit": "Prokaryotic Caspase Homolog · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spacetime_diagram_development_A.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Spacetime_diagram_development_B.svg/960px-Spacetime_diagram_development_B.svg.png",
        "alt": "특수상대성 관련 사진 5",
        "credit": "Prokaryotic Caspase Homolog · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spacetime_diagram_development_B.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Spacetime_diagram_development_C.svg/960px-Spacetime_diagram_development_C.svg.png",
        "alt": "특수상대성 관련 사진 6",
        "credit": "Prokaryotic Caspase Homolog · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spacetime_diagram_development_C.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Spacetime_diagram_development_D.svg/960px-Spacetime_diagram_development_D.svg.png",
        "alt": "특수상대성 관련 사진 7",
        "credit": "Prokaryotic Caspase Homolog · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spacetime_diagram_development_D.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Soyuz_TMA-1_at_the_ISS.jpg/960px-Soyuz_TMA-1_at_the_ISS.jpg",
        "alt": "특수상대성 관련 사진 7",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soyuz_TMA-1_at_the_ISS.jpg"
      }
    ]
  },
  "semiconductor-physics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/4-fach-NAND-C10.JPG/960px-4-fach-NAND-C10.JPG",
      "alt": "반도체 물리 관련 사진 1",
      "credit": "Dgarte · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:4-fach-NAND-C10.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/4-fach-NAND-C10.JPG/960px-4-fach-NAND-C10.JPG",
        "alt": "반도체 물리 관련 사진 1",
        "credit": "Dgarte · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:4-fach-NAND-C10.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Pn-junction-equilibrium.svg/960px-Pn-junction-equilibrium.svg.png",
        "alt": "반도체 물리 관련 사진 4",
        "credit": "TheNoise · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pn-junction-equilibrium.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Pn-junction-equilibrium-graphs.png/960px-Pn-junction-equilibrium-graphs.png",
        "alt": "반도체 물리 관련 사진 5",
        "credit": "en:User:TheNoise · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pn-junction-equilibrium-graphs.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/ShockleyQueisserFullCurve.svg/960px-ShockleyQueisserFullCurve.svg.png",
        "alt": "반도체 물리 관련 사진 6",
        "credit": "Sbyrnes321 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ShockleyQueisserFullCurve.svg"
      }
    ]
  },
  "mathematics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Ulam150_full.png/960px-Ulam150_full.png",
      "alt": "수학 관련 사진 2",
      "credit": "User:Aydolen · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ulam150_full.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Ulam150_full.png/960px-Ulam150_full.png",
        "alt": "수학 관련 사진 2",
        "credit": "User:Aydolen · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ulam150_full.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Triangles_%28spherical_geometry%29.jpg/960px-Triangles_%28spherical_geometry%29.jpg",
        "alt": "수학 관련 사진 3",
        "credit": "Lars H. Rohwedder, Sarregouset · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Triangles_(spherical_geometry).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Rubik%27s_cube.svg/960px-Rubik%27s_cube.svg.png",
        "alt": "수학 관련 사진 4",
        "credit": "This image was created by me, Booyabazooka · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rubik%27s_cube.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Markovkate_01.svg/960px-Markovkate_01.svg.png",
        "alt": "수학 관련 사진 5",
        "credit": "Joxemai4 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Markovkate_01.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Venn_A_intersect_B.svg/960px-Venn_A_intersect_B.svg.png",
        "alt": "수학 관련 사진 6",
        "credit": "Cepheus · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Venn_A_intersect_B.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Ybc7289-bw.jpg",
        "alt": "수학 관련 사진 7",
        "credit": "Bill Casselman · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ybc7289-bw.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/NautilusCutawayLogarithmicSpiral.jpg/960px-NautilusCutawayLogarithmicSpiral.jpg",
        "alt": "수학 관련 사진 7",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NautilusCutawayLogarithmicSpiral.jpg"
      }
    ]
  },
  "calculus": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Tangent_line_to_a_curve.svg/960px-Tangent_line_to_a_curve.svg.png",
      "alt": "미적분학 관련 사진 1",
      "credit": "Cristian Quinzacara · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Tangent_line_to_a_curve.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Tangent_line_to_a_curve.svg/960px-Tangent_line_to_a_curve.svg.png",
        "alt": "미적분학 관련 사진 1",
        "credit": "Cristian Quinzacara · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tangent_line_to_a_curve.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Integral_as_region_under_curve.svg/960px-Integral_as_region_under_curve.svg.png",
        "alt": "미적분학 관련 사진 2",
        "credit": "4C · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Integral_as_region_under_curve.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Ibn_al-Haytham_crop.jpg",
        "alt": "미적분학 관련 사진 3",
        "credit": "Adolph Boÿ, engraved by Jeremias Falck. Used as the frontisp · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ibn_al-Haytham_crop.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Tangent_to_a_curve.svg/960px-Tangent_to_a_curve.svg.png",
        "alt": "미적분학 관련 사진 5",
        "credit": "Jacj at English Wikipedia / Later versions were uploaded by  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tangent_to_a_curve.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Numerical_quadrature_4up.png/960px-Numerical_quadrature_4up.png",
        "alt": "미적분학 관련 사진 6",
        "credit": "KSmrq · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Numerical_quadrature_4up.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Integral_example.svg/960px-Integral_example.svg.png",
        "alt": "미적분학 관련 사진 7",
        "credit": "KSmrq · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Integral_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Improper_integral.svg/960px-Improper_integral.svg.png",
        "alt": "미적분학 관련 사진 7",
        "credit": "KSmrq · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Improper_integral.svg"
      }
    ]
  },
  "linear-algebra": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Linear_subspaces_with_shading.svg/960px-Linear_subspaces_with_shading.svg.png",
      "alt": "선형대수학 관련 사진 1",
      "credit": "Alksentrs at en.wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Linear_subspaces_with_shading.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Linear_subspaces_with_shading.svg/960px-Linear_subspaces_with_shading.svg.png",
        "alt": "선형대수학 관련 사진 1",
        "credit": "Alksentrs at en.wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linear_subspaces_with_shading.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Matrix_addition_qtl2.svg/960px-Matrix_addition_qtl2.svg.png",
        "alt": "선형대수학 관련 사진 2",
        "credit": "Quartl · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Matrix_addition_qtl2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/MatrixMultiplication.png/960px-MatrixMultiplication.png",
        "alt": "선형대수학 관련 사진 3",
        "credit": "Svjo · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MatrixMultiplication.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Area_parallellogram_as_determinant.svg/960px-Area_parallellogram_as_determinant.svg.png",
        "alt": "선형대수학 관련 사진 4",
        "credit": "Jitse Niesen · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Area_parallellogram_as_determinant.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/VerticalShear_m%3D1.25.svg/960px-VerticalShear_m%3D1.25.svg.png",
        "alt": "선형대수학 관련 사진 5",
        "credit": "RobHar · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VerticalShear_m%3D1.25.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Flip_map.svg/960px-Flip_map.svg.png",
        "alt": "선형대수학 관련 사진 6",
        "credit": "Jakob.scholbach · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Flip_map.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Squeeze_r%3D1.5.svg/960px-Squeeze_r%3D1.5.svg.png",
        "alt": "선형대수학 관련 사진 7",
        "credit": "RobHar · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Squeeze_r%3D1.5.svg"
      }
    ]
  },
  "real-analysis": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Attracteur_%C3%A9trange_de_Lorenz.png/960px-Attracteur_%C3%A9trange_de_Lorenz.png",
      "alt": "해석학 관련 사진 1",
      "credit": "Rogilbert · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Attracteur_%C3%A9trange_de_Lorenz.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Attracteur_%C3%A9trange_de_Lorenz.png/960px-Attracteur_%C3%A9trange_de_Lorenz.png",
        "alt": "해석학 관련 사진 1",
        "credit": "Rogilbert · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Attracteur_%C3%A9trange_de_Lorenz.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Archimedes_pi.svg/960px-Archimedes_pi.svg.png",
        "alt": "해석학 관련 사진 2",
        "credit": "Original: Fredrik Vector: Leszek Krupinski · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Archimedes_pi.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/Limit-at-infinity-graph.png",
        "alt": "해석학 관련 사진 3",
        "credit": "Ulrik Sverdrup at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Limit-at-infinity-graph.png"
      }
    ]
  },
  "abstract-algebra": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Rubik%27s_cube_v2.svg/960px-Rubik%27s_cube_v2.svg.png",
      "alt": "대수학 관련 사진 1",
      "credit": "User:Booyabazooka modified by User:Meph666 · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Rubik%27s_cube_v2.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Rubik%27s_cube_v2.svg/960px-Rubik%27s_cube_v2.svg.png",
        "alt": "대수학 관련 사진 1",
        "credit": "User:Booyabazooka modified by User:Meph666 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rubik%27s_cube_v2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Magma_to_group2.svg/960px-Magma_to_group2.svg.png",
        "alt": "대수학 관련 사진 2",
        "credit": "RupertMillard · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magma_to_group2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Cyclic_group.svg/960px-Cyclic_group.svg.png",
        "alt": "대수학 관련 사진 3",
        "credit": "Original: Jakob.scholbach Vector: Pbroks13 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cyclic_group.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Rubik%27s_cube.svg/960px-Rubik%27s_cube.svg.png",
        "alt": "대수학 관련 사진 4",
        "credit": "This image was created by me, Booyabazooka · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rubik%27s_cube.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Cayley_graph_of_F2.svg/960px-Cayley_graph_of_F2.svg.png",
        "alt": "대수학 관련 사진 5",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cayley_graph_of_F2.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Torus.png",
        "alt": "대수학 관련 사진 6",
        "credit": "Lucas Vieira · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Torus.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Caesar3.svg/960px-Caesar3.svg.png",
        "alt": "대수학 관련 사진 7",
        "credit": "Cepheus · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Caesar3.svg"
      }
    ]
  },
  "statistics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Standard_Normal_Distribution-en.svg/960px-Standard_Normal_Distribution-en.svg.png",
      "alt": "통계학 관련 사진 1",
      "credit": "Д.Ильин: vectorization · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Standard_Normal_Distribution-en.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Standard_Normal_Distribution-en.svg/960px-Standard_Normal_Distribution-en.svg.png",
        "alt": "통계학 관련 사진 1",
        "credit": "Д.Ильин: vectorization · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Standard_Normal_Distribution-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Iris_Pairs_Plot.svg/960px-Iris_Pairs_Plot.svg.png",
        "alt": "통계학 관련 사진 2",
        "credit": "D Wells · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Iris_Pairs_Plot.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Fisher_iris_versicolor_sepalwidth.svg/960px-Fisher_iris_versicolor_sepalwidth.svg.png",
        "alt": "통계학 관련 사진 3",
        "credit": "en:User:Qwfp (original); Pbroks13 (talk) (redraw) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fisher_iris_versicolor_sepalwidth.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Linear_least_squares%282%29.svg/960px-Linear_least_squares%282%29.svg.png",
        "alt": "통계학 관련 사진 4",
        "credit": "Sega sai · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linear_least_squares(2).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/P-value_in_statistical_significance_testing.svg/960px-P-value_in_statistical_significance_testing.svg.png",
        "alt": "통계학 관련 사진 5",
        "credit": "User:Repapetilto @ Wikipedia &amp; User:Chen-Pan Liao @ Wiki · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:P-value_in_statistical_significance_testing.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Gretl_screenshot.png/960px-Gretl_screenshot.png",
        "alt": "통계학 관련 사진 6",
        "credit": "Unknown · GPL · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gretl_screenshot.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Daisy_histogram.jpg",
        "alt": "통계학 관련 사진 7",
        "credit": "Alvesgaspar · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Daisy_histogram.jpg"
      }
    ]
  },
  "probability-theory": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Standard_deviation_diagram_micro.svg/960px-Standard_deviation_diagram_micro.svg.png",
      "alt": "확률론 관련 사진 1",
      "credit": "Ainali · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Standard_deviation_diagram_micro.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Standard_deviation_diagram_micro.svg/960px-Standard_deviation_diagram_micro.svg.png",
        "alt": "확률론 관련 사진 1",
        "credit": "Ainali · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Standard_deviation_diagram_micro.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/NYW-DK-Poisson%285%29.svg/960px-NYW-DK-Poisson%285%29.svg.png",
        "alt": "확률론 관련 사진 2",
        "credit": "Alvaro Vidal-Abarca · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NYW-DK-Poisson(5).svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Gaussian_distribution_2.jpg",
        "alt": "확률론 관련 사진 3",
        "credit": "Atakbi1 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gaussian_distribution_2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Combined_Cumulative_Distribution_Graphs.png/960px-Combined_Cumulative_Distribution_Graphs.png",
        "alt": "확률론 관련 사진 4",
        "credit": "ShristiV · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Combined_Cumulative_Distribution_Graphs.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Standard_deviation_diagram.svg/960px-Standard_deviation_diagram.svg.png",
        "alt": "확률론 관련 사진 5",
        "credit": "M. W. Toews · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Standard_deviation_diagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Dice_Distribution_%28bar%29.svg/960px-Dice_Distribution_%28bar%29.svg.png",
        "alt": "확률론 관련 사진 6",
        "credit": "Tim Stellmach · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dice_Distribution_(bar).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Discrete_probability_distrib.svg/960px-Discrete_probability_distrib.svg.png",
        "alt": "확률론 관련 사진 7",
        "credit": "Oleg Alexandrov · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Discrete_probability_distrib.svg"
      }
    ]
  },
  "regression-analysis": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Normdist_regression.png",
      "alt": "회귀분석 관련 사진 1",
      "credit": "Amatulic at English Wikipedia (same as Anachronist on Wikime · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Normdist_regression.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Normdist_regression.png",
        "alt": "회귀분석 관련 사진 1",
        "credit": "Amatulic at English Wikipedia (same as Anachronist on Wikime · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Normdist_regression.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Linear_regression.svg/960px-Linear_regression.svg.png",
        "alt": "회귀분석 관련 사진 2",
        "credit": "Sewaqu · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linear_regression.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/CurveWeightHeight.png/960px-CurveWeightHeight.png",
        "alt": "회귀분석 관련 사진 3",
        "credit": "Mathieu ROUAUD · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CurveWeightHeight.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Anscombe%27s_quartet_3.svg/960px-Anscombe%27s_quartet_3.svg.png",
        "alt": "회귀분석 관련 사진 4",
        "credit": "Anscombe.svg: Schutz (label using subscripts): Avenue · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Anscombe%27s_quartet_3.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Galton%27s_correlation_diagram_1875.jpg",
        "alt": "회귀분석 관련 사진 5",
        "credit": "Francis Galton · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Galton%27s_correlation_diagram_1875.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Thiel-Sen_estimator.svg/960px-Thiel-Sen_estimator.svg.png",
        "alt": "회귀분석 관련 사진 6",
        "credit": "David Eppstein · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thiel-Sen_estimator.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Scatter_diagram_for_quality_characteristic_XXX.svg/960px-Scatter_diagram_for_quality_characteristic_XXX.svg.png",
        "alt": "회귀분석 관련 사진 7",
        "credit": "DanielPenfield · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Scatter_diagram_for_quality_characteristic_XXX.svg"
      }
    ]
  },
  "experimental-design": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Response_surface_metodology.jpg/960px-Response_surface_metodology.jpg",
      "alt": "실험계획법 관련 사진 1",
      "credit": "Robiminer · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Response_surface_metodology.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Response_surface_metodology.jpg/960px-Response_surface_metodology.jpg",
        "alt": "실험계획법 관련 사진 1",
        "credit": "Robiminer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Response_surface_metodology.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/No_block_vs_block_chart.jpg/960px-No_block_vs_block_chart.jpg",
        "alt": "실험계획법 관련 사진 2",
        "credit": "JHK111 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:No_block_vs_block_chart.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Factorial_Design.svg/960px-Factorial_Design.svg.png",
        "alt": "실험계획법 관련 사진 3",
        "credit": "Nicoguaro · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Factorial_Design.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Balance_%C3%A0_tabac_1850.JPG",
        "alt": "실험계획법 관련 사진 4",
        "credit": "Photographie personnelle User:Poussin jean · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Balance_%C3%A0_tabac_1850.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c9/ANOVA_no_fit.png",
        "alt": "실험계획법 관련 사진 5",
        "credit": "Vanderlindenma · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ANOVA_no_fit.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/ANOVA_fair_fit.svg/960px-ANOVA_fair_fit.svg.png",
        "alt": "실험계획법 관련 사진 6",
        "credit": "Original: Vanderlindenma Vector: agkphysics · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ANOVA_fair_fit.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/ANOVA_very_good_fit.jpg/960px-ANOVA_very_good_fit.jpg",
        "alt": "실험계획법 관련 사진 7",
        "credit": "Vanderlindenma · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ANOVA_very_good_fit.jpg"
      }
    ]
  },
  "physics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Newton%27s_Cradle.jpg",
      "alt": "물리학 관련 사진 1",
      "credit": "AntHolnes · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Newton%27s_Cradle.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Newton%27s_Cradle.jpg",
        "alt": "물리학 관련 사진 1",
        "credit": "AntHolnes · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Newton%27s_Cradle.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Snowflake_%E2%80%93_Before_and_After_Melting_%28Composite%2C_but_with_square_reshaping%29.jpg",
        "alt": "물리학 관련 사진 2",
        "credit": "Original photographs: Mark Cassino; composite and square res · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Snowflake_%E2%80%93_Before_and_After_Melting_(Composite,_but_with_square_reshaping).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/Quadratic_Chladni_plate_square_cropped_version.jpg",
        "alt": "물리학 관련 사진 3",
        "credit": "High Contrast (https://commons.wikimedia.org/wiki/User:High_ · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Quadratic_Chladni_plate_square_cropped_version.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Virmalised_18.03.15_%284%29.jpg/960px-Virmalised_18.03.15_%284%29.jpg",
        "alt": "물리학 관련 사진 4",
        "credit": "Kristian Pikner · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Virmalised_18.03.15_(4).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Feynman_Diagram_-_Negative_Beta_Decay.png",
        "alt": "물리학 관련 사진 5",
        "credit": "Thymo · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Feynman_Diagram_-_Negative_Beta_Decay.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Doubleslitexperiment.svg/960px-Doubleslitexperiment.svg.png",
        "alt": "물리학 관련 사진 6",
        "credit": "Koantum, svg version by Trutz Behn · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Doubleslitexperiment.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Gravitational_lens_found_in_the_DESI_Legacy_Surveys_data_%28noirlab2104c%29.jpg/960px-Gravitational_lens_found_in_the_DESI_Legacy_Surveys_data_%28noirlab2104c%29.jpg",
        "alt": "물리학 관련 사진 7",
        "credit": "DESI Legacy Imaging Surveys/LBNL/DOE &amp; KPNO/CTIO/NOIRLab · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gravitational_lens_found_in_the_DESI_Legacy_Surveys_data_(noirlab2104c).jpg"
      }
    ]
  },
  "classical-mechanics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Tir_parab%C3%B2lic.svg/960px-Tir_parab%C3%B2lic.svg.png",
      "alt": "고전역학 관련 사진 1",
      "credit": "AntanO · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Tir_parab%C3%B2lic.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Tir_parab%C3%B2lic.svg/960px-Tir_parab%C3%B2lic.svg.png",
        "alt": "고전역학 관련 사진 1",
        "credit": "AntanO · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tir_parab%C3%B2lic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Lorentz_force_by_QorI_L_en.png/960px-Lorentz_force_by_QorI_L_en.png",
        "alt": "고전역학 관련 사진 2",
        "credit": "Qniemiec · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lorentz_force_by_QorI_L_en.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Modernphysicsfields_2.svg/960px-Modernphysicsfields_2.svg.png",
        "alt": "고전역학 관련 사진 3",
        "credit": "YassineMrabet · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Modernphysicsfields_2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Theory_of_impetus.svg/960px-Theory_of_impetus.svg.png",
        "alt": "고전역학 관련 사진 4",
        "credit": "Krishnavedala · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Theory_of_impetus.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/EastHanSeismograph.JPG",
        "alt": "고전역학 관련 사진 7",
        "credit": "en:user: Kowloonese · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EastHanSeismograph.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/48/Tidens_naturl%C3%A6re_fig22.png",
        "alt": "고전역학 관련 사진 6",
        "credit": "Morten Bisgaard · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tidens_naturl%C3%A6re_fig22.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Breaking_String.PNG",
        "alt": "고전역학 관련 사진 7",
        "credit": "Brews ohare · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Breaking_String.PNG"
      }
    ]
  },
  "electromagnetism": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/VFPt_Solenoid_correct2.svg/960px-VFPt_Solenoid_correct2.svg.png",
      "alt": "전자기학 관련 사진 1",
      "credit": "Geek3 · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:VFPt_Solenoid_correct2.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/VFPt_Solenoid_correct2.svg/960px-VFPt_Solenoid_correct2.svg.png",
        "alt": "전자기학 관련 사진 1",
        "credit": "Geek3 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VFPt_Solenoid_correct2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg/960px-Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg.png",
        "alt": "전자기학 관련 사진 2",
        "credit": "SVG by Indolences. Recoloring and ironing out some glitches  · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Plasma_globe_60th.jpg/960px-Plasma_globe_60th.jpg",
        "alt": "전자기학 관련 사진 3",
        "credit": "Colin · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plasma_globe_60th.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lorentz_force_particle.svg/960px-Lorentz_force_particle.svg.png",
        "alt": "전자기학 관련 사진 4",
        "credit": "Maschen · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lorentz_force_particle.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Cat_demonstrating_static_cling_with_styrofoam_peanuts.jpg",
        "alt": "전자기학 관련 사진 5",
        "credit": "Original image: Sean McGrath from Saint John, NB, Canada Der · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cat_demonstrating_static_cling_with_styrofoam_peanuts.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/A_Treatise_on_Electricity_and_Magnetism_Volume_2_003.jpg",
        "alt": "전자기학 관련 사진 6",
        "credit": "published by James Clerk Maxwell ( - Cambridge, 5 November 1 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_Treatise_on_Electricity_and_Magnetism_Volume_2_003.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cd/James_Clerk_Maxwell_Statue_Equations.jpg",
        "alt": "전자기학 관련 사진 7",
        "credit": "FF-UK · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:James_Clerk_Maxwell_Statue_Equations.jpg"
      }
    ]
  },
  "thermodynamics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Carnot_heat_engine_2.svg/960px-Carnot_heat_engine_2.svg.png",
      "alt": "열역학 관련 사진 1",
      "credit": "Eric Gaba (Sting - fr:Sting) · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Carnot_heat_engine_2.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Carnot_heat_engine_2.svg/960px-Carnot_heat_engine_2.svg.png",
        "alt": "열역학 관련 사진 1",
        "credit": "Eric Gaba (Sting - fr:Sting) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carnot_heat_engine_2.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Carnot_engine_%28hot_body_-_working_body_-_cold_body%29.jpg",
        "alt": "열역학 관련 사진 3",
        "credit": "Libb Thims (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carnot_engine_(hot_body_-_working_body_-_cold_body).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg/960px-Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg",
        "alt": "열역학 관련 사진 4",
        "credit": "Hinnerk R / Hinnerk Rümenapf · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/System_boundary.svg/960px-System_boundary.svg.png",
        "alt": "열역학 관련 사진 5",
        "credit": "Original: Wavesmikey / Vectorization: Stannered · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:System_boundary.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Heat_engine.png",
        "alt": "열역학 관련 사진 6",
        "credit": "Gonfer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Heat_engine.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Carnot_Efficiency.svg/960px-Carnot_Efficiency.svg.png",
        "alt": "열역학 관련 사진 7",
        "credit": "Krishnavedala · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carnot_Efficiency.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/First_law_open_system.svg/960px-First_law_open_system.svg.png",
        "alt": "열역학 관련 사진 7",
        "credit": "derivative work: Pbroks13 (talk) First_law_open_system.png:  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:First_law_open_system.svg"
      }
    ]
  },
  "quantum-mechanics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Hydrogen_Density_Plots.png/960px-Hydrogen_Density_Plots.png",
      "alt": "양자역학 관련 사진 1",
      "credit": "PoorLeno (talk) · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Hydrogen_Density_Plots.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Hydrogen_Density_Plots.png/960px-Hydrogen_Density_Plots.png",
        "alt": "양자역학 관련 사진 1",
        "credit": "PoorLeno (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hydrogen_Density_Plots.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Double-slit.svg/960px-Double-slit.svg.png",
        "alt": "양자역학 관련 사진 2",
        "credit": "Original: NekoJaNekoJa Vector: Johannes Kalliauer · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Double-slit.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/QuantumTunnel.svg/960px-QuantumTunnel.svg.png",
        "alt": "양자역학 관련 사진 3",
        "credit": "Cranberry; SVG reconstruction: PJ Geest. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:QuantumTunnel.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Atomic-orbital-clouds_spd_m0.png/960px-Atomic-orbital-clouds_spd_m0.png",
        "alt": "양자역학 관련 사진 4",
        "credit": "Geek3 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atomic-orbital-clouds_spd_m0.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Mach-Zehnder_interferometer.svg/960px-Mach-Zehnder_interferometer.svg.png",
        "alt": "양자역학 관련 사진 5",
        "credit": "Ansgar Hellwig · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mach-Zehnder_interferometer.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Schroedingers_cat_film.svg/960px-Schroedingers_cat_film.svg.png",
        "alt": "양자역학 관련 사진 6",
        "credit": "Christian Schirm · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schroedingers_cat_film.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Bohr_atom_model.svg/960px-Bohr_atom_model.svg.png",
        "alt": "양자역학 관련 사진 7",
        "credit": "JabberWok at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bohr_atom_model.svg"
      }
    ]
  },
  "optics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg/960px-Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg.png",
      "alt": "광학 관련 사진 1",
      "credit": "SVG by Indolences. Recoloring and ironing out some glitches  · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg/960px-Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg.png",
        "alt": "광학 관련 사진 1",
        "credit": "SVG by Indolences. Recoloring and ironing out some glitches  · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Reflection_and_refraction.svg/960px-Reflection_and_refraction.svg.png",
        "alt": "광학 관련 사진 2",
        "credit": "Epzcaw · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Reflection_and_refraction.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Snells_law.svg/960px-Snells_law.svg.png",
        "alt": "광학 관련 사진 3",
        "credit": "Cristan at English Wikipedia, Sawims at Dutch Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Snells_law.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Lens3b.svg/960px-Lens3b.svg.png",
        "alt": "광학 관련 사진 4",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lens3b.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Lens1.svg/960px-Lens1.svg.png",
        "alt": "광학 관련 사진 5",
        "credit": "DrBob at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lens1.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Thin_lens_images.svg/960px-Thin_lens_images.svg.png",
        "alt": "광학 관련 사진 6",
        "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thin_lens_images.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Dieselrainbow.jpg/960px-Dieselrainbow.jpg",
        "alt": "광학 관련 사진 7",
        "credit": "John (ex-user Guinnog) · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dieselrainbow.jpg"
      }
    ]
  },
  "statistical-mechanics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/Gibbs-Elementary_principles_in_statistical_mechanics.png",
      "alt": "통계역학 관련 사진 1",
      "credit": "J. Willard Gibbs · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Gibbs-Elementary_principles_in_statistical_mechanics.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/Gibbs-Elementary_principles_in_statistical_mechanics.png",
        "alt": "통계역학 관련 사진 1",
        "credit": "J. Willard Gibbs · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gibbs-Elementary_principles_in_statistical_mechanics.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Maxwell-Boltzmann_distribution_pdf.svg/960px-Maxwell-Boltzmann_distribution_pdf.svg.png",
        "alt": "통계역학 관련 사진 2",
        "credit": "Krishnavedala · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Maxwell-Boltzmann_distribution_pdf.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Maxwell-Boltzmann_distribution_cdf.svg/960px-Maxwell-Boltzmann_distribution_cdf.svg.png",
        "alt": "통계역학 관련 사진 3",
        "credit": "Krishnavedala · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Maxwell-Boltzmann_distribution_cdf.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/MaxwellBoltzmann-en.svg/960px-MaxwellBoltzmann-en.svg.png",
        "alt": "통계역학 관련 사진 4",
        "credit": "The original uploader was Pdbailey at English Wikipedia. Lat · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MaxwellBoltzmann-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Stellar_MB.png/960px-Stellar_MB.png",
        "alt": "통계역학 관련 사진 5",
        "credit": "Dmcandre · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stellar_MB.png"
      }
    ]
  },
  "chemistry-field": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Birnenkolben.jpg/960px-Birnenkolben.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "화학 대표 사진",
      "credit": "Tinux · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Birnenkolben.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Birnenkolben.jpg/960px-Birnenkolben.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "화학 대표 사진",
        "credit": "Tinux · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Birnenkolben.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/BeF2_glass.svg/960px-BeF2_glass.svg.png",
        "alt": "화학 관련 사진 1",
        "credit": "Silica.svg: *Silica.jpg: Jdrewitt / derivative work: NikNaks · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BeF2_glass.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Caffeine_Jmol_Ball_and_Stick_Model.png",
        "alt": "화학 관련 사진 2",
        "credit": "Yoshi231 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Caffeine_Jmol_Ball_and_Stick_Model.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Purple_glowstick_on_black_background_in_a_ring.JPG/960px-Purple_glowstick_on_black_background_in_a_ring.JPG",
        "alt": "화학 관련 사진 3",
        "credit": "domdomegg · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Purple_glowstick_on_black_background_in_a_ring.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Protein_RGS4_%2B_GNAI1_PDB_1agr.png",
        "alt": "화학 관련 사진 4",
        "credit": "Emw · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Protein_RGS4_%2B_GNAI1_PDB_1agr.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/4-nitroaniline.png",
        "alt": "화학 관련 사진 5",
        "credit": "Pgpotvin · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:4-nitroaniline.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Lab_bench.jpg/960px-Lab_bench.jpg",
        "alt": "화학 관련 사진 6",
        "credit": "Magnus Manske · CC BY 1.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lab_bench.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Chemicals_in_flasks.jpg/960px-Chemicals_in_flasks.jpg",
        "alt": "화학 관련 사진 7",
        "credit": "Joe Sullivan · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chemicals_in_flasks.jpg"
      }
    ]
  },
  "organic-chemistry": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/5-alpha-dihydroprogesterone.png",
      "alt": "유기화학 관련 사진 1",
      "credit": "Edgar181 · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:5-alpha-dihydroprogesterone.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/5-alpha-dihydroprogesterone.png",
        "alt": "유기화학 관련 사진 1",
        "credit": "Edgar181 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:5-alpha-dihydroprogesterone.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/5alpha-Dihydroprogesterone_3D_ball.png/960px-5alpha-Dihydroprogesterone_3D_ball.png",
        "alt": "유기화학 관련 사진 2",
        "credit": "Jynto (talk) · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:5alpha-Dihydroprogesterone_3D_ball.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/5alpha-Dihydroprogesterone_3D_spacefill.png/960px-5alpha-Dihydroprogesterone_3D_spacefill.png",
        "alt": "유기화학 관련 사진 3",
        "credit": "Jynto (talk) · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:5alpha-Dihydroprogesterone_3D_spacefill.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Cefalotin.svg/960px-Cefalotin.svg.png",
        "alt": "유기화학 관련 사진 6",
        "credit": "Fvasconcellos · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cefalotin.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Cyanocobalamin.svg/960px-Cyanocobalamin.svg.png",
        "alt": "유기화학 관련 사진 7",
        "credit": "kupirijo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cyanocobalamin.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Corey_oseltamivir_synthesis.png/960px-Corey_oseltamivir_synthesis.png",
        "alt": "유기화학 관련 사진 7",
        "credit": "User V8rik on en.wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Corey_oseltamivir_synthesis.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Cafe%C3%AFne.png",
        "alt": "유기화학 관련 사진 7",
        "credit": "Effeietsanders · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cafe%C3%AFne.png"
      }
    ]
  },
  "inorganic-chemistry": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Potassium-oxide-3D-vdW.png/960px-Potassium-oxide-3D-vdW.png",
      "alt": "무기화학 관련 사진 1",
      "credit": "Unknown · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Potassium-oxide-3D-vdW.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Potassium-oxide-3D-vdW.png/960px-Potassium-oxide-3D-vdW.png",
        "alt": "무기화학 관련 사진 1",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Potassium-oxide-3D-vdW.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cf/CoEDTA-anion-3D-balls.png",
        "alt": "무기화학 관련 사진 2",
        "credit": "No machine-readable author provided. Benjah-bmm27 assumed (b · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CoEDTA-anion-3D-balls.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Tetrasulfur-tetranitride-3D-vdW.png/960px-Tetrasulfur-tetranitride-3D-vdW.png",
        "alt": "무기화학 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tetrasulfur-tetranitride-3D-vdW.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/N-butyllithium-tetramer-3D-balls.png/960px-N-butyllithium-tetramer-3D-balls.png",
        "alt": "무기화학 관련 사진 4",
        "credit": "Benjah-bmm27 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:N-butyllithium-tetramer-3D-balls.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Decaborane-3D-balls.png/960px-Decaborane-3D-balls.png",
        "alt": "무기화학 관련 사진 5",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Decaborane-3D-balls.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Fe4S4-3D-vdW.png/960px-Fe4S4-3D-vdW.png",
        "alt": "무기화학 관련 사진 6",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fe4S4-3D-vdW.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Vitamin-B12-Co-centre-3D-balls.png/960px-Vitamin-B12-Co-centre-3D-balls.png",
        "alt": "무기화학 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vitamin-B12-Co-centre-3D-balls.png"
      }
    ]
  },
  "physical-chemistry": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Aerogelflower_filtered.jpg/960px-Aerogelflower_filtered.jpg",
      "alt": "물리화학 관련 사진 1",
      "credit": "Aerogelflower.jpg: No information. derivative work: JovanCor · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Aerogelflower_filtered.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Aerogelflower_filtered.jpg/960px-Aerogelflower_filtered.jpg",
        "alt": "물리화학 관련 사진 1",
        "credit": "Aerogelflower.jpg: No information. derivative work: JovanCor · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aerogelflower_filtered.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/33/Potassium_%26_water_39.jpg",
        "alt": "물리화학 관련 사진 3",
        "credit": "Ozone aurora / Philip Evans · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Potassium_%26_water_39.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Light_dispersion_of_a_mercury-vapor_lamp_with_a_flint_glass_prism_IPNr%C2%B00125.jpg/960px-Light_dispersion_of_a_mercury-vapor_lamp_with_a_flint_glass_prism_IPNr%C2%B00125.jpg",
        "alt": "물리화학 관련 사진 4",
        "credit": "D-Kuru · CC BY-SA 3.0 at · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Light_dispersion_of_a_mercury-vapor_lamp_with_a_flint_glass_prism_IPNr%C2%B00125.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/High_resolution_solar_spectrum_%28noao-sun%29.jpg/960px-High_resolution_solar_spectrum_%28noao-sun%29.jpg",
        "alt": "물리화학 관련 사진 5",
        "credit": "N.A. Sharp/KPNO/NOIRLab/NSO/NSF/AURA · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:High_resolution_solar_spectrum_(noao-sun).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/UVES_on_UT2-KUEYEN.jpg/960px-UVES_on_UT2-KUEYEN.jpg",
        "alt": "물리화학 관련 사진 7",
        "credit": "ESO · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UVES_on_UT2-KUEYEN.jpg"
      }
    ]
  },
  "analytical-chemistry": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Gas_Chromatography_Laboratory.jpg/960px-Gas_Chromatography_Laboratory.jpg",
      "alt": "분석화학 관련 사진 1",
      "credit": "Hey Paul from Sacramento, CA, USA · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Gas_Chromatography_Laboratory.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Gas_Chromatography_Laboratory.jpg/960px-Gas_Chromatography_Laboratory.jpg",
        "alt": "분석화학 관련 사진 1",
        "credit": "Hey Paul from Sacramento, CA, USA · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gas_Chromatography_Laboratory.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Analytical_instrument.png/960px-Analytical_instrument.png",
        "alt": "분석화학 관련 사진 4",
        "credit": "Kkmurray · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Analytical_instrument.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f0/1_MV_accelerator_mass_spectrometer.jpg",
        "alt": "분석화학 관련 사진 5",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1_MV_accelerator_mass_spectrometer.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/TLC_black_ink.jpg/960px-TLC_black_ink.jpg",
        "alt": "분석화학 관련 사진 6",
        "credit": "The original uploader was Natrij at English Wikipedia. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:TLC_black_ink.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/3D-SIM-3_Prophase_3_color.jpg",
        "alt": "분석화학 관련 사진 7",
        "credit": "Lothar Schermelleh · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:3D-SIM-3_Prophase_3_color.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/GCMS_open.jpg/960px-GCMS_open.jpg",
        "alt": "분석화학 관련 사진 6",
        "credit": "Polimerek · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GCMS_open.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Mass-spectrometer_awi_hg.jpg/960px-Mass-spectrometer_awi_hg.jpg",
        "alt": "분석화학 관련 사진 7",
        "credit": "Hannes Grobe · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mass-spectrometer_awi_hg.jpg"
      }
    ]
  },
  "biology-field": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Arnoglosson.jpg/960px-Arnoglosson.jpg",
      "alt": "생명과학 관련 사진 1",
      "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Arnoglosson.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Arnoglosson.jpg/960px-Arnoglosson.jpg",
        "alt": "생명과학 관련 사진 1",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Arnoglosson.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Punnett_square_mendel_flowers.svg/960px-Punnett_square_mendel_flowers.svg.png",
        "alt": "생명과학 관련 사진 3",
        "credit": "Madprime · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Punnett_square_mendel_flowers.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/70/Bufo_boreas.jpg",
        "alt": "생명과학 관련 사진 6",
        "credit": "Thompsma · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bufo_boreas.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Blue_Linckia_Starfish.JPG/960px-Blue_Linckia_Starfish.JPG",
        "alt": "생명과학 관련 사진 7",
        "credit": "Richard Ling &lt;wikipedia@rling.com&gt; · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blue_Linckia_Starfish.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Leaf_1_web.jpg/960px-Leaf_1_web.jpg",
        "alt": "생명과학 관련 사진 5",
        "credit": "Jon Sullivan · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Leaf_1_web.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Parasitismus.jpg/960px-Parasitismus.jpg",
        "alt": "생명과학 관련 사진 6",
        "credit": "Soebe · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Parasitismus.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Hawk_eating_prey.jpg/960px-Hawk_eating_prey.jpg",
        "alt": "생명과학 관련 사진 7",
        "credit": "Steve Jurvetson · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hawk_eating_prey.jpg"
      }
    ]
  },
  "molecular-biology": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/DNA_Structure%2BKey%2BLabelled.png/960px-DNA_Structure%2BKey%2BLabelled.png",
      "alt": "분자생물학 관련 사진 1",
      "credit": "Zephyris · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:DNA_Structure%2BKey%2BLabelled.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/DNA_Structure%2BKey%2BLabelled.png/960px-DNA_Structure%2BKey%2BLabelled.png",
        "alt": "분자생물학 관련 사진 1",
        "credit": "Zephyris · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_Structure%2BKey%2BLabelled.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/PCNA%2C_DNA_Polymerase_%CE%B5%2C_DNA.svg/960px-PCNA%2C_DNA_Polymerase_%CE%B5%2C_DNA.svg.png",
        "alt": "분자생물학 관련 사진 2",
        "credit": "RWhitwam · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PCNA,_DNA_Polymerase_%CE%B5,_DNA.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/01_dna.jpg/960px-01_dna.jpg",
        "alt": "분자생물학 관련 사진 3",
        "credit": "SouvikMondalBT · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:01_dna.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/32/Hershey_Chase_experiment.png",
        "alt": "분자생물학 관련 사진 4",
        "credit": "Thomasione · GFDL · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hershey_Chase_experiment.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Meselson-stahl_experiment_diagram_en_chiral.svg/960px-Meselson-stahl_experiment_diagram_en_chiral.svg.png",
        "alt": "분자생물학 관련 사진 5",
        "credit": "File:Meselson-stahl experiment diagram en.svg: LadyofHats de · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Meselson-stahl_experiment_diagram_en_chiral.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Schematic_relationship_between_biochemistry%2C_genetics_and_molecular_biology.svg/960px-Schematic_relationship_between_biochemistry%2C_genetics_and_molecular_biology.svg.png",
        "alt": "분자생물학 관련 사진 6",
        "credit": "No machine-readable author provided. OldakQuill assumed (bas · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schematic_relationship_between_biochemistry,_genetics_and_molecular_biology.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Two_percent_Agarose_Gel_in_Borate_Buffer_cast_in_a_Gel_Tray_%28Front%2C_angled%29.jpg/960px-Two_percent_Agarose_Gel_in_Borate_Buffer_cast_in_a_Gel_Tray_%28Front%2C_angled%29.jpg",
        "alt": "분자생물학 관련 사진 7",
        "credit": "Joseph Elsbernd · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Two_percent_Agarose_Gel_in_Borate_Buffer_cast_in_a_Gel_Tray_(Front,_angled).jpg"
      }
    ]
  },
  "biochemistry": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Myoglobin.png/960px-Myoglobin.png",
      "alt": "생화학 관련 사진 1",
      "credit": "→AzaToth · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Myoglobin.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Myoglobin.png/960px-Myoglobin.png",
        "alt": "생화학 관련 사진 1",
        "credit": "→AzaToth · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Myoglobin.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/201_Elements_of_the_Human_Body.02.svg/960px-201_Elements_of_the_Human_Body.02.svg.png",
        "alt": "생화학 관련 사진 3",
        "credit": "OpenStax College Translations: Arabic: SADIQUIAssamese: দিব্ · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:201_Elements_of_the_Human_Body.02.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Beta-D-Glucose.svg/960px-Beta-D-Glucose.svg.png",
        "alt": "생화학 관련 사진 4",
        "credit": "Yikrazuul · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Beta-D-Glucose.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Amylose_3Dprojection.svg/960px-Amylose_3Dprojection.svg.png",
        "alt": "생화학 관련 사진 5",
        "credit": "Hbf878 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Amylose_3Dprojection.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Common_lipid_types.svg/960px-Common_lipid_types.svg.png",
        "alt": "생화학 관련 사진 6",
        "credit": "User:Innerstream · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Common_lipid_types.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/AminoAcidball.svg/960px-AminoAcidball.svg.png",
        "alt": "생화학 관련 사진 7",
        "credit": "GYassineMrabetTalk✉ This W3C-unspecified vector image was cr · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AminoAcidball.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Plagiomnium_affine_laminazellen.jpeg",
        "alt": "생화학 관련 사진 7",
        "credit": "Kristian Peters -- Fabelfroh · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plagiomnium_affine_laminazellen.jpeg"
      }
    ]
  },
  "cell-biology": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Celltypes.svg/960px-Celltypes.svg.png",
      "alt": "세포생물학 관련 사진 3",
      "credit": "Science Primer (National Center for Biotechnology Informatio · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Celltypes.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Celltypes.svg/960px-Celltypes.svg.png",
        "alt": "세포생물학 관련 사진 3",
        "credit": "Science Primer (National Center for Biotechnology Informatio · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Celltypes.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Average_prokaryote_cell-_en.svg/960px-Average_prokaryote_cell-_en.svg.png",
        "alt": "세포생물학 관련 사진 4",
        "credit": "Mariana Ruiz Villarreal, LadyofHats · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Average_prokaryote_cell-_en.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Animal_cell_NIH.jpg",
        "alt": "세포생물학 관련 사진 5",
        "credit": "NIH · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Animal_cell_NIH.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cell_membrane_detailed_diagram_en.svg/960px-Cell_membrane_detailed_diagram_en.svg.png",
        "alt": "세포생물학 관련 사진 6",
        "credit": "Mariana Ruiz · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cell_membrane_detailed_diagram_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Cell_membrane_drawing-en.svg/960px-Cell_membrane_drawing-en.svg.png",
        "alt": "세포생물학 관련 사진 7",
        "credit": "This SVG image was created by Medium69. Cette image SVG a ét · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cell_membrane_drawing-en.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Stromatolites.jpg",
        "alt": "세포생물학 관련 사진 6",
        "credit": "P. Carrara, NPS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stromatolites.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/77/C_elegans_stained.jpg",
        "alt": "세포생물학 관련 사진 7",
        "credit": "Unknown · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:C_elegans_stained.jpg"
      }
    ]
  },
  "genetics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Blending_Inheritance.svg/960px-Blending_Inheritance.svg.png",
      "alt": "유전학 관련 사진 2",
      "credit": "Ian Alexander · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Blending_Inheritance.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Blending_Inheritance.svg/960px-Blending_Inheritance.svg.png",
        "alt": "유전학 관련 사진 2",
        "credit": "Ian Alexander · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blending_Inheritance.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Sexlinked_inheritance_white.jpg",
        "alt": "유전학 관련 사진 3",
        "credit": "Electric goat · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sexlinked_inheritance_white.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/DNA_Overview2.png",
        "alt": "유전학 관련 사진 4",
        "credit": "Uploader's work on original work by mstroeck · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_Overview2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Punnett_square_mendel_flowers.svg/960px-Punnett_square_mendel_flowers.svg.png",
        "alt": "유전학 관련 사진 5",
        "credit": "Madprime · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Punnett_square_mendel_flowers.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Pedigree-chart-example.svg/960px-Pedigree-chart-example.svg.png",
        "alt": "유전학 관련 사진 6",
        "credit": "GYassineMrabetTalk✉ This W3C-unspecified vector image was cr · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pedigree-chart-example.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/Galton-height-regress.png",
        "alt": "유전학 관련 사진 7",
        "credit": "Madprime · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Galton-height-regress.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Drosophila_melanogaster_-_side_%28aka%29.jpg",
        "alt": "유전학 관련 사진 7",
        "credit": "André Karwath aka Aka · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Drosophila_melanogaster_-_side_(aka).jpg"
      }
    ]
  },
  "earth-science-field": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/DirkvdM_rocks.jpg/960px-DirkvdM_rocks.jpg",
      "alt": "지구과학 관련 사진 1",
      "credit": "DirkvdM · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:DirkvdM_rocks.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/DirkvdM_rocks.jpg/960px-DirkvdM_rocks.jpg",
        "alt": "지구과학 관련 사진 1",
        "credit": "DirkvdM · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DirkvdM_rocks.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Layers_of_sedimentary_rock_in_Makhtesh_Ramon_%2850754%29.jpg/960px-Layers_of_sedimentary_rock_in_Makhtesh_Ramon_%2850754%29.jpg",
        "alt": "지구과학 관련 사진 2",
        "credit": "Rhododendrites · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Layers_of_sedimentary_rock_in_Makhtesh_Ramon_(50754).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Volcano_q.jpg",
        "alt": "지구과학 관련 사진 3",
        "credit": "National Park Service · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Volcano_q.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Magnetosphere_rendition.jpg/960px-Magnetosphere_rendition.jpg",
        "alt": "지구과학 관련 사진 4",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetosphere_rendition.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "지구과학 관련 사진 5",
        "credit": "CharlesC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_cutaway.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/19/Watercyclesummary.jpg",
        "alt": "지구과학 관련 사진 6",
        "credit": "John Evans and Howard Periman, USGS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Watercyclesummary.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Grand_canyon_march_2013.jpg/960px-Grand_canyon_march_2013.jpg",
        "alt": "지구과학 관련 사진 7",
        "credit": "Tomascastelazo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Grand_canyon_march_2013.jpg"
      }
    ]
  },
  "geology": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Grand_canyon_march_2013.jpg/960px-Grand_canyon_march_2013.jpg",
      "alt": "지질학 관련 사진 1",
      "credit": "Tomascastelazo · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Grand_canyon_march_2013.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Grand_canyon_march_2013.jpg/960px-Grand_canyon_march_2013.jpg",
        "alt": "지질학 관련 사진 1",
        "credit": "Tomascastelazo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Grand_canyon_march_2013.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Book-hawaii-vtorov-142.jpg/960px-Book-hawaii-vtorov-142.jpg",
        "alt": "지질학 관련 사진 2",
        "credit": "Ivtorov · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Book-hawaii-vtorov-142.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Badlands_at_Sunset.jpg/960px-Badlands_at_Sunset.jpg",
        "alt": "지질학 관련 사진 3",
        "credit": "Rapahanock · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Badlands_at_Sunset.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Cheshire_Cat_%285121607167%29.jpg/960px-Cheshire_Cat_%285121607167%29.jpg",
        "alt": "지질학 관련 사진 4",
        "credit": "Mike Beauregard from Nunavut, Canada · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cheshire_Cat_(5121607167).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Or_Venezuela.jpg/960px-Or_Venezuela.jpg",
        "alt": "지질학 관련 사진 5",
        "credit": "Didier Descouens · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Or_Venezuela.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Quartz%2C_Tibet.jpg/960px-Quartz%2C_Tibet.jpg",
        "alt": "지질학 관련 사진 6",
        "credit": "JJ Harrison (https://www.jjharrison.com.au/) · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Quartz,_Tibet.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Petrified_forest_log_1_md.jpg",
        "alt": "지질학 관련 사진 7",
        "credit": "User:Moondigger · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Petrified_forest_log_1_md.jpg"
      }
    ]
  },
  "atmospheric-science": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg/960px-ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg",
      "alt": "대기과학 관련 사진 2",
      "credit": "NASA · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_(2).jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "대기과학 관련 사진 1",
        "credit": "CharlesC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_cutaway.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg/960px-ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg",
        "alt": "대기과학 관련 사진 2",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_(2).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Atmosphere_composition_diagram-en.svg/960px-Atmosphere_composition_diagram-en.svg.png",
        "alt": "대기과학 관련 사진 3",
        "credit": "Phillipe Rekacewicz · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atmosphere_composition_diagram-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/CALIPSO_-_Artist_Concept_2.jpg/960px-CALIPSO_-_Artist_Concept_2.jpg",
        "alt": "대기과학 관련 사진 4",
        "credit": "NASA/Chris Meaney · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CALIPSO_-_Artist_Concept_2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Venus_-_October_29_2021_-_Flickr_-_Kevin_M._Gill.png/960px-Venus_-_October_29_2021_-_Flickr_-_Kevin_M._Gill.png",
        "alt": "대기과학 관련 사진 5",
        "credit": "Kevin Gill from Los Angeles, CA, United States · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Venus_-_October_29_2021_-_Flickr_-_Kevin_M._Gill.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg/960px-Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg",
        "alt": "대기과학 관련 사진 6",
        "credit": "Maxime Raynal from France · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Stormclouds.jpg/960px-Stormclouds.jpg",
        "alt": "대기과학 관련 사진 7",
        "credit": "Lipton sale at English Wikipedia · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stormclouds.jpg"
      }
    ]
  },
  "geophysics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Overview_Seismic_Waves.jpg/960px-Overview_Seismic_Waves.jpg",
      "alt": "지구물리학 관련 사진 3",
      "credit": "LukeTriton, Steven Earle, Mario Bačić, Lovorka Librić, Danij · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Overview_Seismic_Waves.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "지구물리학 관련 사진 1",
        "credit": "CharlesC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_cutaway.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Earth_gravity.png",
        "alt": "지구물리학 관련 사진 2",
        "credit": "NASA/JPL/University of Texas Center for Space Research. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earth_gravity.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Overview_Seismic_Waves.jpg/960px-Overview_Seismic_Waves.jpg",
        "alt": "지구물리학 관련 사진 3",
        "credit": "LukeTriton, Steven Earle, Mario Bačić, Lovorka Librić, Danij · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Overview_Seismic_Waves.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Geomagnetisme.svg/960px-Geomagnetisme.svg.png",
        "alt": "지구물리학 관련 사진 4",
        "credit": "JrPol · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Geomagnetisme.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Thorium_decay_chain_from_lead-212_to_lead-208.svg/960px-Thorium_decay_chain_from_lead-212_to_lead-208.svg.png",
        "alt": "지구물리학 관련 사진 5",
        "credit": "Eugene Alvin Villar (seav) · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thorium_decay_chain_from_lead-212_to_lead-208.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Convection-snapshot.png",
        "alt": "지구물리학 관련 사진 6",
        "credit": "The original uploader was Harroschmeling at German Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Convection-snapshot.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Earthquake_wave_paths.svg/960px-Earthquake_wave_paths.svg.png",
        "alt": "지구물리학 관련 사진 7",
        "credit": "SEWilco · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earthquake_wave_paths.svg"
      }
    ]
  },
  "astronomy": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Titan_in_front_of_the_ring_and_Saturn.jpg/960px-Titan_in_front_of_the_ring_and_Saturn.jpg",
      "alt": "천문학 관련 사진 1",
      "credit": "Produced By: Cassini Imaging Team, Image Credit: NASA/JPL-Ca · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Titan_in_front_of_the_ring_and_Saturn.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Titan_in_front_of_the_ring_and_Saturn.jpg/960px-Titan_in_front_of_the_ring_and_Saturn.jpg",
        "alt": "천문학 관련 사진 1",
        "credit": "Produced By: Cassini Imaging Team, Image Credit: NASA/JPL-Ca · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Titan_in_front_of_the_ring_and_Saturn.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/BD-08_1203_imaged_by_Euclid_Space_Telescope.png",
        "alt": "천문학 관련 사진 2",
        "credit": "ESA/Euclid/Euclid Consortium/NASA, image processing by M. Sc · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BD-08_1203_imaged_by_Euclid_Space_Telescope.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Solar_eclipse_1999_4.jpg/960px-Solar_eclipse_1999_4.jpg",
        "alt": "천문학 관련 사진 3",
        "credit": "Luc Viatour · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Solar_eclipse_1999_4.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Laser_Towards_Milky_Ways_Centre.jpg/960px-Laser_Towards_Milky_Ways_Centre.jpg",
        "alt": "천문학 관련 사진 4",
        "credit": "ESO/Yuri Beletsky (ybialets at eso.org) · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Laser_Towards_Milky_Ways_Centre.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/960px-Black_hole_-_Messier_87_crop_max_res.jpg",
        "alt": "천문학 관련 사진 5",
        "credit": "Event Horizon Telescope, uploader cropped and converted TIF  · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87_crop_max_res.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Hubble_Interacting_Galaxy_UGC_9618_%282008-04-24%29.jpg/960px-Hubble_Interacting_Galaxy_UGC_9618_%282008-04-24%29.jpg",
        "alt": "천문학 관련 사진 6",
        "credit": "NASA, ESA, the Hubble Heritage (STScI/AURA)-ESA/Hubble Colla · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hubble_Interacting_Galaxy_UGC_9618_(2008-04-24).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Cropped_frame_of_the_Constrained_Local_Universe_Evolution_Simulation_%28CLUES%29.jpg/960px-Cropped_frame_of_the_Constrained_Local_Universe_Evolution_Simulation_%28CLUES%29.jpg",
        "alt": "천문학 관련 사진 7",
        "credit": "CLUES - Constrained Local Universe Evolution Simulation SCIE · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cropped_frame_of_the_Constrained_Local_Universe_Evolution_Simulation_(CLUES).jpg"
      }
    ]
  },
  "astrophysics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c9/NIEdot362.jpg",
      "alt": "천체물리학 관련 사진 1",
      "credit": "Dodd, Mead and Company · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:NIEdot362.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c9/NIEdot362.jpg",
        "alt": "천체물리학 관련 사진 1",
        "credit": "Dodd, Mead and Company · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NIEdot362.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg/960px-Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg.png",
        "alt": "천체물리학 관련 사진 2",
        "credit": "SVG by Indolences. Recoloring and ironing out some glitches  · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg/960px-Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg.png",
        "alt": "천체물리학 관련 사진 3",
        "credit": "Carlos A. Bertulani · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Representative_lifetimes_of_stars_as_a_function_of_their_masses.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Triangle_of_everything_-_Stellar_Evolution.png/960px-Triangle_of_everything_-_Stellar_Evolution.png",
        "alt": "천체물리학 관련 사진 4",
        "credit": "Avsa · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Triangle_of_everything_-_Stellar_Evolution.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Starlifesimple.png/960px-Starlifesimple.png",
        "alt": "천체물리학 관련 사진 5",
        "credit": "BedrockPerson · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Starlifesimple.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Stellar_evolution_L_vs_T.png",
        "alt": "천체물리학 관련 사진 6",
        "credit": "Illustration by contributor. · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stellar_evolution_L_vs_T.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Zams_and_tracks.png/960px-Zams_and_tracks.png",
        "alt": "천체물리학 관련 사진 7",
        "credit": "Lithopsian · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Zams_and_tracks.png"
      }
    ]
  },
  "observational-astronomy": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Mayall_Telescope.jpg/960px-Mayall_Telescope.jpg",
      "alt": "관측천문학 관련 사진 1",
      "credit": "Unknown · CC BY 2.5 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Mayall_Telescope.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Mayall_Telescope.jpg/960px-Mayall_Telescope.jpg",
        "alt": "관측천문학 관련 사진 1",
        "credit": "Unknown · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mayall_Telescope.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Astronoomiahuvilised.jpg/960px-Astronoomiahuvilised.jpg",
        "alt": "관측천문학 관련 사진 2",
        "credit": "Martin Mark · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Astronoomiahuvilised.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Crab_Nebula_in_Multiple_Wavelengths.png/960px-Crab_Nebula_in_Multiple_Wavelengths.png",
        "alt": "관측천문학 관련 사진 3",
        "credit": "Based on File:Crab Nebula in multiwavelength.png by Torres99 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Crab_Nebula_in_Multiple_Wavelengths.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Openstax_Astronomy_EM_spectrum_and_atmosphere.jpg/960px-Openstax_Astronomy_EM_spectrum_and_atmosphere.jpg",
        "alt": "관측천문학 관련 사진 4",
        "credit": "OpenStax · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Openstax_Astronomy_EM_spectrum_and_atmosphere.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/La_Silla_Poses_for_an_Ultra_HD_Shoot.jpg/960px-La_Silla_Poses_for_an_Ultra_HD_Shoot.jpg",
        "alt": "관측천문학 관련 사진 5",
        "credit": "ESO/B.Tafreshi · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:La_Silla_Poses_for_an_Ultra_HD_Shoot.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Under_the_Spell_of_the_Magellanic_Clouds.jpg/960px-Under_the_Spell_of_the_Magellanic_Clouds.jpg",
        "alt": "관측천문학 관련 사진 6",
        "credit": "ESO/C. Malin · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Under_the_Spell_of_the_Magellanic_Clouds.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Green_Bank_Telescope.jpg/960px-Green_Bank_Telescope.jpg",
        "alt": "관측천문학 관련 사진 7",
        "credit": "Cyberbaud · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Green_Bank_Telescope.jpg"
      }
    ]
  },
  "cosmology": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/History_of_the_Universe.svg/960px-History_of_the_Universe.svg.png",
      "alt": "우주론 관련 사진 3",
      "credit": "Original: Drbogdan Vector: Yinweichen · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:History_of_the_Universe.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/CMB_Timeline300_no_WMAP.jpg/960px-CMB_Timeline300_no_WMAP.jpg",
        "alt": "우주론 관련 사진 1",
        "credit": "NASA/WMAP Science Team · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CMB_Timeline300_no_WMAP.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/WMAP_2012.png/960px-WMAP_2012.png",
        "alt": "우주론 관련 사진 2",
        "credit": "NASA / WMAP Science Team · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:WMAP_2012.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/History_of_the_Universe.svg/960px-History_of_the_Universe.svg.png",
        "alt": "우주론 관련 사진 3",
        "credit": "Original: Drbogdan Vector: Yinweichen · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:History_of_the_Universe.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Big_bang_inflation_vs_standard_genericchart.png",
        "alt": "우주론 관련 사진 4",
        "credit": "No machine-readable author provided. Cosmocurio assumed (bas · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Big_bang_inflation_vs_standard_genericchart.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Gravitational_lens_found_in_the_DESI_Legacy_Surveys_data_%28noirlab2104c%29.jpg/960px-Gravitational_lens_found_in_the_DESI_Legacy_Surveys_data_%28noirlab2104c%29.jpg",
        "alt": "우주론 관련 사진 5",
        "credit": "DESI Legacy Imaging Surveys/LBNL/DOE &amp; KPNO/CTIO/NOIRLab · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gravitational_lens_found_in_the_DESI_Legacy_Surveys_data_(noirlab2104c).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/UniverseComposition.svg/960px-UniverseComposition.svg.png",
        "alt": "우주론 관련 사진 6",
        "credit": "Aflafla1 translator: Manlleus (ca) WikiHelper1982 (French tr · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UniverseComposition.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/2MASS_LSS_chart-NEW_Nasa.jpg/960px-2MASS_LSS_chart-NEW_Nasa.jpg",
        "alt": "우주론 관련 사진 7",
        "credit": "IPAC/Caltech, by Thomas Jarrett · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:2MASS_LSS_chart-NEW_Nasa.jpg"
      }
    ]
  },
  "oceanography": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Thermohaline_Circulation_2.png/960px-Thermohaline_Circulation_2.png",
      "alt": "해양과학 관련 사진 1",
      "credit": "Robert Simmon, NASA. Minor modifications by Robert A. Rohde  · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Thermohaline_Circulation_2.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Thermohaline_Circulation_2.png/960px-Thermohaline_Circulation_2.png",
        "alt": "해양과학 관련 사진 1",
        "credit": "Robert Simmon, NASA. Minor modifications by Robert A. Rohde  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thermohaline_Circulation_2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Rennel_map_1799.png/960px-Rennel_map_1799.png",
        "alt": "해양과학 관련 사진 2",
        "credit": "James Rennell · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rennel_map_1799.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Challenger.jpg",
        "alt": "해양과학 관련 사진 3",
        "credit": "Unidentified engraver · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Challenger.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Ocean_currents_1911.jpg/960px-Ocean_currents_1911.jpg",
        "alt": "해양과학 관련 사진 4",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ocean_currents_1911.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/John_Francon_Williams_FRGS_commemorative_plaque%2C_Clackmannan_Cemetery_2019.jpg/960px-John_Francon_Williams_FRGS_commemorative_plaque%2C_Clackmannan_Cemetery_2019.jpg",
        "alt": "해양과학 관련 사진 5",
        "credit": "Sevenseaocean · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:John_Francon_Williams_FRGS_commemorative_plaque,_Clackmannan_Cemetery_2019.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Antarctic_frontal-system_hg.png",
        "alt": "해양과학 관련 사진 6",
        "credit": "Hannes Grobe, Alfred Wegener Institute · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Antarctic_frontal-system_hg.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Rosenstiel_Applied_Marine_Physics_Building.jpg/960px-Rosenstiel_Applied_Marine_Physics_Building.jpg",
        "alt": "해양과학 관련 사진 7",
        "credit": "Oanaoana at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rosenstiel_Applied_Marine_Physics_Building.jpg"
      }
    ]
  },
  "physical-oceanography": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/AYool_topography_15min.png/960px-AYool_topography_15min.png",
      "alt": "물리해양학 관련 사진 1",
      "credit": "Plumbago · CC BY 2.5 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:AYool_topography_15min.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/AYool_topography_15min.png/960px-AYool_topography_15min.png",
        "alt": "물리해양학 관련 사진 1",
        "credit": "Plumbago · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AYool_topography_15min.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Atlantic-trench.JPG/960px-Atlantic-trench.JPG",
        "alt": "물리해양학 관련 사진 2",
        "credit": "USGS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atlantic-trench.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Annual_mean_sea_surface_sea_water_density_%28World_Ocean_Atlas_2009%29.png/960px-Annual_mean_sea_surface_sea_water_density_%28World_Ocean_Atlas_2009%29.png",
        "alt": "물리해양학 관련 사진 3",
        "credit": "Plumbago · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Annual_mean_sea_surface_sea_water_density_(World_Ocean_Atlas_2009).png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Thermohaline_Circulation_2.png/960px-Thermohaline_Circulation_2.png",
        "alt": "물리해양학 관련 사진 4",
        "credit": "Robert Simmon, NASA. Minor modifications by Robert A. Rohde  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Thermohaline_Circulation_2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Isabel_2003-09-15_1530Z.jpg/960px-Isabel_2003-09-15_1530Z.jpg",
        "alt": "물리해양학 관련 사진 5",
        "credit": "Jacques Descloitres, MODIS Rapid Response Team, NASA/GSFC · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Isabel_2003-09-15_1530Z.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/El-nino.png",
        "alt": "물리해양학 관련 사진 6",
        "credit": "NOAA. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:El-nino.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/74/Wpdms_nasa_topo_bay_of_fundy_-_en.jpg",
        "alt": "물리해양학 관련 사진 7",
        "credit": "Decumanus at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wpdms_nasa_topo_bay_of_fundy_-_en.jpg"
      }
    ]
  },
  "marine-biology": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Tide_pools_in_santa_cruz.jpg/960px-Tide_pools_in_santa_cruz.jpg",
      "alt": "해양생물학 관련 사진 1",
      "credit": "Brocken Inaglory · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Tide_pools_in_santa_cruz.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Tide_pools_in_santa_cruz.jpg/960px-Tide_pools_in_santa_cruz.jpg",
        "alt": "해양생물학 관련 사진 1",
        "credit": "Brocken Inaglory · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tide_pools_in_santa_cruz.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Chevron_Baracuda.JPG/960px-Chevron_Baracuda.JPG",
        "alt": "해양생물학 관련 사진 2",
        "credit": "Profmauri · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chevron_Baracuda.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5d/HCMR_submarine.jpg",
        "alt": "해양생물학 관련 사진 3",
        "credit": "Montereypine · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HCMR_submarine.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Fan_mussel_%28Pinna_nobilis%29.jpg/960px-Fan_mussel_%28Pinna_nobilis%29.jpg",
        "alt": "해양생물학 관련 사진 4",
        "credit": "Arnaud Abadie · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fan_mussel_(Pinna_nobilis).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/BlueMarble-2001-2002.jpg/960px-BlueMarble-2001-2002.jpg",
        "alt": "해양생물학 관련 사진 5",
        "credit": "Reto Stöckli (land surface, shallow water, clouds) Robert Si · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BlueMarble-2001-2002.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Callyspongia_sp._%28Tube_sponge%29.jpg/960px-Callyspongia_sp._%28Tube_sponge%29.jpg",
        "alt": "해양생물학 관련 사진 6",
        "credit": "Nhobgood Nick Hobgood · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Callyspongia_sp._(Tube_sponge).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Urdaibai%2C_Bizkaia%2C_Euskal_Herria.jpg/960px-Urdaibai%2C_Bizkaia%2C_Euskal_Herria.jpg",
        "alt": "해양생물학 관련 사진 7",
        "credit": "Mikel Arrazola · CC BY 3.0 es · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Urdaibai,_Bizkaia,_Euskal_Herria.jpg"
      }
    ]
  },
  "marine-geology": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Oceanic.Stripe.Magnetic.Anomalies.Scheme.svg/960px-Oceanic.Stripe.Magnetic.Anomalies.Scheme.svg.png",
      "alt": "해양지질학 관련 사진 1",
      "credit": "Chmee2 · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Oceanic.Stripe.Magnetic.Anomalies.Scheme.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Oceanic.Stripe.Magnetic.Anomalies.Scheme.svg/960px-Oceanic.Stripe.Magnetic.Anomalies.Scheme.svg.png",
        "alt": "해양지질학 관련 사진 1",
        "credit": "Chmee2 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Oceanic.Stripe.Magnetic.Anomalies.Scheme.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Uracas_3d_hires.jpg/960px-Uracas_3d_hires.jpg",
        "alt": "해양지질학 관련 사진 2",
        "credit": "NOAA Vents Program · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Uracas_3d_hires.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Magnetometer2004USNavy.jpg/960px-Magnetometer2004USNavy.jpg",
        "alt": "해양지질학 관련 사진 3",
        "credit": "U.S. Navy photo by Chief Journalist John F. Williams · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Magnetometer2004USNavy.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Tectonic_plates_%282022%29.svg/960px-Tectonic_plates_%282022%29.svg.png",
        "alt": "해양지질학 관련 사진 4",
        "credit": "M.Bitton · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tectonic_plates_(2022).svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Subduction-en.svg/960px-Subduction-en.svg.png",
        "alt": "해양지질학 관련 사진 5",
        "credit": "KDS4444 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Subduction-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Pacific_Ring_of_Fire.svg/960px-Pacific_Ring_of_Fire.svg.png",
        "alt": "해양지질학 관련 사진 6",
        "credit": "Gringer (talk) 23:52, 10 February 2009 (UTC) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pacific_Ring_of_Fire.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Global_Map_of_Oceanic_Plate_Age_by_Fabio_Crameri.png/960px-Global_Map_of_Oceanic_Plate_Age_by_Fabio_Crameri.png",
        "alt": "해양지질학 관련 사진 7",
        "credit": "FCrameri · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Global_Map_of_Oceanic_Plate_Age_by_Fabio_Crameri.png"
      }
    ]
  },
  "mechanical-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Mechanical_components.png",
      "alt": "기계공학 관련 사진 1",
      "credit": "Simiprof · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Mechanical_components.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Mechanical_components.png",
        "alt": "기계공학 관련 사진 1",
        "credit": "Simiprof · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mechanical_components.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/88/Mechanical_Engineering_Lab_at_Lord_Hall%2C_The_Ohio_State_University.jpg",
        "alt": "기계공학 관련 사진 2",
        "credit": "Published by Ohio State University · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mechanical_Engineering_Lab_at_Lord_Hall,_The_Ohio_State_University.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Mohrs_circle.svg/960px-Mohrs_circle.svg.png",
        "alt": "기계공학 관련 사진 3",
        "credit": "Mohrs circle.png: Brandon Lynge · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mohrs_circle.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Mech_2_3D.png",
        "alt": "기계공학 관련 사진 4",
        "credit": "Ruben Castelnuovo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mech_2_3D.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Cad_crank.jpg",
        "alt": "기계공학 관련 사진 5",
        "credit": "Freeformer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cad_crank.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/CAD_Designed_Watts_Link_For_CSULA_Baja_SAE_Buggy.jpg/960px-CAD_Designed_Watts_Link_For_CSULA_Baja_SAE_Buggy.jpg",
        "alt": "기계공학 관련 사진 6",
        "credit": "CSULAWALDO55 · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CAD_Designed_Watts_Link_For_CSULA_Baja_SAE_Buggy.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Kohlenstofffasermatte.jpg/960px-Kohlenstofffasermatte.jpg",
        "alt": "기계공학 관련 사진 7",
        "credit": "Hadhuey at German Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kohlenstofffasermatte.jpg"
      }
    ]
  },
  "solid-mechanics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Plastic_Protractor_Polarized_05375.jpg/960px-Plastic_Protractor_Polarized_05375.jpg",
      "alt": "고체역학 관련 사진 4",
      "credit": "Nevit Dilmen · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Plastic_Protractor_Polarized_05375.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Plastic_Protractor_Polarized_05375.jpg/960px-Plastic_Protractor_Polarized_05375.jpg",
        "alt": "고체역학 관련 사진 4",
        "credit": "Nevit Dilmen · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plastic_Protractor_Polarized_05375.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Different-types-of-mechanical-stress_EN.svg/960px-Different-types-of-mechanical-stress_EN.svg.png",
        "alt": "고체역학 관련 사진 5",
        "credit": "MikeRun · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Different-types-of-mechanical-stress_EN.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Roman_era_stone_arch_bridge%2C_Ticino%2C_Switzerland_cropped.JPG/960px-Roman_era_stone_arch_bridge%2C_Ticino%2C_Switzerland_cropped.JPG",
        "alt": "고체역학 관련 사진 6",
        "credit": "Wikimedia user User:Glcastellanos99 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Roman_era_stone_arch_bridge,_Ticino,_Switzerland_cropped.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/87/Inca_bridge.jpg",
        "alt": "고체역학 관련 사진 7",
        "credit": "Squier · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Inca_bridge.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/81/Approximation_volume_deformation.png",
        "alt": "고체역학 관련 사진 5",
        "credit": "No machine-readable author provided. Cdang assumed (based on · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Approximation_volume_deformation.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Components_stress_tensor_cartesian.svg/960px-Components_stress_tensor_cartesian.svg.png",
        "alt": "고체역학 관련 사진 6",
        "credit": "Sanpaz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Components_stress_tensor_cartesian.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Normal_stress.svg/960px-Normal_stress.svg.png",
        "alt": "고체역학 관련 사진 7",
        "credit": "Sanpaz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Normal_stress.svg"
      }
    ]
  },
  "dynamics-of-machines": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/SteamEngine_Boulton%26Watt_1784.png/960px-SteamEngine_Boulton%26Watt_1784.png",
      "alt": "동역학 관련 사진 1",
      "credit": "Robert Henry Thurston (1839–1903) · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:SteamEngine_Boulton%26Watt_1784.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/SteamEngine_Boulton%26Watt_1784.png/960px-SteamEngine_Boulton%26Watt_1784.png",
        "alt": "동역학 관련 사진 1",
        "credit": "Robert Henry Thurston (1839–1903) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SteamEngine_Boulton%26Watt_1784.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Flint_hand_axe.JPG",
        "alt": "동역학 관련 사진 3",
        "credit": "Theroadislong · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Flint_hand_axe.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/De_re_metallica_-_stamp_ore_crusher_%28125711574%29.jpg/960px-De_re_metallica_-_stamp_ore_crusher_%28125711574%29.jpg",
        "alt": "동역학 관련 사진 4",
        "credit": "Georg Agricola · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:De_re_metallica_-_stamp_ore_crusher_(125711574).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Bonsack_machine.png/960px-Bonsack_machine.png",
        "alt": "동역학 관련 사진 5",
        "credit": "James Albert Bonsack (1859 – 1924) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bonsack_machine.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Table_of_Mechanicks%2C_Cyclopaedia%2C_Volume_2.png/960px-Table_of_Mechanicks%2C_Cyclopaedia%2C_Volume_2.png",
        "alt": "동역학 관련 사진 6",
        "credit": "The drawing is signed 'Fletcher Sculp' · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Table_of_Mechanicks,_Cyclopaedia,_Volume_2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Kinematics_of_Machinery_-_Figure_21.jpg/960px-Kinematics_of_Machinery_-_Figure_21.jpg",
        "alt": "동역학 관련 사진 7",
        "credit": "Franz Reuleaux · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kinematics_of_Machinery_-_Figure_21.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Chainsaw_spring_mount.jpg",
        "alt": "동역학 관련 사진 7",
        "credit": "Unknown · CC SA 1.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chainsaw_spring_mount.jpg"
      }
    ]
  },
  "engineering-thermodynamics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Heat_engine.png",
      "alt": "공업열역학 관련 사진 6",
      "credit": "Gonfer · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Heat_engine.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Carnot_heat_engine_2.svg/960px-Carnot_heat_engine_2.svg.png",
        "alt": "공업열역학 관련 사진 1",
        "credit": "Eric Gaba (Sting - fr:Sting) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carnot_heat_engine_2.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Carnot_engine_%28hot_body_-_working_body_-_cold_body%29.jpg",
        "alt": "공업열역학 관련 사진 3",
        "credit": "Libb Thims (talk) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carnot_engine_(hot_body_-_working_body_-_cold_body).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg/960px-Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg",
        "alt": "공업열역학 관련 사진 4",
        "credit": "Hinnerk R / Hinnerk Rümenapf · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/System_boundary.svg/960px-System_boundary.svg.png",
        "alt": "공업열역학 관련 사진 5",
        "credit": "Original: Wavesmikey / Vectorization: Stannered · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:System_boundary.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Heat_engine.png",
        "alt": "공업열역학 관련 사진 6",
        "credit": "Gonfer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Heat_engine.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Carnot_Efficiency.svg/960px-Carnot_Efficiency.svg.png",
        "alt": "공업열역학 관련 사진 7",
        "credit": "Krishnavedala · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Carnot_Efficiency.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Rankine_cycle_with_superheat.jpg",
        "alt": "공업열역학 관련 사진 7",
        "credit": "Donebythesecondlaw at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rankine_cycle_with_superheat.jpg"
      }
    ]
  },
  "fluid-dynamics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Teardrop_shape.svg/960px-Teardrop_shape.svg.png",
      "alt": "유체역학 관련 사진 1",
      "credit": "Arnero · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Teardrop_shape.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Teardrop_shape.svg/960px-Teardrop_shape.svg.png",
        "alt": "유체역학 관련 사진 1",
        "credit": "Arnero · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Teardrop_shape.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Laminar-turbulent_transition.jpg/960px-Laminar-turbulent_transition.jpg",
        "alt": "유체역학 관련 사진 2",
        "credit": "Gary Settles · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Laminar-turbulent_transition.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Venturi5.svg/960px-Venturi5.svg.png",
        "alt": "유체역학 관련 사진 3",
        "credit": "HappyApple · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Venturi5.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/BernoullisLawDerivationDiagram.svg/960px-BernoullisLawDerivationDiagram.svg.png",
        "alt": "유체역학 관련 사진 4",
        "credit": "MannyMax (original) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BernoullisLawDerivationDiagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Cloud_over_A340_wing.JPG/960px-Cloud_over_A340_wing.JPG",
        "alt": "유체역학 관련 사진 5",
        "credit": "Mgw89 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cloud_over_A340_wing.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Jet_gripper_air-flow.jpg/960px-Jet_gripper_air-flow.jpg",
        "alt": "유체역학 관련 사진 6",
        "credit": "Roman211911 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Jet_gripper_air-flow.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Equal_transit-time_NASA_wrong1_en.svg/960px-Equal_transit-time_NASA_wrong1_en.svg.png",
        "alt": "유체역학 관련 사진 7",
        "credit": "רונאלדיניו המלך · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Equal_transit-time_NASA_wrong1_en.svg"
      }
    ]
  },
  "machine-design": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Eastern_Zhou_Bronze_Ratchet_Gear.jpg/960px-Eastern_Zhou_Bronze_Ratchet_Gear.jpg",
      "alt": "기계설계 관련 사진 1",
      "credit": "Gary Todd · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Eastern_Zhou_Bronze_Ratchet_Gear.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Eastern_Zhou_Bronze_Ratchet_Gear.jpg/960px-Eastern_Zhou_Bronze_Ratchet_Gear.jpg",
        "alt": "기계설계 관련 사진 1",
        "credit": "Gary Todd · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Eastern_Zhou_Bronze_Ratchet_Gear.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Han_Iron_Gears_%289947881746%29.jpg/960px-Han_Iron_Gears_%289947881746%29.jpg",
        "alt": "기계설계 관련 사진 2",
        "credit": "Gary Todd from Xinzheng, China · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Han_Iron_Gears_(9947881746).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Antikythera_Fragment_A_%28Front%29.webp/960px-Antikythera_Fragment_A_%28Front%29.webp",
        "alt": "기계설계 관련 사진 3",
        "credit": "Logg Tandy · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Antikythera_Fragment_A_(Front).webp"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/South-pointing_chariot_%28Science_Museum_model%29.jpg/960px-South-pointing_chariot_%28Science_Museum_model%29.jpg",
        "alt": "기계설계 관련 사진 4",
        "credit": "Andy Dingley · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:South-pointing_chariot_(Science_Museum_model).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Cog_Wheel_and_stone_spindle.jpg/960px-Cog_Wheel_and_stone_spindle.jpg",
        "alt": "기계설계 관련 사진 5",
        "credit": "Felix Haas · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cog_Wheel_and_stone_spindle.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Storckensohn_cog_wheels_closeup.jpg/960px-Storckensohn_cog_wheels_closeup.jpg",
        "alt": "기계설계 관련 사진 6",
        "credit": "Tangopaso · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Storckensohn_cog_wheels_closeup.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Cogwheel_in_Malbork.jpg/960px-Cogwheel_in_Malbork.jpg",
        "alt": "기계설계 관련 사진 7",
        "credit": "DerHexer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cogwheel_in_Malbork.jpg"
      }
    ]
  },
  "control-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Boulton_and_Watt_centrifugal_governor-MJ.jpg/960px-Boulton_and_Watt_centrifugal_governor-MJ.jpg",
      "alt": "제어공학 관련 사진 1",
      "credit": "Dr. Mirko Junge · CC BY 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Boulton_and_Watt_centrifugal_governor-MJ.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Boulton_and_Watt_centrifugal_governor-MJ.jpg/960px-Boulton_and_Watt_centrifugal_governor-MJ.jpg",
        "alt": "제어공학 관련 사진 1",
        "credit": "Dr. Mirko Junge · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Boulton_and_Watt_centrifugal_governor-MJ.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Industrial_control_loop.jpg/960px-Industrial_control_loop.jpg",
        "alt": "제어공학 관련 사진 2",
        "credit": "Dougsim · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Industrial_control_loop.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Ideal_feedback_model.svg/960px-Ideal_feedback_model.svg.png",
        "alt": "제어공학 관련 사진 3",
        "credit": "Me (Intgr) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ideal_feedback_model.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/PID_en.svg/960px-PID_en.svg.png",
        "alt": "제어공학 관련 사진 4",
        "credit": "Arturo Urquizo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PID_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Pneumatische_regelaar.jpg/960px-Pneumatische_regelaar.jpg",
        "alt": "제어공학 관련 사진 6",
        "credit": "Snip3r at Dutch Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pneumatische_regelaar.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Nozzle_and_flapper_proportional_controller.png/960px-Nozzle_and_flapper_proportional_controller.png",
        "alt": "제어공학 관련 사진 7",
        "credit": "Dougsim · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nozzle_and_flapper_proportional_controller.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Mandel_zoom_00_mandelbrot_set.jpg/960px-Mandel_zoom_00_mandelbrot_set.jpg",
        "alt": "제어공학 관련 사진 7",
        "credit": "Created by Wolfgang Beyer with the program Ultra Fractal 3. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mandel_zoom_00_mandelbrot_set.jpg"
      }
    ]
  },
  "electrical-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg/960px-Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg",
      "alt": "전기전자공학 관련 사진 1",
      "credit": "Ikar.us · CC BY 3.0 de · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg/960px-Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg",
        "alt": "전기전자공학 관련 사진 1",
        "credit": "Ikar.us · CC BY 3.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Replica-of-first-transistor.jpg",
        "alt": "전기전자공학 관련 사진 4",
        "credit": "Federal employee · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/MOSFET_Structure.png",
        "alt": "전기전자공학 관련 사진 5",
        "credit": "Brews ohare · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MOSFET_Structure.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Power_pole.jpg/960px-Power_pole.jpg",
        "alt": "전기전자공학 관련 사진 6",
        "credit": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Tamron 28-7 · GFDL 1.2 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Power_pole.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Erdfunkstelle_Raisting_2a.jpg/960px-Erdfunkstelle_Raisting_2a.jpg",
        "alt": "전기전자공학 관련 사진 7",
        "credit": "Richard Bartz, Munich aka Makro Freak · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Erdfunkstelle_Raisting_2a.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Osciloscopio_locomotora.jpg",
        "alt": "전기전자공학 관련 사진 6",
        "credit": "No machine-readable author provided. Tano4595 assumed (based · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Osciloscopio_locomotora.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Space_Shuttle_Columbia_launching.jpg/960px-Space_Shuttle_Columbia_launching.jpg",
        "alt": "전기전자공학 관련 사진 7",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Space_Shuttle_Columbia_launching.jpg"
      }
    ]
  },
  "ee-electromagnetics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lorentz_force_particle.svg/960px-Lorentz_force_particle.svg.png",
      "alt": "전자기학 관련 사진 4",
      "credit": "Maschen · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Lorentz_force_particle.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/VFPt_Solenoid_correct2.svg/960px-VFPt_Solenoid_correct2.svg.png",
        "alt": "전자기학 관련 사진 1",
        "credit": "Geek3 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VFPt_Solenoid_correct2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg/960px-Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg.png",
        "alt": "전자기학 관련 사진 2",
        "credit": "SVG by Indolences. Recoloring and ironing out some glitches  · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stylised_atom_with_three_Bohr_model_orbits_and_stylised_nucleus.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Plasma_globe_60th.jpg/960px-Plasma_globe_60th.jpg",
        "alt": "전자기학 관련 사진 3",
        "credit": "Colin · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plasma_globe_60th.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lorentz_force_particle.svg/960px-Lorentz_force_particle.svg.png",
        "alt": "전자기학 관련 사진 4",
        "credit": "Maschen · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lorentz_force_particle.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Cat_demonstrating_static_cling_with_styrofoam_peanuts.jpg",
        "alt": "전자기학 관련 사진 5",
        "credit": "Original image: Sean McGrath from Saint John, NB, Canada Der · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cat_demonstrating_static_cling_with_styrofoam_peanuts.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/A_Treatise_on_Electricity_and_Magnetism_Volume_2_003.jpg",
        "alt": "전자기학 관련 사진 6",
        "credit": "published by James Clerk Maxwell ( - Cambridge, 5 November 1 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_Treatise_on_Electricity_and_Magnetism_Volume_2_003.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cd/James_Clerk_Maxwell_Statue_Equations.jpg",
        "alt": "전자기학 관련 사진 7",
        "credit": "FF-UK · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:James_Clerk_Maxwell_Statue_Equations.jpg"
      }
    ]
  },
  "circuit-theory": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Ohm%27s_Law_with_Voltage_source_TeX.svg/960px-Ohm%27s_Law_with_Voltage_source_TeX.svg.png",
      "alt": "회로이론 관련 사진 2",
      "credit": "GorillaWarfare · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ohm%27s_Law_with_Voltage_source_TeX.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/VFPt_Solenoid_correct2.svg/960px-VFPt_Solenoid_correct2.svg.png",
        "alt": "회로이론 관련 사진 1",
        "credit": "Geek3 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:VFPt_Solenoid_correct2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Ohm%27s_Law_with_Voltage_source_TeX.svg/960px-Ohm%27s_Law_with_Voltage_source_TeX.svg.png",
        "alt": "회로이론 관련 사진 2",
        "credit": "GorillaWarfare · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ohm%27s_Law_with_Voltage_source_TeX.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Internal_resistance_model.svg/960px-Internal_resistance_model.svg.png",
        "alt": "회로이론 관련 사진 3",
        "credit": "Spinningspark · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Internal_resistance_model.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Ohmsches_Gesetz_in_Georg_Simon_Ohms_Laborbuch.jpg/960px-Ohmsches_Gesetz_in_Georg_Simon_Ohms_Laborbuch.jpg",
        "alt": "회로이론 관련 사진 4",
        "credit": "Lukas Mezger · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ohmsches_Gesetz_in_Georg_Simon_Ohms_Laborbuch.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Electrona_in_crystallo_fluentia.svg/960px-Electrona_in_crystallo_fluentia.svg.png",
        "alt": "회로이론 관련 사진 5",
        "credit": "Rafaelgarcia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electrona_in_crystallo_fluentia.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Ohm_law_mnemonic_principle.svg/960px-Ohm_law_mnemonic_principle.svg.png",
        "alt": "회로이론 관련 사진 6",
        "credit": "Cmglee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ohm_law_mnemonic_principle.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Ohms_law_wheel_WVOA.svg/960px-Ohms_law_wheel_WVOA.svg.png",
        "alt": "회로이론 관련 사진 7",
        "credit": "Per Mejdal Rasmussen · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ohms_law_wheel_WVOA.svg"
      }
    ]
  },
  "signals-and-systems": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Signal_processing_system.png/960px-Signal_processing_system.png",
      "alt": "신호및시스템 관련 사진 1",
      "credit": "Brews ohare · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Signal_processing_system.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Signal_processing_system.png/960px-Signal_processing_system.png",
        "alt": "신호및시스템 관련 사진 1",
        "credit": "Brews ohare · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Signal_processing_system.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Cosine_Series_Plus_Noise.png/960px-Cosine_Series_Plus_Noise.png",
        "alt": "신호및시스템 관련 사진 2",
        "credit": "Fourier1789 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cosine_Series_Plus_Noise.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Cosine_Series_Plus_Noise_TFM.png/960px-Cosine_Series_Plus_Noise_TFM.png",
        "alt": "신호및시스템 관련 사진 3",
        "credit": "Fourier1789 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cosine_Series_Plus_Noise_TFM.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Seismic_Data_Processing.jpg",
        "alt": "신호및시스템 관련 사진 4",
        "credit": "Joshua Doubek · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Seismic_Data_Processing.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/CQT-piano-chord.png",
        "alt": "신호및시스템 관련 사진 5",
        "credit": "Em3rgent0rdr · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CQT-piano-chord.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Sine_voltage.svg/960px-Sine_voltage.svg.png",
        "alt": "신호및시스템 관련 사진 6",
        "credit": "Matthias Krüger · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sine_voltage.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Phase_shift.svg/960px-Phase_shift.svg.png",
        "alt": "신호및시스템 관련 사진 7",
        "credit": "Peppergrower · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Phase_shift.svg"
      }
    ]
  },
  "digital-logic": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Digital-signal-noise.svg/960px-Digital-signal-noise.svg.png",
      "alt": "디지털공학 관련 사진 1",
      "credit": "Avelludo · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Digital-signal-noise.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Digital-signal-noise.svg/960px-Digital-signal-noise.svg.png",
        "alt": "디지털공학 관련 사진 1",
        "credit": "Avelludo · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Digital-signal-noise.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/32/HitachiJ100A.jpg",
        "alt": "디지털공학 관련 사진 2",
        "credit": "C J Cowie at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HitachiJ100A.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Relogio_binario.JPG/960px-Relogio_binario.JPG",
        "alt": "디지털공학 관련 사진 3",
        "credit": "No machine-readable author provided. Orium~commonswiki assum · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Relogio_binario.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/JohnsonCounter2.png",
        "alt": "디지털공학 관련 사진 4",
        "credit": "Pcruce · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:JohnsonCounter2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Register_transfer_level_-_example_toggler.svg/960px-Register_transfer_level_-_example_toggler.svg.png",
        "alt": "디지털공학 관련 사진 5",
        "credit": "Alinja at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Register_transfer_level_-_example_toggler.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/80486dx2-large.jpg/960px-80486dx2-large.jpg",
        "alt": "디지털공학 관련 사진 6",
        "credit": "Die prepared by Matt Britt w:User:Matt Britt = w:User:Uberpe · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:80486dx2-large.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Four_bit_adder_with_carry_lookahead.svg/960px-Four_bit_adder_with_carry_lookahead.svg.png",
        "alt": "디지털공학 관련 사진 7",
        "credit": "Trex4321 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Four_bit_adder_with_carry_lookahead.svg"
      }
    ]
  },
  "electronic-circuits": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Intel_8742_153056995.jpg/960px-Intel_8742_153056995.jpg",
      "alt": "전자회로 관련 사진 1",
      "credit": "Ioan Sameli · CC BY-SA 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Intel_8742_153056995.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Intel_8742_153056995.jpg/960px-Intel_8742_153056995.jpg",
        "alt": "전자회로 관련 사진 1",
        "credit": "Ioan Sameli · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Intel_8742_153056995.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/PExdcr01CJC.jpg",
        "alt": "전자회로 관련 사진 2",
        "credit": "C J Cowie at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PExdcr01CJC.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Common_Base_amplifier.png/960px-Common_Base_amplifier.png",
        "alt": "전자회로 관련 사진 3",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Common_Base_amplifier.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Simple_electrical_schematic_with_Ohms_law.png",
        "alt": "전자회로 관련 사진 4",
        "credit": "Danield101 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simple_electrical_schematic_with_Ohms_law.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/96/Protoboard_circuito_multivibradores.jpg",
        "alt": "전자회로 관련 사진 5",
        "credit": "Josemontero9 - Juan José Montero Rodríguez · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Protoboard_circuito_multivibradores.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Ua741_opamp.jpg/960px-Ua741_opamp.jpg",
        "alt": "전자회로 관련 사진 6",
        "credit": "Teravolt (talk) · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ua741_opamp.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Op-Amp_Internal.svg/960px-Op-Amp_Internal.svg.png",
        "alt": "전자회로 관련 사진 7",
        "credit": "Inductiveload · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Op-Amp_Internal.svg"
      }
    ]
  },
  "communication-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Erdfunkstelle_Raisting_2.jpg/960px-Erdfunkstelle_Raisting_2.jpg",
      "alt": "통신공학 관련 사진 1",
      "credit": "Richard Bartz, Munich aka Makro Freak · CC BY-SA 2.5 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Erdfunkstelle_Raisting_2.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Erdfunkstelle_Raisting_2.jpg/960px-Erdfunkstelle_Raisting_2.jpg",
        "alt": "통신공학 관련 사진 1",
        "credit": "Richard Bartz, Munich aka Makro Freak · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Erdfunkstelle_Raisting_2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/OptischerTelegraf.jpg/960px-OptischerTelegraf.jpg",
        "alt": "통신공학 관련 사진 3",
        "credit": "Lokilech at German Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:OptischerTelegraf.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg",
        "alt": "통신공학 관련 사진 4",
        "credit": "BigRiz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fibreoptic.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Digital_terrestrial_television_standards.svg/960px-Digital_terrestrial_television_standards.svg.png",
        "alt": "통신공학 관련 사진 5",
        "credit": "EnEdC EnEdC · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Digital_terrestrial_television_standards.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/OSI_Model_v1.svg/960px-OSI_Model_v1.svg.png",
        "alt": "통신공학 관련 사진 6",
        "credit": "Offnfopt · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:OSI_Model_v1.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Modulation_categorization.svg/960px-Modulation_categorization.svg.png",
        "alt": "통신공학 관련 사진 7",
        "credit": "Michel Bakni · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Modulation_categorization.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Modulated_radio_signal_frequency_spectrum.svg/960px-Modulated_radio_signal_frequency_spectrum.svg.png",
        "alt": "통신공학 관련 사진 7",
        "credit": "Chetvorno · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Modulated_radio_signal_frequency_spectrum.svg"
      }
    ]
  },
  "power-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/500kV_3-Phase_Transmission_Lines.png/960px-500kV_3-Phase_Transmission_Lines.png",
      "alt": "전력공학 관련 사진 1",
      "credit": "Varistor60 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:500kV_3-Phase_Transmission_Lines.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/500kV_3-Phase_Transmission_Lines.png/960px-500kV_3-Phase_Transmission_Lines.png",
        "alt": "전력공학 관련 사진 1",
        "credit": "Varistor60 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:500kV_3-Phase_Transmission_Lines.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Electricity_grid_simple-_North_America.svg/960px-Electricity_grid_simple-_North_America.svg.png",
        "alt": "전력공학 관련 사진 2",
        "credit": "United States Department of Energy, SVG version by User:J JM · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electricity_grid_simple-_North_America.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Electric_power_transmission_line.JPG/960px-Electric_power_transmission_line.JPG",
        "alt": "전력공학 관련 사진 3",
        "credit": "123df · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Electric_power_transmission_line.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Sample_cross-section_of_high_tension_power_%28pylon%29_line.jpg/960px-Sample_cross-section_of_high_tension_power_%28pylon%29_line.jpg",
        "alt": "전력공학 관련 사진 4",
        "credit": "ClarkMills · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sample_cross-section_of_high_tension_power_(pylon)_line.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/String_of_Electrical_Pylons_in_Webster%2C_Texas.jpg/960px-String_of_Electrical_Pylons_in_Webster%2C_Texas.jpg",
        "alt": "전력공학 관련 사진 5",
        "credit": "Jim Evans · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:String_of_Electrical_Pylons_in_Webster,_Texas.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b5/New_York_utility_lines_in_1890.jpg",
        "alt": "전력공학 관련 사진 6",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:New_York_utility_lines_in_1890.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Tesla_polyphase_AC_500hp_generator_at_1893_exposition.jpg",
        "alt": "전력공학 관련 사진 7",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tesla_polyphase_AC_500hp_generator_at_1893_exposition.jpg"
      }
    ]
  },
  "chemical-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Colonne_distillazione.jpg/960px-Colonne_distillazione.jpg",
      "alt": "화학공학 관련 사진 1",
      "credit": "User:Luigi Chiesa · CC BY 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Colonne_distillazione.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Colonne_distillazione.jpg/960px-Colonne_distillazione.jpg",
        "alt": "화학공학 관련 사진 1",
        "credit": "User:Luigi Chiesa · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Colonne_distillazione.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Fuel_cell_NASA_p48600ac.jpg/960px-Fuel_cell_NASA_p48600ac.jpg",
        "alt": "화학공학 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fuel_cell_NASA_p48600ac.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Chemengg.jpg/960px-Chemengg.jpg",
        "alt": "화학공학 관련 사진 5",
        "credit": "Sunilshamnur · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chemengg.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Simple_distillation_apparatus.svg/960px-Simple_distillation_apparatus.svg.png",
        "alt": "화학공학 관련 사진 6",
        "credit": "Original PNG by User:Quantockgoblin, SVG adaptation by User: · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Zosimos_distillation_equipment.jpg/960px-Zosimos_distillation_equipment.jpg",
        "alt": "화학공학 관련 사진 7",
        "credit": "Unknown Byzantine Greek illustrator, reproduced by Marcelin  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Zosimos_distillation_equipment.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Semi-microscale_distillation.jpg/960px-Semi-microscale_distillation.jpg",
        "alt": "화학공학 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Semi-microscale_distillation.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Bubble_Cap_Trays.PNG",
        "alt": "화학공학 관련 사진 7",
        "credit": "H Padleckas created this image file in the middle of Novembe · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bubble_Cap_Trays.PNG"
      }
    ]
  },
  "transport-phenomena": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Hot_metalwork.jpg/960px-Hot_metalwork.jpg",
      "alt": "전달현상 관련 사진 3",
      "credit": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Tamron 28-7 · GFDL 1.2 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Hot_metalwork.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Convection-snapshot.png",
        "alt": "전달현상 관련 사진 1",
        "credit": "The original uploader was Harroschmeling at German Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Convection-snapshot.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Heat-transmittance-means2.jpg",
        "alt": "전달현상 관련 사진 2",
        "credit": "Kmecfiunit, cmglee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Heat-transmittance-means2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Hot_metalwork.jpg/960px-Hot_metalwork.jpg",
        "alt": "전달현상 관련 사진 3",
        "credit": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Tamron 28-7 · GFDL 1.2 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hot_metalwork.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Lightning_in_Arlington.jpg/960px-Lightning_in_Arlington.jpg",
        "alt": "전달현상 관련 사진 4",
        "credit": "Postdlf · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lightning_in_Arlington.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/18/Kochendes_wasser02.jpg",
        "alt": "전달현상 관련 사진 5",
        "credit": "user:Markus Schweiss · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kochendes_wasser02.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Heat_engine.png",
        "alt": "전달현상 관련 사진 7",
        "credit": "Gonfer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Heat_engine.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Krzywa_ostygania.svg/960px-Krzywa_ostygania.svg.png",
        "alt": "전달현상 관련 사진 7",
        "credit": "Mpfiz · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Krzywa_ostygania.svg"
      }
    ]
  },
  "reaction-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Jpg250210929-1120373.png/960px-Jpg250210929-1120373.png",
      "alt": "반응공학 관련 사진 1",
      "credit": "Agriculturalengineer96 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Jpg250210929-1120373.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Jpg250210929-1120373.png/960px-Jpg250210929-1120373.png",
        "alt": "반응공학 관련 사진 1",
        "credit": "Agriculturalengineer96 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Jpg250210929-1120373.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Batch_reactor.2.jpg",
        "alt": "반응공학 관련 사진 2",
        "credit": "Echis at English Wikipedia · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Batch_reactor.2.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Final_half_coil_vessel.JPG",
        "alt": "반응공학 관련 사진 3",
        "credit": "User:Echis · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Final_half_coil_vessel.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Pipe-PFR.svg/960px-Pipe-PFR.svg.png",
        "alt": "반응공학 관련 사진 5",
        "credit": "User A1 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pipe-PFR.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Catalysts.JPG/960px-Catalysts.JPG",
        "alt": "반응공학 관련 사진 6",
        "credit": "Shubhrapdil · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Catalysts.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Low_Temperature_Oxidation_Catalyst.jpeg/960px-Low_Temperature_Oxidation_Catalyst.jpeg",
        "alt": "반응공학 관련 사진 7",
        "credit": "NASA Langley Research Center · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Low_Temperature_Oxidation_Catalyst.jpeg"
      }
    ]
  },
  "separation-processes": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Simple_distillation_apparatus.svg/960px-Simple_distillation_apparatus.svg.png",
      "alt": "분리공정 관련 사진 1",
      "credit": "Original PNG by User:Quantockgoblin, SVG adaptation by User: · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Simple_distillation_apparatus.svg/960px-Simple_distillation_apparatus.svg.png",
        "alt": "분리공정 관련 사진 1",
        "credit": "Original PNG by User:Quantockgoblin, SVG adaptation by User: · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Zosimos_distillation_equipment.jpg/960px-Zosimos_distillation_equipment.jpg",
        "alt": "분리공정 관련 사진 2",
        "credit": "Unknown Byzantine Greek illustrator, reproduced by Marcelin  · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Zosimos_distillation_equipment.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Hieronymus_Brunschwig_Liber_de_arte_Distillandi_CHF_AQ13x3.jpg/960px-Hieronymus_Brunschwig_Liber_de_arte_Distillandi_CHF_AQ13x3.jpg",
        "alt": "분리공정 관련 사진 3",
        "credit": "Hieronymus Brunschwig · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hieronymus_Brunschwig_Liber_de_arte_Distillandi_CHF_AQ13x3.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/My_retort.jpg",
        "alt": "분리공정 관련 사진 4",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:My_retort.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Distillation_by_Retort.png",
        "alt": "분리공정 관련 사진 5",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Distillation_by_Retort.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/UkrainianVodkaStill.jpg/960px-UkrainianVodkaStill.jpg",
        "alt": "분리공정 관련 사진 6",
        "credit": "Arne Hückelheim · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UkrainianVodkaStill.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Vacuum_distillation_of_DMSO_at_70C.jpg",
        "alt": "분리공정 관련 사진 7",
        "credit": "Rifleman 82 at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vacuum_distillation_of_DMSO_at_70C.jpg"
      }
    ]
  },
  "process-control": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Functional_levels_of_a_Distributed_Control_System.svg/960px-Functional_levels_of_a_Distributed_Control_System.svg.png",
      "alt": "공정제어 관련 사진 2",
      "credit": "Daniele Pugliesi · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Functional_levels_of_a_Distributed_Control_System.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Functional_levels_of_a_Distributed_Control_System.svg/960px-Functional_levels_of_a_Distributed_Control_System.svg.png",
        "alt": "공정제어 관련 사진 2",
        "credit": "Daniele Pugliesi · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Functional_levels_of_a_Distributed_Control_System.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Smart_current_loop_positioner.png/960px-Smart_current_loop_positioner.png",
        "alt": "공정제어 관련 사진 3",
        "credit": "Dougsim · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Smart_current_loop_positioner.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Auxostat_schematic.svg/960px-Auxostat_schematic.svg.png",
        "alt": "공정제어 관련 사진 4",
        "credit": "GYassineMrabetTalk✉ · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Auxostat_schematic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/PID_en.svg/960px-PID_en.svg.png",
        "alt": "공정제어 관련 사진 5",
        "credit": "Arturo Urquizo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PID_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Pneumatische_regelaar.jpg/960px-Pneumatische_regelaar.jpg",
        "alt": "공정제어 관련 사진 7",
        "credit": "Snip3r at Dutch Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pneumatische_regelaar.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Change_with_Ki.png",
        "alt": "공정제어 관련 사진 7",
        "credit": "Skorkmaz · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Change_with_Ki.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Change_with_Kd.png",
        "alt": "공정제어 관련 사진 7",
        "credit": "Skorkmaz · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Change_with_Kd.png"
      }
    ]
  },
  "civil-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Cincinnati-roebling-suspension-bridge.jpg/960px-Cincinnati-roebling-suspension-bridge.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "토목공학 대표 사진",
      "credit": "Derek Jensen (Tysto) · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Cincinnati-roebling-suspension-bridge.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Cincinnati-roebling-suspension-bridge.jpg/960px-Cincinnati-roebling-suspension-bridge.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "토목공학 대표 사진",
        "credit": "Derek Jensen (Tysto) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cincinnati-roebling-suspension-bridge.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pont_du_Gard_BLS.jpg/960px-Pont_du_Gard_BLS.jpg",
        "alt": "토목공학 관련 사진 3",
        "credit": "Benh LIEU SONG (Flickr) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pont_du_Gard_BLS.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/960px-Chichen_Itza_3.jpg",
        "alt": "토목공학 관련 사진 4",
        "credit": "Daniel Schwen · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chichen_Itza_3.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Akashi-kaikyo_bridge3.jpg",
        "alt": "토목공학 관련 사진 7",
        "credit": "The original uploader was Sam at English Wikipedia. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Akashi-kaikyo_bridge3.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/PontBailey.jpg/960px-PontBailey.jpg",
        "alt": "토목공학 관련 사진 5",
        "credit": "Unknown · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PontBailey.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Old_Market_Roundabout%2C_Bristol.jpg/960px-Old_Market_Roundabout%2C_Bristol.jpg",
        "alt": "토목공학 관련 사진 6",
        "credit": "Arpingstone · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Old_Market_Roundabout,_Bristol.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Bridge_Alcantara.JPG/960px-Bridge_Alcantara.JPG",
        "alt": "토목공학 관련 사진 7",
        "credit": "Dantla from de.wikipedia · GFDL · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bridge_Alcantara.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Oosterscheldekering%2C_Netherlands.JPG/960px-Oosterscheldekering%2C_Netherlands.JPG",
        "alt": "토목공학 관련 사진 7",
        "credit": "Donar Reiskoffer · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Oosterscheldekering,_Netherlands.JPG"
      }
    ]
  },
  "structural-mechanics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/SpaceFrame02.png",
      "alt": "구조역학 관련 사진 1",
      "credit": "Unknown · CC BY-SA 1.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:SpaceFrame02.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/SpaceFrame02.png",
        "alt": "구조역학 관련 사진 1",
        "credit": "Unknown · CC BY-SA 1.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SpaceFrame02.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Caterham7spaceframe-front.jpg/960px-Caterham7spaceframe-front.jpg",
        "alt": "구조역학 관련 사진 2",
        "credit": "Brian Snelson · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Caterham7spaceframe-front.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Bending.svg/960px-Bending.svg.png",
        "alt": "구조역학 관련 사진 3",
        "credit": "Bending.png: Daniel De Leon Martinez (INCORRECT - SEE BELOW) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bending.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/BeamDiagram.svg/960px-BeamDiagram.svg.png",
        "alt": "구조역학 관련 사진 4",
        "credit": "TheOtherJesse · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BeamDiagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Parallam_support_beam.jpg/960px-Parallam_support_beam.jpg",
        "alt": "구조역학 관련 사진 5",
        "credit": "Simon Mer · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Parallam_support_beam.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Ahmaskoski_road_bridge.JPG/960px-Ahmaskoski_road_bridge.JPG",
        "alt": "구조역학 관련 사진 6",
        "credit": "SeppVei · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ahmaskoski_road_bridge.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/RRTrussBridgeSideView.jpg",
        "alt": "구조역학 관련 사진 7",
        "credit": "Image by en:User:Leonard G. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:RRTrussBridgeSideView.jpg"
      }
    ]
  },
  "soil-mechanics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Leaning_Tower_of_Pisa_JD03092007.jpg/960px-Leaning_Tower_of_Pisa_JD03092007.jpg",
      "alt": "토질역학 관련 사진 1",
      "credit": "Jan Drewes (www.jandrewes.de) · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Leaning_Tower_of_Pisa_JD03092007.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Leaning_Tower_of_Pisa_JD03092007.jpg/960px-Leaning_Tower_of_Pisa_JD03092007.jpg",
        "alt": "토질역학 관련 사진 1",
        "credit": "Jan Drewes (www.jandrewes.de) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Leaning_Tower_of_Pisa_JD03092007.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/FEMA_-_40655_-_USACOE_in_Valley_City%2C_ND_inspecting_a_dike.jpg/960px-FEMA_-_40655_-_USACOE_in_Valley_City%2C_ND_inspecting_a_dike.jpg",
        "alt": "토질역학 관련 사진 2",
        "credit": "Patsy Lynch · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FEMA_-_40655_-_USACOE_in_Valley_City,_ND_inspecting_a_dike.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/BAB_A73_BW57-1_Schachtbau.jpg/960px-BAB_A73_BW57-1_Schachtbau.jpg",
        "alt": "토질역학 관련 사진 3",
        "credit": "Ralf Saalmueller · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BAB_A73_BW57-1_Schachtbau.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Fox-Gletscher1.jpg",
        "alt": "토질역학 관련 사진 4",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fox-Gletscher1.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Estructura-suelo.jpg",
        "alt": "토질역학 관련 사진 5",
        "credit": "Carlosblh · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Estructura-suelo.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Laboratory_sieves_BMK.jpg/960px-Laboratory_sieves_BMK.jpg",
        "alt": "토질역학 관련 사진 6",
        "credit": "User:BMK · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Laboratory_sieves_BMK.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Soil-phase-diagram.svg/960px-Soil-phase-diagram.svg.png",
        "alt": "토질역학 관련 사진 7",
        "credit": "Derivative work: 5d7ygtr09h Sjhan81 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soil-phase-diagram.svg"
      }
    ]
  },
  "hydraulics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Hydraulics_and_other_studies_%28en%29.svg/960px-Hydraulics_and_other_studies_%28en%29.svg.png",
      "alt": "수리학 관련 사진 1",
      "credit": "User:青子守歌 · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Hydraulics_and_other_studies_(en).svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Hydraulics_and_other_studies_%28en%29.svg/960px-Hydraulics_and_other_studies_%28en%29.svg.png",
        "alt": "수리학 관련 사진 1",
        "credit": "User:青子守歌 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hydraulics_and_other_studies_(en).svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/Open_Channel.png",
        "alt": "수리학 관련 사진 2",
        "credit": "Soroush90gh · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Open_Channel.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Table_of_Hydraulics_and_Hydrostatics%2C_Cyclopaedia%2C_Volume_1.jpg/960px-Table_of_Hydraulics_and_Hydrostatics%2C_Cyclopaedia%2C_Volume_1.jpg",
        "alt": "수리학 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Table_of_Hydraulics_and_Hydrostatics,_Cyclopaedia,_Volume_1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Tuebingen-gerstenmuehle.jpg/960px-Tuebingen-gerstenmuehle.jpg",
        "alt": "수리학 관련 사진 4",
        "credit": "Björn Appel, username Warden · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tuebingen-gerstenmuehle.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/06/Sigiriya_moat_and_garden2.jpg",
        "alt": "수리학 관련 사진 5",
        "credit": "The original uploader was Shoka at English Wikipedia. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sigiriya_moat_and_garden2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Segovia_Aqueduct.JPG/960px-Segovia_Aqueduct.JPG",
        "alt": "수리학 관련 사진 6",
        "credit": "Bluedog423 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Segovia_Aqueduct.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Arizona_cap_canal.jpg",
        "alt": "수리학 관련 사진 7",
        "credit": "Public domainPublic domainfalsefalse This article or image c · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Arizona_cap_canal.jpg"
      }
    ]
  },
  "reinforced-concrete": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Talbruecke-Bruenn_2005-08-04.jpg/960px-Talbruecke-Bruenn_2005-08-04.jpg",
      "alt": "철근콘크리트 관련 사진 1",
      "credit": "Photos: Benutzer:Störfix. Combination: Florian.Arnd · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Talbruecke-Bruenn_2005-08-04.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Talbruecke-Bruenn_2005-08-04.jpg/960px-Talbruecke-Bruenn_2005-08-04.jpg",
        "alt": "철근콘크리트 관련 사진 1",
        "credit": "Photos: Benutzer:Störfix. Combination: Florian.Arnd · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Talbruecke-Bruenn_2005-08-04.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/43/MIT_4.401_Introduction_to_Building_Technology%2C_Spring_2006_-_Reinforced_and_Prestressed_Concrete_-_3048302726.jpg",
        "alt": "철근콘크리트 관련 사진 2",
        "credit": "mitopencourseware · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MIT_4.401_Introduction_to_Building_Technology,_Spring_2006_-_Reinforced_and_Prestressed_Concrete_-_3048302726.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Expo58_building_Philips.jpg/960px-Expo58_building_Philips.jpg",
        "alt": "철근콘크리트 관련 사진 3",
        "credit": "Wouter Hagens · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Expo58_building_Philips.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Saint-Denis_-_Maison_Fran%C3%A7ois_Coignet_-1.JPG/960px-Saint-Denis_-_Maison_Fran%C3%A7ois_Coignet_-1.JPG",
        "alt": "철근콘크리트 관련 사진 4",
        "credit": "MOSSOT · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Saint-Denis_-_Maison_Fran%C3%A7ois_Coignet_-1.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Maison_de_logement_des_ouvriers_de_l%27usine_Coignet_2020_6.jpg/960px-Maison_de_logement_des_ouvriers_de_l%27usine_Coignet_2020_6.jpg",
        "alt": "철근콘크리트 관련 사진 5",
        "credit": "Artvill · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Maison_de_logement_des_ouvriers_de_l%27usine_Coignet_2020_6.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/SagradaFamiliaRoof2.jpg/960px-SagradaFamiliaRoof2.jpg",
        "alt": "철근콘크리트 관련 사진 6",
        "credit": "Etan J. Tal · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SagradaFamiliaRoof2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/O_Cristo_Redentor.JPG/960px-O_Cristo_Redentor.JPG",
        "alt": "철근콘크리트 관련 사진 7",
        "credit": "KátiaLira · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:O_Cristo_Redentor.JPG"
      }
    ]
  },
  "materials-science": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Diamond_cuboctahedron.jpg/960px-Diamond_cuboctahedron.jpg",
      "alt": "신소재공학 관련 사진 1",
      "credit": "Ludvig14 · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Diamond_cuboctahedron.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Diamond_cuboctahedron.jpg/960px-Diamond_cuboctahedron.jpg",
        "alt": "신소재공학 관련 사진 1",
        "credit": "Ludvig14 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diamond_cuboctahedron.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Materials_classification.svg/960px-Materials_classification.svg.png",
        "alt": "신소재공학 관련 사진 2",
        "credit": "raster original by Mohanp06vectorization by B. Jankuloski. · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Materials_classification.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Sword_bronze_age_%282nd_version%29.jpg/960px-Sword_bronze_age_%282nd_version%29.jpg",
        "alt": "신소재공학 관련 사진 3",
        "credit": "User:Calame · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sword_bronze_age_(2nd_version).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Materials_science_tetrahedron%3Bstructure%2C_processing%2C_performance%2C_and_proprerties.svg/960px-Materials_science_tetrahedron%3Bstructure%2C_processing%2C_performance%2C_and_proprerties.svg.png",
        "alt": "신소재공학 관련 사진 4",
        "credit": "Dhatfield · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Materials_science_tetrahedron;structure,_processing,_performance,_and_proprerties.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/54/Perovskite.jpg",
        "alt": "신소재공학 관련 사진 5",
        "credit": "Cadmium at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Perovskite.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Buckminsterfullerene-perspective-3D-balls.png/960px-Buckminsterfullerene-perspective-3D-balls.png",
        "alt": "신소재공학 관련 사진 6",
        "credit": "Benjah-bmm27 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Buckminsterfullerene-perspective-3D-balls.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/77/Pearlite.jpg",
        "alt": "신소재공학 관련 사진 7",
        "credit": "Michelshock · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pearlite.jpg"
      }
    ]
  },
  "crystallography": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/Stohrem.jpg",
      "alt": "결정학 관련 사진 1",
      "credit": "Own work by Materialscientist · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Stohrem.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/Stohrem.jpg",
        "alt": "결정학 관련 사진 1",
        "credit": "Own work by Materialscientist · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stohrem.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/EBSD_%28001%29_Si.png/960px-EBSD_%28001%29_Si.png",
        "alt": "결정학 관련 사진 2",
        "credit": "FuzzyMagma · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EBSD_(001)_Si.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Sodium-chloride-3D-ionic.png/960px-Sodium-chloride-3D-ionic.png",
        "alt": "결정학 관련 사진 3",
        "credit": "Benjah-bmm27 (talk · contribs) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sodium-chloride-3D-ionic.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Lattic_simple_cubic.svg/960px-Lattic_simple_cubic.svg.png",
        "alt": "결정학 관련 사진 4",
        "credit": "Bas Zoetekouw at English Wikipedia · BSD · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lattic_simple_cubic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Lattice_body_centered_cubic.svg/960px-Lattice_body_centered_cubic.svg.png",
        "alt": "결정학 관련 사진 5",
        "credit": "Bas Zoetekouw at English Wikipedia · BSD · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lattice_body_centered_cubic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Lattice_face_centered_cubic.svg/960px-Lattice_face_centered_cubic.svg.png",
        "alt": "결정학 관련 사진 6",
        "credit": "Baszoetekouw at en.wikipedia · BSD · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lattice_face_centered_cubic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Miller_Indices_Cubes2.svg/960px-Miller_Indices_Cubes2.svg.png",
        "alt": "결정학 관련 사진 7",
        "credit": "Miller_Indices_Cubes.svg: *Indices_miller_plan_exemple_cube. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Miller_Indices_Cubes2.svg"
      }
    ]
  },
  "polymer-materials": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Single_Polymer_Chains_AFM.jpg",
      "alt": "고분자재료 관련 사진 2",
      "credit": "Yurko · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Single_Polymer_Chains_AFM.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Polyacetylene-3D-balls.png/960px-Polyacetylene-3D-balls.png",
        "alt": "고분자재료 관련 사진 1",
        "credit": "Ben Mills and Jynto · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Polyacetylene-3D-balls.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Single_Polymer_Chains_AFM.jpg",
        "alt": "고분자재료 관련 사진 2",
        "credit": "Yurko · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Single_Polymer_Chains_AFM.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/XBio_illustration_%E2%80%93_Polymer.png/960px-XBio_illustration_%E2%80%93_Polymer.png",
        "alt": "고분자재료 관련 사진 3",
        "credit": "explorebiology · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:XBio_illustration_%E2%80%93_Polymer.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Styrene-butadiene_chain2.png/960px-Styrene-butadiene_chain2.png",
        "alt": "고분자재료 관련 사진 4",
        "credit": "Gmrozz · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Styrene-butadiene_chain2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Polymerization_classification_ENmod.png/960px-Polymerization_classification_ENmod.png",
        "alt": "고분자재료 관련 사진 5",
        "credit": "SPT JanMerna · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Polymerization_classification_ENmod.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Polymerstruktur-teilkristallin.svg/960px-Polymerstruktur-teilkristallin.svg.png",
        "alt": "고분자재료 관련 사진 6",
        "credit": "Roland.chem · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Polymerstruktur-teilkristallin.svg"
      }
    ]
  },
  "metallic-materials": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Pouring_gold.jpg/960px-Pouring_gold.jpg",
      "alt": "금속재료 관련 사진 2",
      "credit": "Allen Drebert · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Pouring_gold.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Pouring_gold.jpg/960px-Pouring_gold.jpg",
        "alt": "금속재료 관련 사진 2",
        "credit": "Allen Drebert · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pouring_gold.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Grave_offerings.jpg/960px-Grave_offerings.jpg",
        "alt": "금속재료 관련 사진 3",
        "credit": "ChernorizetsHrabar · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Grave_offerings.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Metal_production_in_Ancient_Middle_East.svg/960px-Metal_production_in_Ancient_Middle_East.svg.png",
        "alt": "금속재료 관련 사진 4",
        "credit": "Regs_productoras_de_metales_en_la_Edad_Antigua_en_Oriente_Me · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Metal_production_in_Ancient_Middle_East.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Yuan_Dynasty_-_waterwheels_and_smelting.png",
        "alt": "금속재료 관련 사진 5",
        "credit": "Wang Zhen · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Yuan_Dynasty_-_waterwheels_and_smelting.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Iron_electrolytic_and_1cm3_cube.jpg/960px-Iron_electrolytic_and_1cm3_cube.jpg",
        "alt": "금속재료 관련 사진 6",
        "credit": "Alchemist-hp (talk) (www.pse-mendelejew.de) · FAL · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Iron_electrolytic_and_1cm3_cube.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Bochumer_Verein-08-50124.jpg/960px-Bochumer_Verein-08-50124.jpg",
        "alt": "금속재료 관련 사진 7",
        "credit": "Rainer Halama · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bochumer_Verein-08-50124.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/LightningVolt_Iron_Ore_Pellets.jpg",
        "alt": "금속재료 관련 사진 7",
        "credit": "Photo by Lars Lentz · CC BY-SA 1.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LightningVolt_Iron_Ore_Pellets.jpg"
      }
    ]
  },
  "materials-mechanics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Compressive_tensile_shear_loading.svg/960px-Compressive_tensile_shear_loading.svg.png",
      "alt": "재료역학 관련 사진 1",
      "credit": "Daniel M. Short · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Compressive_tensile_shear_loading.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Compressive_tensile_shear_loading.svg/960px-Compressive_tensile_shear_loading.svg.png",
        "alt": "재료역학 관련 사진 1",
        "credit": "Daniel M. Short · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Compressive_tensile_shear_loading.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Tension_test.svg/960px-Tension_test.svg.png",
        "alt": "재료역학 관련 사진 2",
        "credit": "RicHard-59 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tension_test.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Tensile_testing_on_a_coir_composite.jpg/960px-Tensile_testing_on_a_coir_composite.jpg",
        "alt": "재료역학 관련 사진 3",
        "credit": "Kerina yin · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tensile_testing_on_a_coir_composite.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/Tensile_specimen-round_and_flat.jpg",
        "alt": "재료역학 관련 사진 4",
        "credit": "Eprouvettes_traction.jpg: Romary at fr.wikipedia derivative  · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tensile_specimen-round_and_flat.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Al_tensile_test.jpg",
        "alt": "재료역학 관련 사진 5",
        "credit": "Sigmund · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Al_tensile_test.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Tensile_specimen_shoulders.svg/960px-Tensile_specimen_shoulders.svg.png",
        "alt": "재료역학 관련 사진 6",
        "credit": "Wizard191 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tensile_specimen_shoulders.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Tensile_specimen_nomenclature.svg/960px-Tensile_specimen_nomenclature.svg.png",
        "alt": "재료역학 관련 사진 7",
        "credit": "Wizard191 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tensile_specimen_nomenclature.svg"
      }
    ]
  },
  "computer-science": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Lambda_calculus-Church_numerals.png",
      "alt": "컴퓨터공학 관련 사진 1",
      "credit": "Isaac David · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Lambda_calculus-Church_numerals.png"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Lambda_calculus-Church_numerals.png",
        "alt": "컴퓨터공학 관련 사진 1",
        "credit": "Isaac David · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lambda_calculus-Church_numerals.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Artificial_neural_network.svg/960px-Artificial_neural_network.svg.png",
        "alt": "컴퓨터공학 관련 사진 2",
        "credit": "en:User:Cburnett · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Artificial_neural_network.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Flowchart_structured_programming.svg/960px-Flowchart_structured_programming.svg.png",
        "alt": "컴퓨터공학 관련 사진 3",
        "credit": "User:Kayau · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Flowchart_structured_programming.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg/960px-Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg",
        "alt": "컴퓨터공학 관련 사진 4",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Hud_on_the_cat.jpg",
        "alt": "컴퓨터공학 관련 사진 5",
        "credit": "US Navy pilot · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hud_on_the_cat.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Csg_tree.png",
        "alt": "컴퓨터공학 관련 사진 6",
        "credit": "User:Zottie · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Csg_tree.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Lorenz_attractor_yb.svg/960px-Lorenz_attractor_yb.svg.png",
        "alt": "컴퓨터공학 관련 사진 7",
        "credit": "Wikimol, Dschwen · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lorenz_attractor_yb.svg"
      }
    ]
  },
  "data-structures": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Hash_table_3_1_1_0_1_0_0_SP.svg/960px-Hash_table_3_1_1_0_1_0_0_SP.svg.png",
      "alt": "자료구조 관련 사진 1",
      "credit": "Jorge Stolfi · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Hash_table_3_1_1_0_1_0_0_SP.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Hash_table_3_1_1_0_1_0_0_SP.svg/960px-Hash_table_3_1_1_0_1_0_0_SP.svg.png",
        "alt": "자료구조 관련 사진 1",
        "credit": "Jorge Stolfi · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hash_table_3_1_1_0_1_0_0_SP.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Python_3._The_standard_type_hierarchy-en.svg/960px-Python_3._The_standard_type_hierarchy-en.svg.png",
        "alt": "자료구조 관련 사진 2",
        "credit": "Максим Пе · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Python_3._The_standard_type_hierarchy-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Binary_tree_v2.svg/960px-Binary_tree_v2.svg.png",
        "alt": "자료구조 관련 사진 3",
        "credit": "Radke7CB · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Binary_tree_v2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Full_binary.svg/960px-Full_binary.svg.png",
        "alt": "자료구조 관련 사진 4",
        "credit": "Tmigler · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Full_binary.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Waldburg_Ahnentafel.jpg/960px-Waldburg_Ahnentafel.jpg",
        "alt": "자료구조 관련 사진 5",
        "credit": "AnonymousUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Waldburg_Ahnentafel.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Complete_binary2.svg/960px-Complete_binary2.svg.png",
        "alt": "자료구조 관련 사진 6",
        "credit": "Tmigler, jmatocha · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Complete_binary2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/N-ary_to_binary.svg/960px-N-ary_to_binary.svg.png",
        "alt": "자료구조 관련 사진 7",
        "credit": "CyHawk · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:N-ary_to_binary.svg"
      }
    ]
  },
  "algorithms": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/GCD_through_successive_subtractions.svg/960px-GCD_through_successive_subtractions.svg.png",
      "alt": "알고리즘 관련 사진 1",
      "credit": "Arthur Baelde · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:GCD_through_successive_subtractions.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/GCD_through_successive_subtractions.svg/960px-GCD_through_successive_subtractions.svg.png",
        "alt": "알고리즘 관련 사진 1",
        "credit": "Arthur Baelde · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GCD_through_successive_subtractions.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Diagram_for_the_computation_of_Bernoulli_numbers.jpg/960px-Diagram_for_the_computation_of_Bernoulli_numbers.jpg",
        "alt": "알고리즘 관련 사진 3",
        "credit": "Ada Lovelace · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diagram_for_the_computation_of_Bernoulli_numbers.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Sorting_stability_playing_cards.svg/960px-Sorting_stability_playing_cards.svg.png",
        "alt": "알고리즘 관련 사진 4",
        "credit": "Dcoetzee, WDGraham · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sorting_stability_playing_cards.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Sorting_playing_cards_using_stable_sort.svg/960px-Sorting_playing_cards_using_stable_sort.svg.png",
        "alt": "알고리즘 관련 사진 5",
        "credit": "User:Dcoetzee, User:WDGraham · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sorting_playing_cards_using_stable_sort.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Shell_sorting_algorithm_color_bars.svg/960px-Shell_sorting_algorithm_color_bars.svg.png",
        "alt": "알고리즘 관련 사진 6",
        "credit": "Balu Ertl · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Shell_sorting_algorithm_color_bars.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Bubblesort-edited-color.svg/960px-Bubblesort-edited-color.svg.png",
        "alt": "알고리즘 관련 사진 7",
        "credit": "Pmdumuid · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bubblesort-edited-color.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Konigsberg_bridges.png",
        "alt": "알고리즘 관련 사진 7",
        "credit": "Bogdan Giuşcă · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Konigsberg_bridges.png"
      }
    ]
  },
  "operating-systems": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/IBM_system_360-50_console_-_MfK_Bern.jpg/960px-IBM_system_360-50_console_-_MfK_Bern.jpg",
      "alt": "운영체제 관련 사진 1",
      "credit": "Sandstein · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:IBM_system_360-50_console_-_MfK_Bern.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/IBM_system_360-50_console_-_MfK_Bern.jpg/960px-IBM_system_360-50_console_-_MfK_Bern.jpg",
        "alt": "운영체제 관련 사진 1",
        "credit": "Sandstein · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:IBM_system_360-50_console_-_MfK_Bern.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/MS-Dos_screenshot.png",
        "alt": "운영체제 관련 사진 2",
        "credit": "Ms-dosdir.png Przemub (talk) derivative work: ויקיג'אנקי · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MS-Dos_screenshot.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Kernel_Layout.svg/960px-Kernel_Layout.svg.png",
        "alt": "운영체제 관련 사진 3",
        "credit": "Bobbo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kernel_Layout.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Virtual_memory.svg/960px-Virtual_memory.svg.png",
        "alt": "운영체제 관련 사진 4",
        "credit": "Ehamberg · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Virtual_memory.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Dolphin_FileManager.png/960px-Dolphin_FileManager.png",
        "alt": "운영체제 관련 사진 5",
        "credit": "KDE · GPL · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dolphin_FileManager.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Layers_of_a_Linux_system.png/960px-Layers_of_a_Linux_system.png",
        "alt": "운영체제 관련 사진 6",
        "credit": "Andrew S. Tanenbaum, Herbert Bos · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Layers_of_a_Linux_system.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Diagram_of_a_security_descriptor_for_a_file_on_Windows.png",
        "alt": "운영체제 관련 사진 7",
        "credit": "Andrew S. Tanenbaum, Herbert Bos · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diagram_of_a_security_descriptor_for_a_file_on_Windows.png"
      }
    ]
  },
  "computer-networks": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Internet_map_1024.jpg/960px-Internet_map_1024.jpg",
      "alt": "컴퓨터네트워크 관련 사진 1",
      "credit": "The Opte Project · CC BY 2.5 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Internet_map_1024.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Internet_map_1024.jpg/960px-Internet_map_1024.jpg",
        "alt": "컴퓨터네트워크 관련 사진 1",
        "credit": "The Opte Project · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Internet_map_1024.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg",
        "alt": "컴퓨터네트워크 관련 사진 2",
        "credit": "BigRiz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fibreoptic.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/World_map_of_submarine_cables.png/960px-World_map_of_submarine_cables.png",
        "alt": "컴퓨터네트워크 관련 사진 3",
        "credit": "Rarelibra · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_map_of_submarine_cables.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Wireless_network.jpg",
        "alt": "컴퓨터네트워크 관련 사진 4",
        "credit": "Clawed · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wireless_network.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/ForeRunnerLE_25_ATM_Network_Interface_%281%29.jpg/960px-ForeRunnerLE_25_ATM_Network_Interface_%281%29.jpg",
        "alt": "컴퓨터네트워크 관련 사진 5",
        "credit": "Barcex · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ForeRunnerLE_25_ATM_Network_Interface_(1).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Adsl_connections.jpg/960px-Adsl_connections.jpg",
        "alt": "컴퓨터네트워크 관련 사진 6",
        "credit": "Asim18 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Adsl_connections.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Gateway_firewall.svg/960px-Gateway_firewall.svg.png",
        "alt": "컴퓨터네트워크 관련 사진 7",
        "credit": "Harald Mühlböck · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gateway_firewall.svg"
      }
    ]
  },
  "databases": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/DVD_Rental_Query.png/960px-DVD_Rental_Query.png",
      "alt": "데이터베이스 관련 사진 1",
      "credit": "BernardoSulzbach · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:DVD_Rental_Query.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/DVD_Rental_Query.png/960px-DVD_Rental_Query.png",
        "alt": "데이터베이스 관련 사진 1",
        "credit": "BernardoSulzbach · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DVD_Rental_Query.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/CodasylB.png",
        "alt": "데이터베이스 관련 사진 2",
        "credit": "Jean-Baptiste Waldner · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CodasylB.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Relational_key_SVG.svg/960px-Relational_key_SVG.svg.png",
        "alt": "데이터베이스 관련 사진 3",
        "credit": "IkamusumeFan · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Relational_key_SVG.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Process_of_database_design_v2.png/960px-Process_of_database_design_v2.png",
        "alt": "데이터베이스 관련 사진 4",
        "credit": "Kitman20022002 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Process_of_database_design_v2.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Database_models.jpg/960px-Database_models.jpg",
        "alt": "데이터베이스 관련 사진 5",
        "credit": "Marcel Douwe Dekker · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Database_models.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Traditional_View_of_Data_SVG.svg/960px-Traditional_View_of_Data_SVG.svg.png",
        "alt": "데이터베이스 관련 사진 6",
        "credit": "IkamusumeFan · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Traditional_View_of_Data_SVG.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Relational_database_terms.svg/960px-Relational_database_terms.svg.png",
        "alt": "데이터베이스 관련 사진 7",
        "credit": "User:Booyabazooka · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Relational_database_terms.svg"
      }
    ]
  },
  "industrial-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/A321_final_assembly_%289351765668%29.jpg/960px-A321_final_assembly_%289351765668%29.jpg",
      "alt": "산업공학 관련 사진 2",
      "credit": "DearEdward from New York, NY, USA · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:A321_final_assembly_(9351765668).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/A321_final_assembly_%289351765668%29.jpg/960px-A321_final_assembly_%289351765668%29.jpg",
        "alt": "산업공학 관련 사진 2",
        "credit": "DearEdward from New York, NY, USA · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A321_final_assembly_(9351765668).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Final_assembly_3.jpg/960px-Final_assembly_3.jpg",
        "alt": "산업공학 관련 사진 3",
        "credit": "Brian Snelson · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Final_assembly_3.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/PulleyShip.JPG/960px-PulleyShip.JPG",
        "alt": "산업공학 관련 사진 4",
        "credit": "GK Bloemsma · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PulleyShip.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/A-line1913.jpg/960px-A-line1913.jpg",
        "alt": "산업공학 관련 사진 6",
        "credit": "Ford company · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A-line1913.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Liberator_B_Mk.I_in_RAF_service_23_03_05.jpg/960px-Liberator_B_Mk.I_in_RAF_service_23_03_05.jpg",
        "alt": "산업공학 관련 사진 7",
        "credit": "The original uploader was Bzuk at English Wikipedia. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Liberator_B_Mk.I_in_RAF_service_23_03_05.jpg"
      }
    ]
  },
  "operations-research": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Pantos_Logistics_-_Warehouse_picture.jpg/960px-Pantos_Logistics_-_Warehouse_picture.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "alt": "운영연구 대표 사진",
      "credit": "Romlogistics · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Pantos_Logistics_-_Warehouse_picture.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Pantos_Logistics_-_Warehouse_picture.jpg/960px-Pantos_Logistics_-_Warehouse_picture.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "alt": "운영연구 대표 사진",
        "credit": "Romlogistics · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pantos_Logistics_-_Warehouse_picture.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Liberator_B_Mk.I_in_RAF_service_23_03_05.jpg/960px-Liberator_B_Mk.I_in_RAF_service_23_03_05.jpg",
        "alt": "운영연구 관련 사진 1",
        "credit": "The original uploader was Bzuk at English Wikipedia. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Liberator_B_Mk.I_in_RAF_service_23_03_05.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/33/Kammhuber_Line_Map_-_Agent_Tegal.png",
        "alt": "운영연구 관련 사진 2",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kammhuber_Line_Map_-_Agent_Tegal.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Linear_optimization_in_a_2-dimensional_polytope.svg/960px-Linear_optimization_in_a_2-dimensional_polytope.svg.png",
        "alt": "운영연구 관련 사진 3",
        "credit": "Ylloh · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linear_optimization_in_a_2-dimensional_polytope.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/3dpoly.svg/960px-3dpoly.svg.png",
        "alt": "운영연구 관련 사진 4",
        "credit": "Xorx77 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:3dpoly.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Linear_programming_feasible_region_farmer_example.svg/960px-Linear_programming_feasible_region_farmer_example.svg.png",
        "alt": "운영연구 관련 사진 6",
        "credit": "Cmglee · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linear_programming_feasible_region_farmer_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Max_paraboloid.svg/960px-Max_paraboloid.svg.png",
        "alt": "운영연구 관련 사진 7",
        "credit": "IkamusumeFan · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Max_paraboloid.svg"
      }
    ]
  },
  "production-management": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Production_Cycle.jpg",
      "alt": "생산관리 관련 사진 1",
      "credit": "User:Kamesh15, 2014 · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Production_Cycle.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Production_Cycle.jpg",
        "alt": "생산관리 관련 사진 1",
        "credit": "User:Kamesh15, 2014 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Production_Cycle.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Planning_department_bulletin_board%2C_1911.jpg",
        "alt": "생산관리 관련 사진 2",
        "credit": "Photograph by Richard A. Ade · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Planning_department_bulletin_board,_1911.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Teenage_Engineering_Pocket_Operators_-_PO-14_sub_%26_stock_cartons_-_2015_NAMM_Show.jpg/960px-Teenage_Engineering_Pocket_Operators_-_PO-14_sub_%26_stock_cartons_-_2015_NAMM_Show.jpg",
        "alt": "생산관리 관련 사진 3",
        "credit": "Pete Brown from Gambrills, MD, USA · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Teenage_Engineering_Pocket_Operators_-_PO-14_sub_%26_stock_cartons_-_2015_NAMM_Show.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Ledger.png/960px-Ledger.png",
        "alt": "생산관리 관련 사진 4",
        "credit": "RaphaelQS · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ledger.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Wolfsburg_VW-Werk.jpg/960px-Wolfsburg_VW-Werk.jpg",
        "alt": "생산관리 관련 사진 5",
        "credit": "AndreasPraefcke · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wolfsburg_VW-Werk.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Zilina_zapalkaren.jpg",
        "alt": "생산관리 관련 사진 6",
        "credit": "Juloml · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Zilina_zapalkaren.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/View_of_the_entrance_to_the_Arsenal_by_Canaletto%2C_1732.jpg/960px-View_of_the_entrance_to_the_Arsenal_by_Canaletto%2C_1732.jpg",
        "alt": "생산관리 관련 사진 7",
        "credit": "Giovanni Antonio Canal · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:View_of_the_entrance_to_the_Arsenal_by_Canaletto,_1732.jpg"
      }
    ]
  },
  "quality-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Example_Control_Chart_-_DSE_Si_Etch.jpg/960px-Example_Control_Chart_-_DSE_Si_Etch.jpg",
      "alt": "품질공학 관련 사진 3",
      "credit": "DeminJanu · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Example_Control_Chart_-_DSE_Si_Etch.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Example_Control_Chart_-_DSE_Si_Etch.jpg/960px-Example_Control_Chart_-_DSE_Si_Etch.jpg",
        "alt": "품질공학 관련 사진 3",
        "credit": "DeminJanu · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Example_Control_Chart_-_DSE_Si_Etch.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Factory.svg/960px-Factory.svg.png",
        "alt": "품질공학 관련 사진 4",
        "credit": "Howard Cheng · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Factory.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Six_sigma-2.svg/960px-Six_sigma-2.svg.png",
        "alt": "품질공학 관련 사진 5",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Six_sigma-2.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Xbar_chart_for_a_paired_xbar_and_s_chart.svg/960px-Xbar_chart_for_a_paired_xbar_and_s_chart.svg.png",
        "alt": "품질공학 관련 사진 6",
        "credit": "DanielPenfield · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Xbar_chart_for_a_paired_xbar_and_s_chart.svg"
      }
    ]
  },
  "ergonomics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Ergonomic_Workstation.svg/960px-Ergonomic_Workstation.svg.png",
      "alt": "인간공학 관련 사진 1",
      "credit": "Marcel Kollmar &amp; Partynia · CC BY-SA 3.0 de · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Ergonomic_Workstation.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Ergonomic_Workstation.svg/960px-Ergonomic_Workstation.svg.png",
        "alt": "인간공학 관련 사진 1",
        "credit": "Marcel Kollmar &amp; Partynia · CC BY-SA 3.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ergonomic_Workstation.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Lifting_and_lowering_risk_filter.png/960px-Lifting_and_lowering_risk_filter.png",
        "alt": "인간공학 관련 사진 2",
        "credit": "Crown copyright 2016, available under Open Government Licenc · OGL v1.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lifting_and_lowering_risk_filter.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Microsoft_Natural_Ergonomic_Keyboard_4000.png/960px-Microsoft_Natural_Ergonomic_Keyboard_4000.png",
        "alt": "인간공학 관련 사진 3",
        "credit": "DraugTheWhopper · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Microsoft_Natural_Ergonomic_Keyboard_4000.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/HumanProcessorModel.svg/960px-HumanProcessorModel.svg.png",
        "alt": "인간공학 관련 사진 4",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HumanProcessorModel.svg"
      }
    ]
  },
  "aerospace-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/First_flight2.jpg/960px-First_flight2.jpg",
      "alt": "항공우주공학 관련 사진 2",
      "credit": "John T. Daniels · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:First_flight2.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/First_flight2.jpg/960px-First_flight2.jpg",
        "alt": "항공우주공학 관련 사진 2",
        "credit": "John T. Daniels · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:First_flight2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/F-18F_after_launch_from_USS_Abraham_Lincoln_%28CVN-72%29.jpg/960px-F-18F_after_launch_from_USS_Abraham_Lincoln_%28CVN-72%29.jpg",
        "alt": "항공우주공학 관련 사진 3",
        "credit": "U.S. Navy photo by Mass Communication Specialist 2nd Class J · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:F-18F_after_launch_from_USS_Abraham_Lincoln_(CVN-72).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Expedition_42_Soyuz_TMA-14M_Landing_%28201503120102HQ%29.jpg/960px-Expedition_42_Soyuz_TMA-14M_Landing_%28201503120102HQ%29.jpg",
        "alt": "항공우주공학 관련 사진 5",
        "credit": "Bill Ingalls · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Expedition_42_Soyuz_TMA-14M_Landing_(201503120102HQ).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Pratt_%26_Whitney_F100_F-15_engine_undergoing_testing.jpg/960px-Pratt_%26_Whitney_F100_F-15_engine_undergoing_testing.jpg",
        "alt": "항공우주공학 관련 사진 6",
        "credit": "U.S. Air Force photo by Sue Sapp · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pratt_%26_Whitney_F100_F-15_engine_undergoing_testing.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/F100_F-15_engine.JPG/960px-F100_F-15_engine.JPG",
        "alt": "항공우주공학 관련 사진 7",
        "credit": "Shelley Gill · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:F100_F-15_engine.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Trident_II_missile_image.jpg/960px-Trident_II_missile_image.jpg",
        "alt": "항공우주공학 관련 사진 6",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Trident_II_missile_image.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Atlantis_taking_off_on_STS-27.jpg/960px-Atlantis_taking_off_on_STS-27.jpg",
        "alt": "항공우주공학 관련 사진 7",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atlantis_taking_off_on_STS-27.jpg"
      }
    ]
  },
  "aerodynamics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Airplane_vortex_edit.jpg/960px-Airplane_vortex_edit.jpg",
      "alt": "공기역학 관련 사진 1",
      "credit": "NASA Langley Research Center (NASA-LaRC), Edited by Fir0002 · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Airplane_vortex_edit.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Airplane_vortex_edit.jpg/960px-Airplane_vortex_edit.jpg",
        "alt": "공기역학 관련 사진 1",
        "credit": "NASA Langley Research Center (NASA-LaRC), Edited by Fir0002 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Airplane_vortex_edit.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/WB_Wind_Tunnel.jpg/960px-WB_Wind_Tunnel.jpg",
        "alt": "공기역학 관련 사진 2",
        "credit": "The original uploader was Axda0002 at English Wikipedia. · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:WB_Wind_Tunnel.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/Smooth_Finish_Makes_Smooth_Flying_Art.IWMPST14268.jpg",
        "alt": "공기역학 관련 사진 3",
        "credit": "Unknown (artist), Ministry of Aircraft Production (publisher · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Smooth_Finish_Makes_Smooth_Flying_Art.IWMPST14268.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Aeroforces.svg/960px-Aeroforces.svg.png",
        "alt": "공기역학 관련 사진 4",
        "credit": "Amada44 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Aeroforces.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/3840x1080_F16_OpenFOAM.jpg/960px-3840x1080_F16_OpenFOAM.jpg",
        "alt": "공기역학 관련 사진 5",
        "credit": "Marek Cel · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:3840x1080_F16_OpenFOAM.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Types_of_flow_analysis_in_fluid_mechanics.svg/960px-Types_of_flow_analysis_in_fluid_mechanics.svg.png",
        "alt": "공기역학 관련 사진 6",
        "credit": "Olivier Cleynen · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Types_of_flow_analysis_in_fluid_mechanics.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/04/Wright_Glider_1902.jpg",
        "alt": "공기역학 관련 사진 7",
        "credit": "Wright Brothers · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wright_Glider_1902.jpg"
      }
    ]
  },
  "propulsion": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/F100_F-15_engine.JPG/960px-F100_F-15_engine.JPG",
      "alt": "추진공학 관련 사진 1",
      "credit": "Shelley Gill · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:F100_F-15_engine.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/F100_F-15_engine.JPG/960px-F100_F-15_engine.JPG",
        "alt": "추진공학 관련 사진 1",
        "credit": "Shelley Gill · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:F100_F-15_engine.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/20140308-Jet_engine_airflow_during_take-off.jpg/960px-20140308-Jet_engine_airflow_during_take-off.jpg",
        "alt": "추진공학 관련 사진 2",
        "credit": "Sebaso · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:20140308-Jet_engine_airflow_during_take-off.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/CS-1_kis%C3%A9rleti_rep%C3%BCl%C5%91g%C3%A9p_g%C3%A1zturbina.jpg/960px-CS-1_kis%C3%A9rleti_rep%C3%BCl%C5%91g%C3%A9p_g%C3%A1zturbina.jpg",
        "alt": "추진공학 관련 사진 3",
        "credit": "Elekes Andor · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CS-1_kis%C3%A9rleti_rep%C3%BCl%C5%91g%C3%A9p_g%C3%A1zturbina.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Whittle_Jet_Engine_W2-700.JPG/960px-Whittle_Jet_Engine_W2-700.JPG",
        "alt": "추진공학 관련 사진 4",
        "credit": "No machine-readable author provided. Gaius Cornelius assumed · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Whittle_Jet_Engine_W2-700.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Ohain_USAF_He_178_page61.jpg",
        "alt": "추진공학 관련 사진 5",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ohain_USAF_He_178_page61.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Junkers_Jumo_004.jpg",
        "alt": "추진공학 관련 사진 6",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Junkers_Jumo_004.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Gloster_Meteor_III_ExCC.jpg/960px-Gloster_Meteor_III_ExCC.jpg",
        "alt": "추진공학 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gloster_Meteor_III_ExCC.jpg"
      }
    ]
  },
  "flight-dynamics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Yaw_Axis_Corrected.svg/960px-Yaw_Axis_Corrected.svg.png",
      "alt": "비행역학 관련 사진 1",
      "credit": "Yaw_Axis.svg: Auawise derivative work: Jrvz (talk) · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Yaw_Axis_Corrected.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Yaw_Axis_Corrected.svg/960px-Yaw_Axis_Corrected.svg.png",
        "alt": "비행역학 관련 사진 1",
        "credit": "Yaw_Axis.svg: Auawise derivative work: Jrvz (talk) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Yaw_Axis_Corrected.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a3/MISB_ST_0601.8_-_Platform_Heading_Angle.png",
        "alt": "비행역학 관련 사진 2",
        "credit": "Motion Imagery Standards Board (MISB) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MISB_ST_0601.8_-_Platform_Heading_Angle.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0a/MISB_ST_0601.8_-_Platform_Pitch_Angle.png",
        "alt": "비행역학 관련 사진 3",
        "credit": "Motion Imagery Standards Board (MISB) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MISB_ST_0601.8_-_Platform_Pitch_Angle.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/MISB_ST_0601.8_-_Platform_Roll_Angle.png",
        "alt": "비행역학 관련 사진 4",
        "credit": "Motion Imagery Standards Board (MISB) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MISB_ST_0601.8_-_Platform_Roll_Angle.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Roll_pitch_yaw_mnemonic.svg/960px-Roll_pitch_yaw_mnemonic.svg.png",
        "alt": "비행역학 관련 사진 5",
        "credit": "cmglee, Chris-martin, Jeremy Ruston · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Roll_pitch_yaw_mnemonic.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Region_of_speed_stability.png/960px-Region_of_speed_stability.png",
        "alt": "비행역학 관련 사진 6",
        "credit": "Federal Aviation Administration · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Region_of_speed_stability.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Longitudinal.svg/960px-Longitudinal.svg.png",
        "alt": "비행역학 관련 사진 7",
        "credit": "--pbroks13talk? · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Longitudinal.svg"
      }
    ]
  },
  "spacecraft-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Soyuz_TMA-7_spacecraft2edit1.jpg/960px-Soyuz_TMA-7_spacecraft2edit1.jpg",
      "alt": "우주공학 관련 사진 1",
      "credit": "The original uploader was Thegreenj at English Wikipedia. · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Soyuz_TMA-7_spacecraft2edit1.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Soyuz_TMA-7_spacecraft2edit1.jpg/960px-Soyuz_TMA-7_spacecraft2edit1.jpg",
        "alt": "우주공학 관련 사진 1",
        "credit": "The original uploader was Thegreenj at English Wikipedia. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soyuz_TMA-7_spacecraft2edit1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/STS115_Atlantis_undock_ISS_edit2.jpg/960px-STS115_Atlantis_undock_ISS_edit2.jpg",
        "alt": "우주공학 관련 사진 2",
        "credit": "STS115_Atlantis_undock_ISS.jpg: NASA derivative work: The Hi · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:STS115_Atlantis_undock_ISS_edit2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Sputnik_asm.jpg/960px-Sputnik_asm.jpg",
        "alt": "우주공학 관련 사진 3",
        "credit": "NSSDC, NASA[1] · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sputnik_asm.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Apollo_17_Command_Module_AS17-145-22261HR.jpg/960px-Apollo_17_Command_Module_AS17-145-22261HR.jpg",
        "alt": "우주공학 관련 사진 4",
        "credit": "NASA · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Apollo_17_Command_Module_AS17-145-22261HR.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/NASA_spacecraft_comparison.jpg/960px-NASA_spacecraft_comparison.jpg",
        "alt": "우주공학 관련 사진 5",
        "credit": "NASA/Davis Paul Meltzer · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NASA_spacecraft_comparison.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vostok_Spacecraft_Diagram.svg/960px-Vostok_Spacecraft_Diagram.svg.png",
        "alt": "우주공학 관련 사진 6",
        "credit": "Roryjoem · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vostok_Spacecraft_Diagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Voskhod_1_and_2.svg/960px-Voskhod_1_and_2.svg.png",
        "alt": "우주공학 관련 사진 7",
        "credit": "Original artwork by Reubenbarton. Vectorized by Balu Ertl. · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Voskhod_1_and_2.svg"
      }
    ]
  },
  "naval-architecture": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Scot8000_Querschnitt.jpg/960px-Scot8000_Querschnitt.jpg",
      "alt": "조선해양공학 관련 사진 1",
      "credit": "Wappen-Reederei GmbH &amp; Co. KG; Johannisbollwerk 20; 2045 · CC BY-SA 2.0 de · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Scot8000_Querschnitt.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Scot8000_Querschnitt.jpg/960px-Scot8000_Querschnitt.jpg",
        "alt": "조선해양공학 관련 사진 1",
        "credit": "Wappen-Reederei GmbH &amp; Co. KG; Johannisbollwerk 20; 2045 · CC BY-SA 2.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Scot8000_Querschnitt.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Naval_Architecture_Course_of_Study.png/960px-Naval_Architecture_Course_of_Study.png",
        "alt": "조선해양공학 관련 사진 2",
        "credit": "Praveench1888 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Naval_Architecture_Course_of_Study.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Lines_plan_en.svg/960px-Lines_plan_en.svg.png",
        "alt": "조선해양공학 관련 사진 3",
        "credit": "Rémi Kaupp ; conversion to SVG by Kasarzaoutermez · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lines_plan_en.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/59/Translations.PNG",
        "alt": "조선해양공학 관련 사진 4",
        "credit": "Jmvolc at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Translations.PNG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/df/Rotations.png",
        "alt": "조선해양공학 관련 사진 5",
        "credit": "Original uploader was Jmvolc at en.wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rotations.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Diagram_of_US_Navy_WWII_destroyer_escort.png/960px-Diagram_of_US_Navy_WWII_destroyer_escort.png",
        "alt": "조선해양공학 관련 사진 6",
        "credit": "USN · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diagram_of_US_Navy_WWII_destroyer_escort.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Plate_Strakes.PNG",
        "alt": "조선해양공학 관련 사진 7",
        "credit": "Image captured from an Autocad drawing created by the author · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plate_Strakes.PNG"
      }
    ]
  },
  "ship-hydrodynamics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Matthew_Baker_-_Bionique.jpg/960px-Matthew_Baker_-_Bionique.jpg",
      "alt": "선체유체역학 관련 사진 1",
      "credit": "Mathew Baker · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Matthew_Baker_-_Bionique.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Matthew_Baker_-_Bionique.jpg/960px-Matthew_Baker_-_Bionique.jpg",
        "alt": "선체유체역학 관련 사진 1",
        "credit": "Mathew Baker · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Matthew_Baker_-_Bionique.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Plano_formas.jpg/960px-Plano_formas.jpg",
        "alt": "선체유체역학 관련 사진 2",
        "credit": "Spanten_und_Wasserlinienriss.svg: Seebeer. The original uplo · GFDL · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Plano_formas.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Ship%27s_hull_visible.jpg/960px-Ship%27s_hull_visible.jpg",
        "alt": "선체유체역학 관련 사진 3",
        "credit": "Clemensfranz · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ship%27s_hull_visible.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/12/Royal_Navy_MTB_5.jpg",
        "alt": "선체유체역학 관련 사진 4",
        "credit": "RN official photographer · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Royal_Navy_MTB_5.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/05/Ship%27s_hull_shape_en.png",
        "alt": "선체유체역학 관련 사진 5",
        "credit": "Rémi Kaupp · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ship%27s_hull_shape_en.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/LOA-LWL.svg/960px-LOA-LWL.svg.png",
        "alt": "선체유체역학 관련 사진 6",
        "credit": "LOA-LWL.PNG: MagnetiK derivative work: Serenthia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LOA-LWL.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Blockkoeffizient%2C_Volumen.svg/960px-Blockkoeffizient%2C_Volumen.svg.png",
        "alt": "선체유체역학 관련 사진 7",
        "credit": "File:Areaflotacion 02.svg: Claudio Elias derivative work: Da · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Blockkoeffizient,_Volumen.svg"
      }
    ]
  },
  "ship-structures": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Containerterminal_Altenwerder_%28Hamburg-Altenwerder%29.Iris_Bolten.4.phb.ajb.jpg/960px-Containerterminal_Altenwerder_%28Hamburg-Altenwerder%29.Iris_Bolten.4.phb.ajb.jpg",
      "alt": "선박구조 관련 사진 1",
      "credit": "Ajepbah · CC BY-SA 3.0 de · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Containerterminal_Altenwerder_(Hamburg-Altenwerder).Iris_Bolten.4.phb.ajb.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Containerterminal_Altenwerder_%28Hamburg-Altenwerder%29.Iris_Bolten.4.phb.ajb.jpg/960px-Containerterminal_Altenwerder_%28Hamburg-Altenwerder%29.Iris_Bolten.4.phb.ajb.jpg",
        "alt": "선박구조 관련 사진 1",
        "credit": "Ajepbah · CC BY-SA 3.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Containerterminal_Altenwerder_(Hamburg-Altenwerder).Iris_Bolten.4.phb.ajb.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Ship_diagram-numbers.svg/960px-Ship_diagram-numbers.svg.png",
        "alt": "선박구조 관련 사진 2",
        "credit": "Al2 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ship_diagram-numbers.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Atlas_pittoresque_pl_096.jpg/960px-Atlas_pittoresque_pl_096.jpg",
        "alt": "선박구조 관련 사진 3",
        "credit": "Louis Le Breton · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Atlas_pittoresque_pl_096.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Borobudur_ship.JPG/960px-Borobudur_ship.JPG",
        "alt": "선박구조 관련 사진 4",
        "credit": "MichaelJLowe · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Borobudur_ship.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Maler_der_Grabkammer_des_Menna_013.jpg/960px-Maler_der_Grabkammer_des_Menna_013.jpg",
        "alt": "선박구조 관련 사진 5",
        "credit": "Maler der Grabkammer des Menna · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Maler_der_Grabkammer_des_Menna_013.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Phoenician_ship.jpg/960px-Phoenician_ship.jpg",
        "alt": "선박구조 관련 사진 6",
        "credit": "NMB · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Phoenician_ship.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Japanese-Tokugawa-Ship-Ataka-Maru.png/960px-Japanese-Tokugawa-Ship-Ataka-Maru.png",
        "alt": "선박구조 관련 사진 7",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Japanese-Tokugawa-Ship-Ataka-Maru.png"
      }
    ]
  },
  "offshore-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Kentish_Flats_185488397_729bb056f4_o.jpg",
      "alt": "해양구조공학 관련 사진 1",
      "credit": "Phil Hollman from London, UK · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Kentish_Flats_185488397_729bb056f4_o.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Kentish_Flats_185488397_729bb056f4_o.jpg",
        "alt": "해양구조공학 관련 사진 1",
        "credit": "Phil Hollman from London, UK · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kentish_Flats_185488397_729bb056f4_o.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Oil_platform_P-51_%28Brazil%29.jpg/960px-Oil_platform_P-51_%28Brazil%29.jpg",
        "alt": "해양구조공학 관련 사진 2",
        "credit": "Divulgação Petrobras / ABr · CC BY 3.0 br · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Oil_platform_P-51_(Brazil).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/LUN-A.jpg/960px-LUN-A.jpg",
        "alt": "해양구조공학 관련 사진 3",
        "credit": "Russian.dissident · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:LUN-A.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Crane_testing_bags_on_an_offshore_support_vessel.jpg/960px-Crane_testing_bags_on_an_offshore_support_vessel.jpg",
        "alt": "해양구조공학 관련 사진 4",
        "credit": "FrogsLegs71 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Crane_testing_bags_on_an_offshore_support_vessel.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Oil_wells_just_offshore_at_Summerland%2C_California%2C_c.1915.jpg/960px-Oil_wells_just_offshore_at_Summerland%2C_California%2C_c.1915.jpg",
        "alt": "해양구조공학 관련 사진 5",
        "credit": "G.H. Eldridge (1854–1905) · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Oil_wells_just_offshore_at_Summerland,_California,_c.1915.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Tender_and_offshore_oil_rig_platform%2C_Louisiana.jpg/960px-Tender_and_offshore_oil_rig_platform%2C_Louisiana.jpg",
        "alt": "해양구조공학 관련 사진 6",
        "credit": "ENERGY.GOV · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tender_and_offshore_oil_rig_platform,_Louisiana.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Schemat_wydobywania_ropy_naftowej.svg/960px-Schemat_wydobywania_ropy_naftowej.svg.png",
        "alt": "해양구조공학 관련 사진 7",
        "credit": "Wikipedysty:Marcin n · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schemat_wydobywania_ropy_naftowej.svg"
      }
    ]
  },
  "architectural-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/20071123_Ratner_Center.jpg/960px-20071123_Ratner_Center.jpg",
      "alt": "건축공학 관련 사진 1",
      "credit": "Bryan Chang · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:20071123_Ratner_Center.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/20071123_Ratner_Center.jpg/960px-20071123_Ratner_Center.jpg",
        "alt": "건축공학 관련 사진 1",
        "credit": "Bryan Chang · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:20071123_Ratner_Center.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/MEP_Room_Virginia_Tech.JPG/960px-MEP_Room_Virginia_Tech.JPG",
        "alt": "건축공학 관련 사진 2",
        "credit": "Eric T Gunther · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MEP_Room_Virginia_Tech.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Air_handling_unit.JPG/960px-Air_handling_unit.JPG",
        "alt": "건축공학 관련 사진 3",
        "credit": "P199 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Air_handling_unit.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Ishtar_gate_in_Pergamon_museum_in_Berlin..jpg/960px-Ishtar_gate_in_Pergamon_museum_in_Berlin..jpg",
        "alt": "건축공학 관련 사진 4",
        "credit": "Radomir Vrbovsky · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Ishtar_gate_in_Pergamon_museum_in_Berlin..jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Philae_temple_at_night.jpg/960px-Philae_temple_at_night.jpg",
        "alt": "건축공학 관련 사진 5",
        "credit": "Moh hakem · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Philae_temple_at_night.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/France-002364_-_Square_House_%2815867600545%29.jpg/960px-France-002364_-_Square_House_%2815867600545%29.jpg",
        "alt": "건축공학 관련 사진 6",
        "credit": "Dennis G. Jarvis · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:France-002364_-_Square_House_(15867600545).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Beauty_of_khajuraho_temple.jpg/960px-Beauty_of_khajuraho_temple.jpg",
        "alt": "건축공학 관련 사진 7",
        "credit": "Robin shani · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Beauty_of_khajuraho_temple.jpg"
      }
    ]
  },
  "building-structures": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pont_du_Gard_BLS.jpg/960px-Pont_du_Gard_BLS.jpg",
      "alt": "건축구조 관련 사진 1",
      "credit": "Benh LIEU SONG (Flickr) · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Pont_du_Gard_BLS.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pont_du_Gard_BLS.jpg/960px-Pont_du_Gard_BLS.jpg",
        "alt": "건축구조 관련 사진 1",
        "credit": "Benh LIEU SONG (Flickr) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pont_du_Gard_BLS.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Bolt-in-shear.svg/960px-Bolt-in-shear.svg.png",
        "alt": "건축구조 관련 사진 5",
        "credit": "Bolt-in-shear.PNG: Original uploader was Dj245 at en.wikiped · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bolt-in-shear.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Sydney_Opera_House_Sails_edit02.jpg/960px-Sydney_Opera_House_Sails_edit02.jpg",
        "alt": "건축구조 관련 사진 6",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_Sails_edit02.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Millennium_Dome_%28zakgollop%29_version.jpg/960px-Millennium_Dome_%28zakgollop%29_version.jpg",
        "alt": "건축구조 관련 사진 7",
        "credit": "zakgollop · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Millennium_Dome_(zakgollop)_version.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Home_Insurance_Building.JPG",
        "alt": "건축구조 관련 사진 5",
        "credit": "Chicago Architectural Photographing Company · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Home_Insurance_Building.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/UNO_New_York.JPG/960px-UNO_New_York.JPG",
        "alt": "건축구조 관련 사진 6",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UNO_New_York.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Patriot_missile_launch_b.jpg",
        "alt": "건축구조 관련 사진 7",
        "credit": "Bernd vdB · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Patriot_missile_launch_b.jpg"
      }
    ]
  },
  "building-services": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/HVAC_system_diagram.jpg",
      "alt": "건축환경설비 관련 사진 1",
      "credit": "sammsheatingandair · CC BY-SA 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:HVAC_system_diagram.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/HVAC_system_diagram.jpg",
        "alt": "건축환경설비 관련 사진 1",
        "credit": "sammsheatingandair · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HVAC_system_diagram.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Rooftop_Packaged_Units.JPG/960px-Rooftop_Packaged_Units.JPG",
        "alt": "건축환경설비 관련 사진 2",
        "credit": "P199 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rooftop_Packaged_Units.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Control_circuit_in_household_HVAC_unit.jpg/960px-Control_circuit_in_household_HVAC_unit.jpg",
        "alt": "건축환경설비 관련 사진 3",
        "credit": "Idahoprogrammer · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Control_circuit_in_household_HVAC_unit.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Panna.jpg",
        "alt": "건축환경설비 관련 사진 4",
        "credit": "Tommy Halvarsson · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Panna.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/HVAC_Ventilation_Exhaust.jpg/960px-HVAC_Ventilation_Exhaust.jpg",
        "alt": "건축환경설비 관련 사진 5",
        "credit": "PictorialEvidence · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HVAC_Ventilation_Exhaust.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Industrial_Exhaust_Fan.jpg/960px-Industrial_Exhaust_Fan.jpg",
        "alt": "건축환경설비 관련 사진 6",
        "credit": "Saud · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Industrial_Exhaust_Fan.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/N%26AMOV_-_Schoolroom_-_Impulsion.png",
        "alt": "건축환경설비 관련 사진 7",
        "credit": "Robert Boyle &amp; Sons · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:N%26AMOV_-_Schoolroom_-_Impulsion.png"
      }
    ]
  },
  "construction-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Construction_site_in_Cologne%2C_Germany_%282017%29.jpg/960px-Construction_site_in_Cologne%2C_Germany_%282017%29.jpg",
      "alt": "시공학 관련 사진 1",
      "credit": "Whiteghost.ink · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Construction_site_in_Cologne,_Germany_(2017).jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Construction_site_in_Cologne%2C_Germany_%282017%29.jpg/960px-Construction_site_in_Cologne%2C_Germany_%282017%29.jpg",
        "alt": "시공학 관련 사진 1",
        "credit": "Whiteghost.ink · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Construction_site_in_Cologne,_Germany_(2017).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Construction_site_Russia.jpg/960px-Construction_site_Russia.jpg",
        "alt": "시공학 관련 사진 2",
        "credit": "S. Kleinmichel · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Construction_site_Russia.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Industrial-installation.jpg/960px-Industrial-installation.jpg",
        "alt": "시공학 관련 사진 4",
        "credit": "Combustion2016 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Industrial-installation.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Brighton_development_2024_b.jpg/960px-Brighton_development_2024_b.jpg",
        "alt": "시공학 관련 사진 6",
        "credit": "File:Brighton development 2024.jpg: Celco85 derivative work: · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Brighton_development_2024_b.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Liberty_Memorial_043.jpg/960px-Liberty_Memorial_043.jpg",
        "alt": "시공학 관련 사진 7",
        "credit": "Pacman5 at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Liberty_Memorial_043.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Roemerkran.jpg/960px-Roemerkran.jpg",
        "alt": "시공학 관련 사진 6",
        "credit": "Qualle · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Roemerkran.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/de/Reconstruction_of_the_temple_of_Jerusalem.jpg",
        "alt": "시공학 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Reconstruction_of_the_temple_of_Jerusalem.jpg"
      }
    ]
  },
  "environmental-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg/960px-Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg",
      "alt": "환경공학 관련 사진 1",
      "credit": "Dietmar Rabich · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Beech_Forest_(AU),_Great_Otway_National_Park,_Beauchamp_Falls_--_2019_--_1271.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg/960px-Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg",
        "alt": "환경공학 관련 사진 1",
        "credit": "Dietmar Rabich · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Beech_Forest_(AU),_Great_Otway_National_Park,_Beauchamp_Falls_--_2019_--_1271.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Wonga_wetlands_sewage_plant.jpg/960px-Wonga_wetlands_sewage_plant.jpg",
        "alt": "환경공학 관련 사진 2",
        "credit": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Tamron 28-7 · GFDL 1.2 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wonga_wetlands_sewage_plant.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Dalecarlia_Water_Treatment_Plant.jpg/960px-Dalecarlia_Water_Treatment_Plant.jpg",
        "alt": "환경공학 관련 사진 3",
        "credit": "AgnosticPreachersKid · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dalecarlia_Water_Treatment_Plant.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/37/Illustration_of_a_typical_drinking_water_treatment_process.png",
        "alt": "환경공학 관련 사진 4",
        "credit": "CK-12 Foundation · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Illustration_of_a_typical_drinking_water_treatment_process.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/La_Crosse_wastewater_treatment_facility-2.jpg/960px-La_Crosse_wastewater_treatment_facility-2.jpg",
        "alt": "환경공학 관련 사진 5",
        "credit": "Wikideas1 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:La_Crosse_wastewater_treatment_facility-2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Imeytysallas_Virttaankankaan_tekopohjavesilaitos.JPG/960px-Imeytysallas_Virttaankankaan_tekopohjavesilaitos.JPG",
        "alt": "환경공학 관련 사진 6",
        "credit": "Aki Artimo · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Imeytysallas_Virttaankankaan_tekopohjavesilaitos.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Pr%C3%A1zdn%C3%A1_aera%C4%8Dn%C3%AD_m%C3%ADstnost%2C_%C3%9AV_K%C3%A1ran%C3%BD.jpg/960px-Pr%C3%A1zdn%C3%A1_aera%C4%8Dn%C3%AD_m%C3%ADstnost%2C_%C3%9AV_K%C3%A1ran%C3%BD.jpg",
        "alt": "환경공학 관련 사진 7",
        "credit": "Che(Please credit as \"Petr Novák, Wikipedia\" in case you use · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pr%C3%A1zdn%C3%A1_aera%C4%8Dn%C3%AD_m%C3%ADstnost,_%C3%9AV_K%C3%A1ran%C3%BD.jpg"
      }
    ]
  },
  "water-quality-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Dalecarlia_Water_Treatment_Plant.jpg/960px-Dalecarlia_Water_Treatment_Plant.jpg",
      "alt": "수질공학 관련 사진 1",
      "credit": "AgnosticPreachersKid · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Dalecarlia_Water_Treatment_Plant.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Dalecarlia_Water_Treatment_Plant.jpg/960px-Dalecarlia_Water_Treatment_Plant.jpg",
        "alt": "수질공학 관련 사진 1",
        "credit": "AgnosticPreachersKid · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dalecarlia_Water_Treatment_Plant.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/37/Illustration_of_a_typical_drinking_water_treatment_process.png",
        "alt": "수질공학 관련 사진 2",
        "credit": "CK-12 Foundation · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Illustration_of_a_typical_drinking_water_treatment_process.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/La_Crosse_wastewater_treatment_facility-2.jpg/960px-La_Crosse_wastewater_treatment_facility-2.jpg",
        "alt": "수질공학 관련 사진 3",
        "credit": "Wikideas1 · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:La_Crosse_wastewater_treatment_facility-2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Imeytysallas_Virttaankankaan_tekopohjavesilaitos.JPG/960px-Imeytysallas_Virttaankankaan_tekopohjavesilaitos.JPG",
        "alt": "수질공학 관련 사진 4",
        "credit": "Aki Artimo · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Imeytysallas_Virttaankankaan_tekopohjavesilaitos.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Pr%C3%A1zdn%C3%A1_aera%C4%8Dn%C3%AD_m%C3%ADstnost%2C_%C3%9AV_K%C3%A1ran%C3%BD.jpg/960px-Pr%C3%A1zdn%C3%A1_aera%C4%8Dn%C3%AD_m%C3%ADstnost%2C_%C3%9AV_K%C3%A1ran%C3%BD.jpg",
        "alt": "수질공학 관련 사진 5",
        "credit": "Che(Please credit as \"Petr Novák, Wikipedia\" in case you use · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pr%C3%A1zdn%C3%A1_aera%C4%8Dn%C3%AD_m%C3%ADstnost,_%C3%9AV_K%C3%A1ran%C3%BD.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/P%C3%ADskov%C3%A9_rychlofiltry_od%C5%BEelezovny_v_K%C3%A1ran%C3%A9m_v_klidu.jpg/960px-P%C3%ADskov%C3%A9_rychlofiltry_od%C5%BEelezovny_v_K%C3%A1ran%C3%A9m_v_klidu.jpg",
        "alt": "수질공학 관련 사진 6",
        "credit": "Che(Please credit as \"Petr Novák, Wikipedia\" in case you use · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:P%C3%ADskov%C3%A9_rychlofiltry_od%C5%BEelezovny_v_K%C3%A1ran%C3%A9m_v_klidu.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Safe_drink_tap_water_map.png/960px-Safe_drink_tap_water_map.png",
        "alt": "수질공학 관련 사진 7",
        "credit": "Jirka.h23 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Safe_drink_tap_water_map.png"
      }
    ]
  },
  "air-pollution-control": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Power_plant_Burshtyn_TES%2C_Ukraine-6057a.jpg/960px-Power_plant_Burshtyn_TES%2C_Ukraine-6057a.jpg",
      "alt": "대기오염제어 관련 사진 1",
      "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Power_plant_Burshtyn_TES,_Ukraine-6057a.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Power_plant_Burshtyn_TES%2C_Ukraine-6057a.jpg/960px-Power_plant_Burshtyn_TES%2C_Ukraine-6057a.jpg",
        "alt": "대기오염제어 관련 사진 1",
        "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Power_plant_Burshtyn_TES,_Ukraine-6057a.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Air_pollution_by_industrial_chimneys.jpg",
        "alt": "대기오염제어 관련 사진 2",
        "credit": "NPS · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Air_pollution_by_industrial_chimneys.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/BurningOffFieldsInTheEveningInSouthGeorgia.jpg/960px-BurningOffFieldsInTheEveningInSouthGeorgia.jpg",
        "alt": "대기오염제어 관련 사진 3",
        "credit": "Richardelainechambers at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BurningOffFieldsInTheEveningInSouthGeorgia.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Fish_smoking_in_Ghana.jpg/960px-Fish_smoking_in_Ghana.jpg",
        "alt": "대기오염제어 관련 사진 5",
        "credit": "Synth85 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fish_smoking_in_Ghana.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Dust_storm_approaching_Stratford%2C_Texas.jpg/960px-Dust_storm_approaching_Stratford%2C_Texas.jpg",
        "alt": "대기오염제어 관련 사진 6",
        "credit": "George Everett Marsh Jr. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dust_storm_approaching_Stratford,_Texas.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Air_Pollution-Causes%26Effects.svg/960px-Air_Pollution-Causes%26Effects.svg.png",
        "alt": "대기오염제어 관련 사진 7",
        "credit": "chris 論 · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Air_Pollution-Causes%26Effects.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Smoke_of_chimneys_is_the_breath_of_Soviet_Russia.jpg/960px-Smoke_of_chimneys_is_the_breath_of_Soviet_Russia.jpg",
        "alt": "대기오염제어 관련 사진 7",
        "credit": "Unknown authorUnknown author · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Smoke_of_chimneys_is_the_breath_of_Soviet_Russia.jpg"
      }
    ]
  },
  "waste-management": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Soph%C3%A4mtning_2010.jpg/960px-Soph%C3%A4mtning_2010.jpg",
      "alt": "폐기물관리 관련 사진 1",
      "credit": "Holger.Ellgaard · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Soph%C3%A4mtning_2010.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Soph%C3%A4mtning_2010.jpg/960px-Soph%C3%A4mtning_2010.jpg",
        "alt": "폐기물관리 관련 사진 1",
        "credit": "Holger.Ellgaard · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Soph%C3%A4mtning_2010.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Recycling_containers_Gdansk_University_of_Technology%2C_Poland.jpg/960px-Recycling_containers_Gdansk_University_of_Technology%2C_Poland.jpg",
        "alt": "폐기물관리 관련 사진 3",
        "credit": "LukaszKatlewa · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Recycling_containers_Gdansk_University_of_Technology,_Poland.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Sysav%E2%80%93flygbild_06_september_2014.jpg/960px-Sysav%E2%80%93flygbild_06_september_2014.jpg",
        "alt": "폐기물관리 관련 사진 4",
        "credit": "This image was produced by me, David Castor (user:dcastor).  · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sysav%E2%80%93flygbild_06_september_2014.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Power_plant_Burshtyn_TES%2C_Ukraine-6057a.jpg/960px-Power_plant_Burshtyn_TES%2C_Ukraine-6057a.jpg",
        "alt": "폐기물관리 관련 사진 5",
        "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Power_plant_Burshtyn_TES,_Ukraine-6057a.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Waste_hierarchy_rect-en.svg/960px-Waste_hierarchy_rect-en.svg.png",
        "alt": "폐기물관리 관련 사진 6",
        "credit": "Jmarchn, with collaboration of Núria Vidal Rodrigo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Waste_hierarchy_rect-en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Bin.JPG/960px-Bin.JPG",
        "alt": "폐기물관리 관련 사진 7",
        "credit": "Unknown · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bin.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Compost_Heap.jpg/960px-Compost_Heap.jpg",
        "alt": "폐기물관리 관련 사진 7",
        "credit": "Photograph © Andrew Dunn, http://www.andrewdunnphoto.com · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Compost_Heap.jpg"
      }
    ]
  },
  "nuclear-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Shippingport_Reactor.jpg",
      "alt": "원자력공학 관련 사진 1",
      "credit": "Unknown · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Shippingport_Reactor.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Shippingport_Reactor.jpg",
        "alt": "원자력공학 관련 사진 1",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Shippingport_Reactor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Tsinghua_04790004_%288389261478%29.jpg/960px-Tsinghua_04790004_%288389261478%29.jpg",
        "alt": "원자력공학 관련 사진 2",
        "credit": "Photo Credit: Petr Pavlicek/IAEA – IAEA Imagebank · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tsinghua_04790004_(8389261478).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/NB-36H_with_B-50%2C_1955_-_DF-SC-83-09332.jpeg/960px-NB-36H_with_B-50%2C_1955_-_DF-SC-83-09332.jpeg",
        "alt": "원자력공학 관련 사진 3",
        "credit": "USAF · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NB-36H_with_B-50,_1955_-_DF-SC-83-09332.jpeg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/USS_Enterprise_%28CVAN-65%29%2C_USS_Long_Beach_%28CGN-9%29_and_USS_Bainbridge_%28DLGN-25%29_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit%2C_in_1964.jpg/960px-USS_Enterprise_%28CVAN-65%29%2C_USS_Long_Beach_%28CGN-9%29_and_USS_Bainbridge_%28DLGN-25%29_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit%2C_in_1964.jpg",
        "alt": "원자력공학 관련 사진 4",
        "credit": "U.S. Navy · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:USS_Enterprise_(CVAN-65),_USS_Long_Beach_(CGN-9)_and_USS_Bainbridge_(DLGN-25)_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit,_in_1964.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/The_damaged_unit_4_reactor_and_shelter_at_Chernobyl%2C_as_seen_from_a_rooftop_in_Pripyat_%2802710147%29.jpg/960px-The_damaged_unit_4_reactor_and_shelter_at_Chernobyl%2C_as_seen_from_a_rooftop_in_Pripyat_%2802710147%29.jpg",
        "alt": "원자력공학 관련 사진 5",
        "credit": "IAEA Imagebank · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_damaged_unit_4_reactor_and_shelter_at_Chernobyl,_as_seen_from_a_rooftop_in_Pripyat_(02710147).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Nuclear_fission.svg/960px-Nuclear_fission.svg.png",
        "alt": "원자력공학 관련 사진 6",
        "credit": "Created by Fastfission in Illustrator. The SVG code is valid · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nuclear_fission.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Stagg_Field_reactor.jpg/960px-Stagg_Field_reactor.jpg",
        "alt": "원자력공학 관련 사진 7",
        "credit": "Melvin A. Miller of the Argonne National Laboratory · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stagg_Field_reactor.jpg"
      }
    ]
  },
  "reactor-theory": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Nuclear_fission.svg/960px-Nuclear_fission.svg.png",
      "alt": "원자로이론 관련 사진 6",
      "credit": "Created by Fastfission in Illustrator. The SVG code is valid · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Nuclear_fission.svg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Shippingport_Reactor.jpg",
        "alt": "원자로이론 관련 사진 1",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Shippingport_Reactor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Tsinghua_04790004_%288389261478%29.jpg/960px-Tsinghua_04790004_%288389261478%29.jpg",
        "alt": "원자로이론 관련 사진 2",
        "credit": "Photo Credit: Petr Pavlicek/IAEA – IAEA Imagebank · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tsinghua_04790004_(8389261478).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/NB-36H_with_B-50%2C_1955_-_DF-SC-83-09332.jpeg/960px-NB-36H_with_B-50%2C_1955_-_DF-SC-83-09332.jpeg",
        "alt": "원자로이론 관련 사진 3",
        "credit": "USAF · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NB-36H_with_B-50,_1955_-_DF-SC-83-09332.jpeg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/USS_Enterprise_%28CVAN-65%29%2C_USS_Long_Beach_%28CGN-9%29_and_USS_Bainbridge_%28DLGN-25%29_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit%2C_in_1964.jpg/960px-USS_Enterprise_%28CVAN-65%29%2C_USS_Long_Beach_%28CGN-9%29_and_USS_Bainbridge_%28DLGN-25%29_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit%2C_in_1964.jpg",
        "alt": "원자로이론 관련 사진 4",
        "credit": "U.S. Navy · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:USS_Enterprise_(CVAN-65),_USS_Long_Beach_(CGN-9)_and_USS_Bainbridge_(DLGN-25)_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit,_in_1964.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/The_damaged_unit_4_reactor_and_shelter_at_Chernobyl%2C_as_seen_from_a_rooftop_in_Pripyat_%2802710147%29.jpg/960px-The_damaged_unit_4_reactor_and_shelter_at_Chernobyl%2C_as_seen_from_a_rooftop_in_Pripyat_%2802710147%29.jpg",
        "alt": "원자로이론 관련 사진 5",
        "credit": "IAEA Imagebank · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_damaged_unit_4_reactor_and_shelter_at_Chernobyl,_as_seen_from_a_rooftop_in_Pripyat_(02710147).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Nuclear_fission.svg/960px-Nuclear_fission.svg.png",
        "alt": "원자로이론 관련 사진 6",
        "credit": "Created by Fastfission in Illustrator. The SVG code is valid · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nuclear_fission.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Stagg_Field_reactor.jpg/960px-Stagg_Field_reactor.jpg",
        "alt": "원자로이론 관련 사진 7",
        "credit": "Melvin A. Miller of the Argonne National Laboratory · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Stagg_Field_reactor.jpg"
      }
    ]
  },
  "radiation-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Alfa_beta_gamma_neutron_radiation.svg/960px-Alfa_beta_gamma_neutron_radiation.svg.png",
      "alt": "방사선공학 관련 사진 1",
      "credit": "Anynobody~commonswiki · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Alfa_beta_gamma_neutron_radiation.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Alfa_beta_gamma_neutron_radiation.svg/960px-Alfa_beta_gamma_neutron_radiation.svg.png",
        "alt": "방사선공학 관련 사진 1",
        "credit": "Anynobody~commonswiki · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Alfa_beta_gamma_neutron_radiation.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Cloud_chambers_played_an_important_role_of_particle_detectors.jpg/960px-Cloud_chambers_played_an_important_role_of_particle_detectors.jpg",
        "alt": "방사선공학 관련 사진 2",
        "credit": "Nuledo s.r.o. · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cloud_chambers_played_an_important_role_of_particle_detectors.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/EM-spectrum.svg/960px-EM-spectrum.svg.png",
        "alt": "방사선공학 관련 사진 3",
        "credit": "Spazturtle · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EM-spectrum.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Pb-gamma-xs.svg/960px-Pb-gamma-xs.svg.png",
        "alt": "방사선공학 관련 사진 4",
        "credit": "Joshua hykes · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Pb-gamma-xs.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Strahlenarten_en.svg/960px-Strahlenarten_en.svg.png",
        "alt": "방사선공학 관련 사진 5",
        "credit": "Napy1kenobi · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Strahlenarten_en.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Cyclotron_with_glowing_beam.jpg",
        "alt": "방사선공학 관련 사진 6",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Cyclotron_with_glowing_beam.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Radioactivity_and_radiation.png",
        "alt": "방사선공학 관련 사진 7",
        "credit": "Doug Sim · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Radioactivity_and_radiation.png"
      }
    ]
  },
  "nuclear-fuel-cycle": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/The_Nuclear_Fuel_Cycle_%2844021369082%29_%28cropped%29.jpg",
      "alt": "핵연료공학 관련 사진 1",
      "credit": "Nuclear Regulatory Commission from US · CC BY 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:The_Nuclear_Fuel_Cycle_(44021369082)_(cropped).jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/The_Nuclear_Fuel_Cycle_%2844021369082%29_%28cropped%29.jpg",
        "alt": "핵연료공학 관련 사진 1",
        "credit": "Nuclear Regulatory Commission from US · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_Nuclear_Fuel_Cycle_(44021369082)_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Spent_Fuel_Storage_%2825865854820%29.png/960px-Spent_Fuel_Storage_%2825865854820%29.png",
        "alt": "핵연료공학 관련 사진 2",
        "credit": "Nuclear Regulatory Commission from US · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spent_Fuel_Storage_(25865854820).png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Yellowcake.jpg",
        "alt": "핵연료공학 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Yellowcake.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Nuclear_Fuel_Cycle.png",
        "alt": "핵연료공학 관련 사진 4",
        "credit": "No machine-readable author provided. Tungsten assumed (based · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Nuclear_Fuel_Cycle.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/UO2lattice.jpg",
        "alt": "핵연료공학 관련 사진 5",
        "credit": "Cadmium at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UO2lattice.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Rim200pd1000rad1000fueltemp.png",
        "alt": "핵연료공학 관련 사진 6",
        "credit": "wikipedia:en:user:Cadmium · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Rim200pd1000rad1000fueltemp.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Oncethroughcycle.png",
        "alt": "핵연료공학 관련 사진 7",
        "credit": "wikipedia:en:user:Cadmium · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Oncethroughcycle.png"
      }
    ]
  },
  "energy-resources": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/World_energy_consumption_2022.png/960px-World_energy_consumption_2022.png",
      "alt": "에너지자원공학 관련 사진 1",
      "credit": "Wizmut · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:World_energy_consumption_2022.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/World_energy_consumption_2022.png/960px-World_energy_consumption_2022.png",
        "alt": "에너지자원공학 관련 사진 1",
        "credit": "Wizmut · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_energy_consumption_2022.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/World_energy_production_yearly.png/960px-World_energy_production_yearly.png",
        "alt": "에너지자원공학 관련 사진 2",
        "credit": "Wizmut · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:World_energy_production_yearly.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Moss_Landing_Power_Plant_p1270026.jpg/960px-Moss_Landing_Power_Plant_p1270026.jpg",
        "alt": "에너지자원공학 관련 사진 3",
        "credit": "David Monniaux · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Moss_Landing_Power_Plant_p1270026.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/BarnettShaleDrilling-9323.jpg/960px-BarnettShaleDrilling-9323.jpg",
        "alt": "에너지자원공학 관련 사진 4",
        "credit": "Loadmaster (David R. Tribble) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:BarnettShaleDrilling-9323.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/USS_Enterprise_%28CVAN-65%29%2C_USS_Long_Beach_%28CGN-9%29_and_USS_Bainbridge_%28DLGN-25%29_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit%2C_in_1964.jpg/960px-USS_Enterprise_%28CVAN-65%29%2C_USS_Long_Beach_%28CGN-9%29_and_USS_Bainbridge_%28DLGN-25%29_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit%2C_in_1964.jpg",
        "alt": "에너지자원공학 관련 사진 5",
        "credit": "U.S. Navy · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:USS_Enterprise_(CVAN-65),_USS_Long_Beach_(CGN-9)_and_USS_Bainbridge_(DLGN-25)_underway_in_the_Mediterranean_Sea_during_Operation_Sea_Orbit,_in_1964.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/NSF_picture_of_Yamal.jpg",
        "alt": "에너지자원공학 관련 사진 6",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NSF_picture_of_Yamal.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Global_public_support_for_energy_sources_%28Ipsos_2011%29.png/960px-Global_public_support_for_energy_sources_%28Ipsos_2011%29.png",
        "alt": "에너지자원공학 관련 사진 7",
        "credit": "Enescot · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Global_public_support_for_energy_sources_(Ipsos_2011).png"
      }
    ]
  },
  "petroleum-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Contour_map_software_screen_snapshot_of_isopach_map_for_8500ft_deep_OIL_reservoir_with_a_Fault_line.jpg",
      "alt": "석유공학 관련 사진 1",
      "credit": "Richard Banks · Attribution · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Contour_map_software_screen_snapshot_of_isopach_map_for_8500ft_deep_OIL_reservoir_with_a_Fault_line.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Contour_map_software_screen_snapshot_of_isopach_map_for_8500ft_deep_OIL_reservoir_with_a_Fault_line.jpg",
        "alt": "석유공학 관련 사진 1",
        "credit": "Richard Banks · Attribution · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Contour_map_software_screen_snapshot_of_isopach_map_for_8500ft_deep_OIL_reservoir_with_a_Fault_line.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/West_Texas_Pumpjack.JPG/960px-West_Texas_Pumpjack.JPG",
        "alt": "석유공학 관련 사진 2",
        "credit": "Eric Kounce TexasRaiser · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:West_Texas_Pumpjack.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Earlyoilfield.jpg",
        "alt": "석유공학 관련 사진 3",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Earlyoilfield.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Galicja1881.jpg",
        "alt": "석유공학 관련 사진 4",
        "credit": "The original uploader was Silar at English Wikipedia. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Galicja1881.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Samuel_Jones_in_Romania%2C_1896_-_DPLA_-_f4fd80c9bf5c540ba9ffd92d0b90289e.jpg/960px-Samuel_Jones_in_Romania%2C_1896_-_DPLA_-_f4fd80c9bf5c540ba9ffd92d0b90289e.jpg",
        "alt": "석유공학 관련 사진 5",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Samuel_Jones_in_Romania,_1896_-_DPLA_-_f4fd80c9bf5c540ba9ffd92d0b90289e.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Schematic_cross-section_of_general_types_of_oil_and_gas_resources_and_the_orientations_of_production_wells_used_in_hydraulic_fracturing.jpg/960px-Schematic_cross-section_of_general_types_of_oil_and_gas_resources_and_the_orientations_of_production_wells_used_in_hydraulic_fracturing.jpg",
        "alt": "석유공학 관련 사진 7",
        "credit": "Unknown authorUnknown author US Government employee · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Schematic_cross-section_of_general_types_of_oil_and_gas_resources_and_the_orientations_of_production_wells_used_in_hydraulic_fracturing.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Toisa_Perseus%26Discoverer_Enterprise.jpg/960px-Toisa_Perseus%26Discoverer_Enterprise.jpg",
        "alt": "석유공학 관련 사진 7",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Toisa_Perseus%26Discoverer_Enterprise.jpg"
      }
    ]
  },
  "mineral-resources": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Malachite%2C_Zaire.jpg/960px-Malachite%2C_Zaire.jpg",
      "alt": "자원개발공학 관련 사진 2",
      "credit": "JJ Harrison (https://www.jjharrison.com.au/) · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Malachite,_Zaire.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Malachite%2C_Zaire.jpg/960px-Malachite%2C_Zaire.jpg",
        "alt": "자원개발공학 관련 사진 2",
        "credit": "JJ Harrison (https://www.jjharrison.com.au/) · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Malachite,_Zaire.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Dolaucothimap4.jpg",
        "alt": "자원개발공학 관련 사진 3",
        "credit": "Peterlewis at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dolaucothimap4.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Gallery_medieval_silver_mine_Germany_southern_Black_Forest_12th_century.jpg/960px-Gallery_medieval_silver_mine_Germany_southern_Black_Forest_12th_century.jpg",
        "alt": "자원개발공학 관련 사진 5",
        "credit": "Christian Rößler · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gallery_medieval_silver_mine_Germany_southern_Black_Forest_12th_century.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/Lead_mining_Barber_1865p321cropped.jpg",
        "alt": "자원개발공학 관련 사진 6",
        "credit": "John W. Barber and Henry Howe · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Lead_mining_Barber_1865p321cropped.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/TamarackMiners_CopperCountryMI_sepia.jpg/960px-TamarackMiners_CopperCountryMI_sepia.jpg",
        "alt": "자원개발공학 관련 사진 7",
        "credit": "Adolph F. Isler · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:TamarackMiners_CopperCountryMI_sepia.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Iron_hydroxide_precipitate_in_stream.jpg",
        "alt": "자원개발공학 관련 사진 7",
        "credit": "D. Hardesty, USGS Columbia Environmental Research Center.[2] · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Iron_hydroxide_precipitate_in_stream.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Tagebau_Garzweiler_Panorama_2005.jpg/960px-Tagebau_Garzweiler_Panorama_2005.jpg",
        "alt": "자원개발공학 관련 사진 7",
        "credit": "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Tagebau_Garzweiler_Panorama_2005.jpg"
      }
    ]
  },
  "renewable-energy-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Andasol_Guadix_4.jpg/960px-Andasol_Guadix_4.jpg",
      "alt": "신재생에너지공학 관련 사진 1",
      "credit": "kallerna · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Andasol_Guadix_4.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Andasol_Guadix_4.jpg/960px-Andasol_Guadix_4.jpg",
        "alt": "신재생에너지공학 관련 사진 1",
        "credit": "kallerna · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Andasol_Guadix_4.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Darling_Wind_Farm.jpg/960px-Darling_Wind_Farm.jpg",
        "alt": "신재생에너지공학 관련 사진 2",
        "credit": "Warren Rohner from Cape Town, South Africa · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Darling_Wind_Farm.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/ThreeGorgesDam-China2009.jpg/960px-ThreeGorgesDam-China2009.jpg",
        "alt": "신재생에너지공학 관련 사진 3",
        "credit": "Source file: Le Grand Portage Derivative work: Rehman · CC BY 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ThreeGorgesDam-China2009.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Steven%27s_Croft_Biomass_Plant_-_geograph.org.uk_-_800207.jpg",
        "alt": "신재생에너지공학 관련 사진 4",
        "credit": "Chris Newman · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Steven%27s_Croft_Biomass_Plant_-_geograph.org.uk_-_800207.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/El-v-01_ubt.jpeg",
        "alt": "신재생에너지공학 관련 사진 5",
        "credit": "Tomasz Sienicki [user: tsca, mail: tomasz.sienicki at gmail. · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:El-v-01_ubt.jpeg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/1990-_Renewable_energy_production%2C_by_source.svg/960px-1990-_Renewable_energy_production%2C_by_source.svg.png",
        "alt": "신재생에너지공학 관련 사진 6",
        "credit": "RCraig09 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1990-_Renewable_energy_production,_by_source.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Global_Energy_Consumption.svg/960px-Global_Energy_Consumption.svg.png",
        "alt": "신재생에너지공학 관련 사진 7",
        "credit": "Efbrazil for Version 1; User:RCraig09 for Version 11 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Global_Energy_Consumption.svg"
      }
    ]
  },
  "biomedical-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_%28%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C%29_01.JPG/960px-%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_%28%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C%29_01.JPG",
      "alt": "바이오메디컬공학 관련 사진 1",
      "credit": "Дмитрий Кошелев · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_(%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C)_01.JPG"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_%28%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C%29_01.JPG/960px-%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_%28%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C%29_01.JPG",
        "alt": "바이오메디컬공학 관련 사진 1",
        "credit": "Дмитрий Кошелев · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_(%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C)_01.JPG"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Hemodialysismachine.jpg/960px-Hemodialysismachine.jpg",
        "alt": "바이오메디컬공학 관련 사진 2",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hemodialysismachine.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Alcian_stain_micromass.jpg/960px-Alcian_stain_micromass.jpg",
        "alt": "바이오메디컬공학 관련 사진 3",
        "credit": "Original uploader was en:User:Cquan at en.wikipedia · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Alcian_stain_micromass.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Opampinstrumentation.svg/960px-Opampinstrumentation.svg.png",
        "alt": "바이오메디컬공학 관련 사진 4",
        "credit": "Alessio Damato · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Opampinstrumentation.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Brain_chrischan.jpg",
        "alt": "바이오메디컬공학 관련 사진 5",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Brain_chrischan.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/UltrasoundBPH.jpg/960px-UltrasoundBPH.jpg",
        "alt": "바이오메디컬공학 관련 사진 7",
        "credit": "Etan J. Tal · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:UltrasoundBPH.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/Prosthetic_toe.jpg",
        "alt": "바이오메디컬공학 관련 사진 7",
        "credit": "Jon Bodsworth · Copyrighted free use · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Prosthetic_toe.jpg"
      }
    ]
  },
  "biomechanics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Giovanni_Borelli_-_lim_joints_%28De_Motu_Animalium%29.jpg",
      "alt": "생체역학 관련 사진 1",
      "credit": "Giovanni Alfonso Borelli · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Giovanni_Borelli_-_lim_joints_(De_Motu_Animalium).jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Giovanni_Borelli_-_lim_joints_%28De_Motu_Animalium%29.jpg",
        "alt": "생체역학 관련 사진 1",
        "credit": "Giovanni Alfonso Borelli · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Giovanni_Borelli_-_lim_joints_(De_Motu_Animalium).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Penguinu.jpg",
        "alt": "생체역학 관련 사진 2",
        "credit": "by Kils; edited by Mbecker · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Penguinu.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Gait_graphs_v2.png/960px-Gait_graphs_v2.png",
        "alt": "생체역학 관련 사진 3",
        "credit": "Mokele · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gait_graphs_v2.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Teardrop_fracture.jpg",
        "alt": "생체역학 관련 사진 4",
        "credit": "Moquito 17 at en.wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Teardrop_fracture.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Hip_replacement_Image_3684-PH.jpg/960px-Hip_replacement_Image_3684-PH.jpg",
        "alt": "생체역학 관련 사진 6",
        "credit": "X-ray Image ID: 3684. Photographer: Unknown. · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hip_replacement_Image_3684-PH.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Repair-of-fracture-to-right-acetabulum.jpg/960px-Repair-of-fracture-to-right-acetabulum.jpg",
        "alt": "생체역학 관련 사진 7",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Repair-of-fracture-to-right-acetabulum.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/X_ray_internal_fixation_leg_fracture.jpg/960px-X_ray_internal_fixation_leg_fracture.jpg",
        "alt": "생체역학 관련 사진 7",
        "credit": "Nizil Shah · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:X_ray_internal_fixation_leg_fracture.jpg"
      }
    ]
  },
  "medical-imaging": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/CT_Scan_General_Illustration.jpg",
      "alt": "의료영상 관련 사진 1",
      "credit": "Ptrump16 · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:CT_Scan_General_Illustration.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/CT_Scan_General_Illustration.jpg",
        "alt": "의료영상 관련 사진 1",
        "credit": "Ptrump16 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CT_Scan_General_Illustration.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_04.jpg/960px-A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_04.jpg",
        "alt": "의료영상 관련 사진 2",
        "credit": "Harrison Keely · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_04.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/X-ray_General_Illustration.jpg/960px-X-ray_General_Illustration.jpg",
        "alt": "의료영상 관련 사진 3",
        "credit": "Ptrump16 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:X-ray_General_Illustration.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d8/MRI_Scan_General_Illustration.jpg",
        "alt": "의료영상 관련 사진 4",
        "credit": "Ptrump16 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MRI_Scan_General_Illustration.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_05.jpg/960px-A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_05.jpg",
        "alt": "의료영상 관련 사진 5",
        "credit": "Harrison Keely · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_05.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Abdominal_Ultrasound_General_Illustration.jpg/960px-Abdominal_Ultrasound_General_Illustration.jpg",
        "alt": "의료영상 관련 사진 6",
        "credit": "Ptrump16 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Abdominal_Ultrasound_General_Illustration.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/TomographyPrinciple_Illustration.png",
        "alt": "의료영상 관련 사진 7",
        "credit": "Dtrx · CC BY-SA 3.0 de · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:TomographyPrinciple_Illustration.png"
      }
    ]
  },
  "biosignal-processing": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/SinusRhythmLabels.svg/960px-SinusRhythmLabels.svg.png",
      "alt": "생체신호처리 관련 사진 1",
      "credit": "Created by Agateller (Anthony Atkielski), converted to svg b · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:SinusRhythmLabels.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/SinusRhythmLabels.svg/960px-SinusRhythmLabels.svg.png",
        "alt": "생체신호처리 관련 사진 1",
        "credit": "Created by Agateller (Anthony Atkielski), converted to svg b · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SinusRhythmLabels.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Normal_12_lead_EKG.jpg/960px-Normal_12_lead_EKG.jpg",
        "alt": "생체신호처리 관련 사진 3",
        "credit": "Ptrump16 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Normal_12_lead_EKG.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/12_lead_ECG_of_a_26_year_old_male.jpg/960px-12_lead_ECG_of_a_26_year_old_male.jpg",
        "alt": "생체신호처리 관련 사진 4",
        "credit": "MoodyGroove · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:12_lead_ECG_of_a_26_year_old_male.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/ECGfemaleathlete.jpg/960px-ECGfemaleathlete.jpg",
        "alt": "생체신호처리 관련 사진 5",
        "credit": "Johnorchard · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ECGfemaleathlete.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/EKG_sensor.jpg/960px-EKG_sensor.jpg",
        "alt": "생체신호처리 관련 사진 6",
        "credit": "Jud McCranie · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EKG_sensor.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Spike-waves.png",
        "alt": "생체신호처리 관련 사진 6",
        "credit": "Unknown · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spike-waves.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/ECG_Vector.svg/960px-ECG_Vector.svg.png",
        "alt": "생체신호처리 관련 사진 7",
        "credit": "Rick Manning · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ECG_Vector.svg"
      }
    ]
  },
  "semiconductor-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Intel_Fab_12%2C_Fab_22%2C_Fab_32.jpg/960px-Intel_Fab_12%2C_Fab_22%2C_Fab_32.jpg",
      "alt": "반도체공학 관련 사진 3",
      "credit": "neepster · CC BY-SA 2.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Intel_Fab_12,_Fab_22,_Fab_32.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/4-fach-NAND-C10.JPG/960px-4-fach-NAND-C10.JPG",
        "alt": "반도체공학 관련 사진 1",
        "credit": "Dgarte · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:4-fach-NAND-C10.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/1957%28Figure_9%29-Gate_oxide_transistor_by_Frosch_and_Derrick.png",
        "alt": "반도체공학 관련 사진 2",
        "credit": "Wikain · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1957(Figure_9)-Gate_oxide_transistor_by_Frosch_and_Derrick.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Intel_Fab_12%2C_Fab_22%2C_Fab_32.jpg/960px-Intel_Fab_12%2C_Fab_22%2C_Fab_32.jpg",
        "alt": "반도체공학 관련 사진 3",
        "credit": "neepster · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Intel_Fab_12,_Fab_22,_Fab_32.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/EPROM_Microchip_SuperMacro.jpg/960px-EPROM_Microchip_SuperMacro.jpg",
        "alt": "반도체공학 관련 사진 4",
        "credit": "Zephyris · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EPROM_Microchip_SuperMacro.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/NXP_PCF8577C_LCD_driver_with_I%C2%B2C_%28Colour_Corrected%29.jpg/960px-NXP_PCF8577C_LCD_driver_with_I%C2%B2C_%28Colour_Corrected%29.jpg",
        "alt": "반도체공학 관련 사진 5",
        "credit": "cole8888, https://flickr.com/photos/187597251@N05/ (aka Cole · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NXP_PCF8577C_LCD_driver_with_I%C2%B2C_(Colour_Corrected).jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Wafer_2_Zoll_bis_8_Zoll_2.jpg",
        "alt": "반도체공학 관련 사진 6",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wafer_2_Zoll_bis_8_Zoll_2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/80486DX2_200x.png/960px-80486DX2_200x.png",
        "alt": "반도체공학 관련 사진 7",
        "credit": "Taken by User:Uberpenguin with the assistance of Matt Gibbs  · CC BY-SA 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:80486DX2_200x.png"
      }
    ]
  },
  "semiconductor-devices": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Bipolar_Junction_Transistor_NPN_Structure.svg/960px-Bipolar_Junction_Transistor_NPN_Structure.svg.png",
      "alt": "반도체소자 관련 사진 1",
      "credit": "Uploaded by User MovGP0. Vectorized by Magasjukur2 · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Bipolar_Junction_Transistor_NPN_Structure.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Bipolar_Junction_Transistor_NPN_Structure.svg/960px-Bipolar_Junction_Transistor_NPN_Structure.svg.png",
        "alt": "반도체소자 관련 사진 1",
        "credit": "Uploaded by User MovGP0. Vectorized by Magasjukur2 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Bipolar_Junction_Transistor_NPN_Structure.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Replica-of-first-transistor.jpg",
        "alt": "반도체소자 관련 사진 2",
        "credit": "Federal employee · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Replica-of-first-transistor.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/1957%28Figure_9%29-Gate_oxide_transistor_by_Frosch_and_Derrick.png",
        "alt": "반도체소자 관련 사진 3",
        "credit": "Wikain · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1957(Figure_9)-Gate_oxide_transistor_by_Frosch_and_Derrick.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/D2PAK.JPG/960px-D2PAK.JPG",
        "alt": "반도체소자 관련 사진 4",
        "credit": "No machine-readable author provided. CyrilB~commonswiki assu · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:D2PAK.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f8/MOSFETs.jpg",
        "alt": "반도체소자 관련 사진 5",
        "credit": "Dicklyon at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MOSFETs.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/MOS_Capacitor.svg/960px-MOS_Capacitor.svg.png",
        "alt": "반도체소자 관련 사진 6",
        "credit": "MOS_Capacitor.png: Brews ohare derivative work: Fred the Oys · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MOS_Capacitor.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/MOSFET_functioning.svg/960px-MOSFET_functioning.svg.png",
        "alt": "반도체소자 관련 사진 7",
        "credit": "Olivier Deleage and Peter Scott · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:MOSFET_functioning.svg"
      }
    ]
  },
  "semiconductor-process": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Photolithography_etching_process.svg/960px-Photolithography_etching_process.svg.png",
      "alt": "반도체공정 관련 사진 4",
      "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Photolithography_etching_process.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/4-fach-NAND-C10.JPG/960px-4-fach-NAND-C10.JPG",
        "alt": "반도체공정 관련 사진 1",
        "credit": "Dgarte · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:4-fach-NAND-C10.JPG"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/1957%28Figure_9%29-Gate_oxide_transistor_by_Frosch_and_Derrick.png",
        "alt": "반도체공정 관련 사진 2",
        "credit": "Wikain · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1957(Figure_9)-Gate_oxide_transistor_by_Frosch_and_Derrick.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Intel_Fab_12%2C_Fab_22%2C_Fab_32.jpg/960px-Intel_Fab_12%2C_Fab_22%2C_Fab_32.jpg",
        "alt": "반도체공정 관련 사진 3",
        "credit": "neepster · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Intel_Fab_12,_Fab_22,_Fab_32.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Photolithography_etching_process.svg/960px-Photolithography_etching_process.svg.png",
        "alt": "반도체공정 관련 사진 4",
        "credit": "Cmglee · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Photolithography_etching_process.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Wafertraksystem.jpg/960px-Wafertraksystem.jpg",
        "alt": "반도체공정 관련 사진 5",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Wafertraksystem.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Yellow_fluorescent_light_spectrum.png/960px-Yellow_fluorescent_light_spectrum.png",
        "alt": "반도체공정 관련 사진 6",
        "credit": "Deglr6328 at English Wikipedia · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Yellow_fluorescent_light_spectrum.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Diffraction_order_spectrum_with_range_of_illumination.png",
        "alt": "반도체공정 관련 사진 7",
        "credit": "Guiding light · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diffraction_order_spectrum_with_range_of_illumination.png"
      }
    ]
  },
  "vlsi-design": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Intel_8080_open-closed.jpg/960px-Intel_8080_open-closed.jpg",
      "alt": "VLSI설계 관련 사진 1",
      "credit": "The Science Museum UK · CC BY 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Intel_8080_open-closed.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Intel_8080_open-closed.jpg/960px-Intel_8080_open-closed.jpg",
        "alt": "VLSI설계 관련 사진 1",
        "credit": "The Science Museum UK · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Intel_8080_open-closed.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Diopsis.jpg",
        "alt": "VLSI설계 관련 사진 2",
        "credit": "Unknown Author · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Diopsis.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Integrated_circuit_designer_Hughes_Aircraft_Company.jpg/960px-Integrated_circuit_designer_Hughes_Aircraft_Company.jpg",
        "alt": "VLSI설계 관련 사진 3",
        "credit": "Hughes Aircraft Company · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Integrated_circuit_designer_Hughes_Aircraft_Company.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Integrated_circuit_design.png/960px-Integrated_circuit_design.png",
        "alt": "VLSI설계 관련 사진 4",
        "credit": "Linear77 · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Integrated_circuit_design.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/FlowPhysicalDesign.png/960px-FlowPhysicalDesign.png",
        "alt": "VLSI설계 관련 사진 5",
        "credit": "Linear77 · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:FlowPhysicalDesign.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/CMOS_inverter.svg/960px-CMOS_inverter.svg.png",
        "alt": "VLSI설계 관련 사진 6",
        "credit": "Abaddon1337 · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CMOS_inverter.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/1957%28Figure_9%29-Gate_oxide_transistor_by_Frosch_and_Derrick.png",
        "alt": "VLSI설계 관련 사진 7",
        "credit": "Wikain · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1957(Figure_9)-Gate_oxide_transistor_by_Frosch_and_Derrick.png"
      }
    ]
  },
  "artificial-intelligence": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/General_Formal_Ontology.svg/960px-General_Formal_Ontology.svg.png",
      "alt": "인공지능 관련 사진 1",
      "credit": "UX Stalin · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:General_Formal_Ontology.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/General_Formal_Ontology.svg/960px-General_Formal_Ontology.svg.png",
        "alt": "인공지능 관련 사진 1",
        "credit": "UX Stalin · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:General_Formal_Ontology.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Supervised_and_unsupervised_learning.png",
        "alt": "인공지능 관련 사진 2",
        "credit": "Balkiss.hamad · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Supervised_and_unsupervised_learning.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Kismet-IMG_6007-gradient.jpg/960px-Kismet-IMG_6007-gradient.jpg",
        "alt": "인공지능 관련 사진 3",
        "credit": "Rama · CC BY-SA 3.0 fr · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kismet-IMG_6007-gradient.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/SimpleBayesNet.svg/960px-SimpleBayesNet.svg.png",
        "alt": "인공지능 관련 사진 4",
        "credit": "AnAj · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SimpleBayesNet.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Artificial_neural_network.svg/960px-Artificial_neural_network.svg.png",
        "alt": "인공지능 관련 사진 5",
        "credit": "en:User:Cburnett · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Artificial_neural_network.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/AI-ML-DL.svg/960px-AI-ML-DL.svg.png",
        "alt": "인공지능 관련 사진 6",
        "credit": "Original file: Avimanyu786 SVG version: Tukijaaliwa · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AI-ML-DL.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Raspberry_Pi_AI_Kit_for_Raspberry_Pi_5_complete_Kit_07.jpg/960px-Raspberry_Pi_AI_Kit_for_Raspberry_Pi_5_complete_Kit_07.jpg",
        "alt": "인공지능 관련 사진 7",
        "credit": "Suyash Dwivedi · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_AI_Kit_for_Raspberry_Pi_5_complete_Kit_07.jpg"
      }
    ]
  },
  "machine-learning": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/AI-ML-DL.svg/960px-AI-ML-DL.svg.png",
      "alt": "기계학습 관련 사진 1",
      "credit": "Original file: Avimanyu786 SVG version: Tukijaaliwa · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:AI-ML-DL.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/AI-ML-DL.svg/960px-AI-ML-DL.svg.png",
        "alt": "기계학습 관련 사진 1",
        "credit": "Original file: Avimanyu786 SVG version: Tukijaaliwa · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AI-ML-DL.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Supervised_and_unsupervised_learning.png",
        "alt": "기계학습 관련 사진 2",
        "credit": "Balkiss.hamad · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Supervised_and_unsupervised_learning.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Svm_max_sep_hyperplane_with_margin.png",
        "alt": "기계학습 관련 사진 3",
        "credit": "Cyc · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Svm_max_sep_hyperplane_with_margin.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Reinforcement_learning_diagram.svg/960px-Reinforcement_learning_diagram.svg.png",
        "alt": "기계학습 관련 사진 4",
        "credit": "Megajuice · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Reinforcement_learning_diagram.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Decision_Tree.jpg",
        "alt": "기계학습 관련 사진 5",
        "credit": "Gilgoldm · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Decision_Tree.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Linear_regression.svg/960px-Linear_regression.svg.png",
        "alt": "기계학습 관련 사진 6",
        "credit": "Sewaqu · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linear_regression.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Regressions_sine_demo.svg/960px-Regressions_sine_demo.svg.png",
        "alt": "기계학습 관련 사진 7",
        "credit": "Shiyu Ji · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Regressions_sine_demo.svg"
      }
    ]
  },
  "deep-learning": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Deep_Learning.jpg/960px-Deep_Learning.jpg",
      "alt": "딥러닝 관련 사진 1",
      "credit": "Sven Behnke · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Deep_Learning.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Deep_Learning.jpg/960px-Deep_Learning.jpg",
        "alt": "딥러닝 관련 사진 1",
        "credit": "Sven Behnke · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Deep_Learning.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/AI-ML-DL.svg/960px-AI-ML-DL.svg.png",
        "alt": "딥러닝 관련 사진 2",
        "credit": "Original file: Avimanyu786 SVG version: Tukijaaliwa · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AI-ML-DL.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Simplified_neural_network_training_example.svg/960px-Simplified_neural_network_training_example.svg.png",
        "alt": "딥러닝 관련 사진 3",
        "credit": "Mikael Häggström, M.D. Author info - Reusing images- Conflic · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simplified_neural_network_training_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Simplified_neural_network_example.svg/960px-Simplified_neural_network_example.svg.png",
        "alt": "딥러닝 관련 사진 4",
        "credit": "Mikael Häggström, M.D. Author info - Reusing images- Conflic · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simplified_neural_network_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Simplified_neural_network_model_example.svg/960px-Simplified_neural_network_model_example.svg.png",
        "alt": "딥러닝 관련 사진 6",
        "credit": "Mikael Häggström, M.D. Author info - Reusing images- Conflic · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simplified_neural_network_model_example.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/Neuron3.png",
        "alt": "딥러닝 관련 사진 7",
        "credit": "Egm4313.s12 (Prof. Loc Vu-Quoc) · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Neuron3.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Single_layer_ann.svg/960px-Single_layer_ann.svg.png",
        "alt": "딥러닝 관련 사진 7",
        "credit": "Mcstrother · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Single_layer_ann.svg"
      }
    ]
  },
  "computer-vision": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Intersection_over_Union_-_object_detection_bounding_boxes.jpg",
      "alt": "컴퓨터비전 관련 사진 1",
      "credit": "Adrian Rosebrock · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Intersection_over_Union_-_object_detection_bounding_boxes.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Intersection_over_Union_-_object_detection_bounding_boxes.jpg",
        "alt": "컴퓨터비전 관련 사진 1",
        "credit": "Adrian Rosebrock · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Intersection_over_Union_-_object_detection_bounding_boxes.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Simplified_neural_network_training_example.svg/960px-Simplified_neural_network_training_example.svg.png",
        "alt": "컴퓨터비전 관련 사진 2",
        "credit": "Mikael Häggström, M.D. Author info - Reusing images- Conflic · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simplified_neural_network_training_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Simplified_neural_network_model_example.svg/960px-Simplified_neural_network_model_example.svg.png",
        "alt": "컴퓨터비전 관련 사진 3",
        "credit": "Mikael Häggström, M.D. Author info - Reusing images- Conflic · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simplified_neural_network_model_example.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Simplified_neural_network_example.svg/960px-Simplified_neural_network_example.svg.png",
        "alt": "컴퓨터비전 관련 사진 4",
        "credit": "Mikael Häggström, M.D. Author info - Reusing images- Conflic · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Simplified_neural_network_example.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Synthesizing_3D_Shapes_via_Modeling_Multi-View_Depth_Maps_and_Silhouettes_With_Deep_Generative_Networks.png",
        "alt": "컴퓨터비전 관련 사진 5",
        "credit": "Arsi Warrior · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Synthesizing_3D_Shapes_via_Modeling_Multi-View_Depth_Maps_and_Silhouettes_With_Deep_Generative_Networks.png"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/96/Mars_Science_Laboratory%2C_2011-Present.jpg",
        "alt": "컴퓨터비전 관련 사진 6",
        "credit": "NASA on The Commons · No restrictions · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mars_Science_Laboratory,_2011-Present.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Finger_sensor.webp",
        "alt": "컴퓨터비전 관련 사진 7",
        "credit": "Mitsuhito Ando, Toshinobu Takei &amp; Hiromi Mochiyama · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Finger_sensor.webp"
      }
    ]
  },
  "natural-language-processing": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/AST_Document.svg/960px-AST_Document.svg.png",
      "alt": "자연어처리 관련 사진 1",
      "credit": "Bert Niehaus · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:AST_Document.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/AST_Document.svg/960px-AST_Document.svg.png",
        "alt": "자연어처리 관련 사진 1",
        "credit": "Bert Niehaus · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AST_Document.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Hebrew_stop_words_word_cloud.png",
        "alt": "자연어처리 관련 사진 2",
        "credit": "Saifunny · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hebrew_stop_words_word_cloud.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Eustagger_euskal_lematizatzailearen_adibidea.png/960px-Eustagger_euskal_lematizatzailearen_adibidea.png",
        "alt": "자연어처리 관련 사진 3",
        "credit": "Ixa Taldea, Maxux Aranzabe, Kepa Sarasola · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Eustagger_euskal_lematizatzailearen_adibidea.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Entity_Linking_-_Example_of_pipeline.png/960px-Entity_Linking_-_Example_of_pipeline.png",
        "alt": "자연어처리 관련 사진 4",
        "credit": "Aparravi · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Entity_Linking_-_Example_of_pipeline.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Use_of_Firefox%27_%27Translate_selection_to_English%27_machine_translation_on_Commons_talk_meta_pages_02.png/960px-Use_of_Firefox%27_%27Translate_selection_to_English%27_machine_translation_on_Commons_talk_meta_pages_02.png",
        "alt": "자연어처리 관련 사진 5",
        "credit": "See page revision history · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Use_of_Firefox%27_%27Translate_selection_to_English%27_machine_translation_on_Commons_talk_meta_pages_02.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/The_number_of_publications_about_Large_Language_Models_by_year.png/960px-The_number_of_publications_about_Large_Language_Models_by_year.png",
        "alt": "자연어처리 관련 사진 6",
        "credit": "ApoieRacional · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_number_of_publications_about_Large_Language_Models_by_year.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Trends_in_AI_training_FLOP_over_time_%282010-2025%29.svg/960px-Trends_in_AI_training_FLOP_over_time_%282010-2025%29.svg.png",
        "alt": "자연어처리 관련 사진 7",
        "credit": "Epoch AI · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Trends_in_AI_training_FLOP_over_time_(2010-2025).svg"
      }
    ]
  },
  "photoelectric-effect": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Photoelectric_effect_in_a_solid_-_diagram.svg/960px-Photoelectric_effect_in_a_solid_-_diagram.svg.png",
      "alt": "광전 효과 관련 사진 1",
      "credit": "Ponor · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Photoelectric_effect_in_a_solid_-_diagram.svg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Photoelectric_effect_in_a_solid_-_diagram.svg/960px-Photoelectric_effect_in_a_solid_-_diagram.svg.png",
        "alt": "광전 효과 관련 사진 1",
        "credit": "Ponor · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Photoelectric_effect_in_a_solid_-_diagram.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Photoelectric_effect_-_stopping_voltage_diagram_for_zinc_-_English.svg/960px-Photoelectric_effect_-_stopping_voltage_diagram_for_zinc_-_English.svg.png",
        "alt": "광전 효과 관련 사진 2",
        "credit": "Ponor · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Photoelectric_effect_-_stopping_voltage_diagram_for_zinc_-_English.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Gold_leaf_electroscope_1869.png",
        "alt": "광전 효과 관련 사진 3",
        "credit": "James Edward Henry Gordon · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Gold_leaf_electroscope_1869.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Photomultiplier_schema_en.png/960px-Photomultiplier_schema_en.png",
        "alt": "광전 효과 관련 사진 4",
        "credit": "de:Benutzer:Jkrieger, translation by Dietzel65 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Photomultiplier_schema_en.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/ARPES_setup_-_ultraviolet_source_-_sample_holder_-_electron_analyzer.svg/960px-ARPES_setup_-_ultraviolet_source_-_sample_holder_-_electron_analyzer.svg.png",
        "alt": "광전 효과 관련 사진 5",
        "credit": "Ponor · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ARPES_setup_-_ultraviolet_source_-_sample_holder_-_electron_analyzer.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Dominant_Photon-Matter_Interaction.svg/960px-Dominant_Photon-Matter_Interaction.svg.png",
        "alt": "광전 효과 관련 사진 6",
        "credit": "Michael Weinold · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Dominant_Photon-Matter_Interaction.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ef/A_micrograph_of_the_corner_of_the_photosensor_array_of_a_%E2%80%98webcam%E2%80%99.jpeg",
        "alt": "광전 효과 관련 사진 7",
        "credit": "Natural Philo · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:A_micrograph_of_the_corner_of_the_photosensor_array_of_a_%E2%80%98webcam%E2%80%99.jpeg"
      }
    ]
  },
  "mri": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Siemens_Magnetom_Aera_MRI_scanner.jpg/960px-Siemens_Magnetom_Aera_MRI_scanner.jpg",
      "alt": "MRI(자기공명영상) 관련 사진 6",
      "credit": "Ptrump16 · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Siemens_Magnetom_Aera_MRI_scanner.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mri_scanner_schematic_labelled.svg/960px-Mri_scanner_schematic_labelled.svg.png",
        "alt": "MRI(자기공명영상) 관련 사진 1",
        "credit": "Unknown · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Mri_scanner_schematic_labelled.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Glebefields_Health_Centre_-_2020-03-22_-_Andy_Mabbett_-_03.jpg/960px-Glebefields_Health_Centre_-_2020-03-22_-_Andy_Mabbett_-_03.jpg",
        "alt": "MRI(자기공명영상) 관련 사진 2",
        "credit": "Andy Mabbett · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Glebefields_Health_Centre_-_2020-03-22_-_Andy_Mabbett_-_03.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4d/TR_TE.jpg",
        "alt": "MRI(자기공명영상) 관련 사진 3",
        "credit": "Rádiológ · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:TR_TE.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/T1t2PD.jpg",
        "alt": "MRI(자기공명영상) 관련 사진 4",
        "credit": "KieranMaher at English Wikibooks · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:T1t2PD.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Spin_Orientations_During_Relaxation.jpg/960px-Spin_Orientations_During_Relaxation.jpg",
        "alt": "MRI(자기공명영상) 관련 사진 5",
        "credit": "Sea438 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Spin_Orientations_During_Relaxation.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Siemens_Magnetom_Aera_MRI_scanner.jpg/960px-Siemens_Magnetom_Aera_MRI_scanner.jpg",
        "alt": "MRI(자기공명영상) 관련 사진 6",
        "credit": "Ptrump16 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Siemens_Magnetom_Aera_MRI_scanner.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f2/White_Matter_Connections_Obtained_with_MRI_Tractography.png",
        "alt": "MRI(자기공명영상) 관련 사진 7",
        "credit": "Xavier Gigandet et. al. · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:White_Matter_Connections_Obtained_with_MRI_Tractography.png"
      }
    ]
  },
  "maglev": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/L0-950.jpg/960px-L0-950.jpg",
      "alt": "자기부상열차 관련 사진 1",
      "credit": "Saruno Hirobano · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:L0-950.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/L0-950.jpg/960px-L0-950.jpg",
        "alt": "자기부상열차 관련 사진 1",
        "credit": "Saruno Hirobano · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:L0-950.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Linimo-2.jpg",
        "alt": "자기부상열차 관련 사진 2",
        "credit": "Gnsin · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Linimo-2.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Birmingham_International_Maglev.jpg/960px-Birmingham_International_Maglev.jpg",
        "alt": "자기부상열차 관련 사진 3",
        "credit": "MaltaGC · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Birmingham_International_Maglev.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Transrapid_08.jpg",
        "alt": "자기부상열차 관련 사진 4",
        "credit": "Stahlkocher · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Transrapid_08.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HSST-03_in_okazaki_minami_park.jpg/960px-HSST-03_in_okazaki_minami_park.jpg",
        "alt": "자기부상열차 관련 사진 5",
        "credit": "LonelyPlanet · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:HSST-03_in_okazaki_minami_park.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/ECOBEE.jpg/960px-ECOBEE.jpg",
        "alt": "자기부상열차 관련 사진 6",
        "credit": "Minseong Kim · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:ECOBEE.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Maglev_on_Tongji_Apr._2014.jpg",
        "alt": "자기부상열차 관련 사진 7",
        "credit": "Wayne meyer · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Maglev_on_Tongji_Apr._2014.jpg"
      }
    ]
  },
  "nuclear-power": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Centrale-nucl%C3%A9aire-de-saint-alban-1.jpg/960px-Centrale-nucl%C3%A9aire-de-saint-alban-1.jpg",
      "alt": "원자력 발전(핵분열) 관련 사진 1",
      "credit": "Pilat.Oueb · CC BY-SA 4.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Centrale-nucl%C3%A9aire-de-saint-alban-1.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Centrale-nucl%C3%A9aire-de-saint-alban-1.jpg/960px-Centrale-nucl%C3%A9aire-de-saint-alban-1.jpg",
        "alt": "원자력 발전(핵분열) 관련 사진 1",
        "credit": "Pilat.Oueb · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Centrale-nucl%C3%A9aire-de-saint-alban-1.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Obninsk_04710062_%288383320538%29.jpg/960px-Obninsk_04710062_%288383320538%29.jpg",
        "alt": "원자력 발전(핵분열) 관련 사진 2",
        "credit": "IAEA Imagebank · CC BY-SA 2.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Obninsk_04710062_(8383320538).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Calder_Hall_nuclear_power_station%2C_after_opening.jpg/960px-Calder_Hall_nuclear_power_station%2C_after_opening.jpg",
        "alt": "원자력 발전(핵분열) 관련 사진 3",
        "credit": "UK government agencies · OGL 3 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Calder_Hall_nuclear_power_station,_after_opening.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Shippingport_Reactor.jpg",
        "alt": "원자력 발전(핵분열) 관련 사진 4",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Shippingport_Reactor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Kashiwazaki-Kariwa_Nuclear_Power_Plant_14-Aug-2019_%28cropped%29.jpg/960px-Kashiwazaki-Kariwa_Nuclear_Power_Plant_14-Aug-2019_%28cropped%29.jpg",
        "alt": "원자력 발전(핵분열) 관련 사진 5",
        "credit": "皓月旗 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Kashiwazaki-Kariwa_Nuclear_Power_Plant_14-Aug-2019_(cropped).jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Taishan_Nuclear_Power_Plant.jpg/960px-Taishan_Nuclear_Power_Plant.jpg",
        "alt": "원자력 발전(핵분열) 관련 사진 6",
        "credit": "EDF Energy · Attribution · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Taishan_Nuclear_Power_Plant.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Vogtle_NPP.jpg/960px-Vogtle_NPP.jpg",
        "alt": "원자력 발전(핵분열) 관련 사진 7",
        "credit": "NRC · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Vogtle_NPP.jpg"
      }
    ]
  },
  "nuclear-fusion": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/EAST_Tokamak_plasma_image3.jpg",
      "alt": "핵융합(태양의 에너지) 관련 사진 1",
      "credit": "Xiang Gao, Yao Yang, Tao Zhang, Haiqing Liu, Guoqiang Li, Ti · CC BY 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:EAST_Tokamak_plasma_image3.jpg"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/EAST_Tokamak_plasma_image3.jpg",
        "alt": "핵융합(태양의 에너지) 관련 사진 1",
        "credit": "Xiang Gao, Yao Yang, Tao Zhang, Haiqing Liu, Guoqiang Li, Ti · CC BY 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:EAST_Tokamak_plasma_image3.jpg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/df/Sun_in_X-Ray.png",
        "alt": "핵융합(태양의 에너지) 관련 사진 2",
        "credit": "NASA Goddard Laboratory for Atmospheres and Yohkoh Legacy da · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Sun_in_X-Ray.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Binding_energy_curve_-_common_isotopes.svg/960px-Binding_energy_curve_-_common_isotopes.svg.png",
        "alt": "핵융합(태양의 에너지) 관련 사진 3",
        "credit": "Fastfission · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Binding_energy_curve_-_common_isotopes.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Fusion_rxnrate.svg/960px-Fusion_rxnrate.svg.png",
        "alt": "핵융합(태양의 에너지) 관련 사진 4",
        "credit": "Dstrozzi · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fusion_rxnrate.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Fusion_Triples_2021.png",
        "alt": "핵융합(태양의 에너지) 관련 사진 5",
        "credit": "Wurzel, Samuel E., and Scott C. Hsu. \"Progress toward fusion · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fusion_Triples_2021.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Chart_of_Fusion_Approaches.png/960px-Chart_of_Fusion_Approaches.png",
        "alt": "핵융합(태양의 에너지) 관련 사진 6",
        "credit": "WikiHelper2221 · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Chart_of_Fusion_Approaches.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/NIF_output_over_11_years_without_legend.png/960px-NIF_output_over_11_years_without_legend.png",
        "alt": "핵융합(태양의 에너지) 관련 사진 7",
        "credit": "Created by the Indirect Drive ICF Collaboration, published b · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:NIF_output_over_11_years_without_legend.png"
      }
    ]
  },
  "fuel-cell": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Fuel_cell_NASA_p48600ac.jpg/960px-Fuel_cell_NASA_p48600ac.jpg",
      "alt": "수소 연료전지 관련 사진 1",
      "credit": "Unknown · Public domain · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Fuel_cell_NASA_p48600ac.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Fuel_cell_NASA_p48600ac.jpg/960px-Fuel_cell_NASA_p48600ac.jpg",
        "alt": "수소 연료전지 관련 사진 1",
        "credit": "Unknown · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Fuel_cell_NASA_p48600ac.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Solid_oxide_fuel_cell_protonic.svg/960px-Solid_oxide_fuel_cell_protonic.svg.png",
        "alt": "수소 연료전지 관련 사진 2",
        "credit": "R.Dervisoglu · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Solid_oxide_fuel_cell_protonic.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/1839_William_Grove_Fuel_Cell.jpg",
        "alt": "수소 연료전지 관련 사진 3",
        "credit": "EERE · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:1839_William_Grove_Fuel_Cell.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/AllByYear-2023-10-24.png/960px-AllByYear-2023-10-24.png",
        "alt": "수소 연료전지 관련 사진 4",
        "credit": "Walter Tau · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:AllByYear-2023-10-24.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/PEM_fuelcell.svg/960px-PEM_fuelcell.svg.png",
        "alt": "수소 연료전지 관련 사진 5",
        "credit": "Jafet at English Wikipedia · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PEM_fuelcell.svg"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Condensation.jpg",
        "alt": "수소 연료전지 관련 사진 6",
        "credit": "Olt54 · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Condensation.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/SEM_micrograph_of_an_MEA_cross_section.jpg/960px-SEM_micrograph_of_an_MEA_cross_section.jpg",
        "alt": "수소 연료전지 관련 사진 7",
        "credit": "Xi Yin · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:SEM_micrograph_of_an_MEA_cross_section.jpg"
      }
    ]
  },
  "noise-cancelling": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Headphones-Sennheiser-HD555.jpg/960px-Headphones-Sennheiser-HD555.jpg",
      "alt": "노이즈 캔슬링 이어폰 관련 사진 6",
      "credit": "Adamantios · CC BY-SA 3.0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Headphones-Sennheiser-HD555.jpg"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Headphones-Sennheiser-HD555.jpg/960px-Headphones-Sennheiser-HD555.jpg",
        "alt": "노이즈 캔슬링 이어폰 관련 사진 6",
        "credit": "Adamantios · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Headphones-Sennheiser-HD555.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/S%C5%82uchawki_referencyjne_K-701_firmy_AKG.jpg/960px-S%C5%82uchawki_referencyjne_K-701_firmy_AKG.jpg",
        "alt": "노이즈 캔슬링 이어폰 관련 사진 2",
        "credit": "http://muzyczny.pl · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:S%C5%82uchawki_referencyjne_K-701_firmy_AKG.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Headset_adaptor.jpg/960px-Headset_adaptor.jpg",
        "alt": "노이즈 캔슬링 이어폰 관련 사진 7",
        "credit": "Andrewa · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Headset_adaptor.jpg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Headphone-transducer.jpg/960px-Headphone-transducer.jpg",
        "alt": "노이즈 캔슬링 이어폰 관련 사진 4",
        "credit": "Iain Fergusson - Iainf 05:45, 24 June 2006 (UTC) · CC BY 2.5 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Headphone-transducer.jpg"
      }
    ]
  },
  "crispr": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png/960px-Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png",
      "alt": "유전자 가위(크리스퍼) 관련 사진 1",
      "credit": "Deposition authors: Nishimasu, H., Ishitani, R., Nureki, O.; · CC0 · Wikimedia Commons",
      "page": "https://commons.wikimedia.org/wiki/File:Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png/960px-Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png",
        "alt": "유전자 가위(크리스퍼) 관련 사진 1",
        "credit": "Deposition authors: Nishimasu, H., Ishitani, R., Nureki, O.; · CC0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/GRNA-Cas9.svg/960px-GRNA-Cas9.svg.png",
        "alt": "유전자 가위(크리스퍼) 관련 사진 2",
        "credit": "marius walter · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:GRNA-Cas9.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/XBio_illustration_%E2%80%93_crRNA.png/960px-XBio_illustration_%E2%80%93_crRNA.png",
        "alt": "유전자 가위(크리스퍼) 관련 사진 3",
        "credit": "explorebiology · CC BY 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:XBio_illustration_%E2%80%93_crRNA.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/DNA_Repair.png/960px-DNA_Repair.png",
        "alt": "유전자 가위(크리스퍼) 관련 사진 4",
        "credit": "Mariuswalter · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:DNA_Repair.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/CRISPR_overview_-_en.svg/960px-CRISPR_overview_-_en.svg.png",
        "alt": "유전자 가위(크리스퍼) 관련 사진 5",
        "credit": "Kaidor · Public domain · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CRISPR_overview_-_en.svg"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/CRISPR_transfection.png/960px-CRISPR_transfection.png",
        "alt": "유전자 가위(크리스퍼) 관련 사진 6",
        "credit": "Nielsrca · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:CRISPR_transfection.png"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/PAMs_of_different_CRISPR_nucleases.svg/960px-PAMs_of_different_CRISPR_nucleases.svg.png",
        "alt": "유전자 가위(크리스퍼) 관련 사진 7",
        "credit": "J.J.Froehlich · CC BY-SA 4.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:PAMs_of_different_CRISPR_nucleases.svg"
      }
    ]
  }
};

export function getThingGallery(slug: string): ThingGallery | undefined {
  return thingGalleries[slug];
}

export function getThingImage(slug: string): ThingImage | undefined {
  return thingGalleries[slug]?.cover;
}
