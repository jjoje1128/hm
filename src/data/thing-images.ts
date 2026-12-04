export type ThingImage = {
  src: string;
  alt: string;
  credit: string;
};

export type ThingGallery = {
  cover: ThingImage;
  slides: ThingImage[];
};

export const thingGalleries: Record<string, ThingGallery> = {
  "microwave": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/Panasonic_NN-SD69LS_20220410.jpg",
      "alt": "전자레인지 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/Panasonic_NN-SD69LS_20220410.jpg",
        "alt": "전자레인지 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/1971rr4.jpg/1280px-1971rr4.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Burnt_popcorn_from_a_microwave.jpg/1280px-Burnt_popcorn_from_a_microwave.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Control_panel_on_an_open_microwave_oven_%28125wiki%29.jpg/1280px-Control_panel_on_an_open_microwave_oven_%28125wiki%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/05/Cooking_with_radio_waves_-_Chicago_Worlds_Fair_1933.jpg",
        "alt": "전자레인지와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Cooking_with_radio_waves_-_Short_Wave_Craft_Nov_1933_cover.jpg",
        "alt": "전자레인지 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Fiskarsin_mikrouuni_1965_%282%29.jpg/1280px-Fiskarsin_mikrouuni_1965_%282%29.jpg",
        "alt": "전자레인지 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/16/Magnetron2.jpg",
        "alt": "전자레인지 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "refrigerator": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Commercial_Refrigerator_Advertisement_1905.jpg/1280px-Commercial_Refrigerator_Advertisement_1905.jpg",
      "alt": "냉장고 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Commercial_Refrigerator_Advertisement_1905.jpg/1280px-Commercial_Refrigerator_Advertisement_1905.jpg",
        "alt": "냉장고 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Open_refrigerator_with_food_at_night.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/1963_Frigidaire_Imperial_refrigerator.jpg/1280px-1963_Frigidaire_Imperial_refrigerator.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/A_Samsung_Refrigerator.jpg/1280px-A_Samsung_Refrigerator.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Antique_refrigerator_-_Hemingway_House.jpg/1280px-Antique_refrigerator_-_Hemingway_House.jpg",
        "alt": "냉장고와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/AppareilCarr%C3%A9.jpg/1280px-AppareilCarr%C3%A9.jpg",
        "alt": "냉장고 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/df/DOMELRE_refrigerator_c._1914.png",
        "alt": "냉장고 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Heat_pump_unit.webp",
        "alt": "냉장고 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "air-conditioner": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg",
      "alt": "에어컨 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/MITSUBISHI_ELECTRIC_WINDOW_TYPE_AIR_CONDITIONER_OUTDOOR_UNIT.jpg",
        "alt": "에어컨 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/20080708_Chicago_City_Hall_Green_Roof.JPG/1280px-20080708_Chicago_City_Hall_Green_Roof.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/A649%2C_University_Motor_Inn%2C_Schuylkill_River%2C_Philadelphia%2C_2018.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/ACFujitsu2.jpg/1280px-ACFujitsu2.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Condizionatore_portatile_3.jpg/1280px-Condizionatore_portatile_3.jpg",
        "alt": "에어컨와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/DAIKIN_AIR_CONDITIONER_INDOOR_UNIT.jpg/1280px-DAIKIN_AIR_CONDITIONER_INDOOR_UNIT.jpg",
        "alt": "에어컨 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/DAIKIN_AIR_CONDITIONER_INDOOR_UNIT_%284%29.jpg/1280px-DAIKIN_AIR_CONDITIONER_INDOOR_UNIT_%284%29.jpg",
        "alt": "에어컨 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Daikin_2014_%28cropped%29.jpg/1280px-Daikin_2014_%28cropped%29.jpg",
        "alt": "에어컨 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "washing-machine": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Electric_Rotor_Washer.JPG/1280px-Electric_Rotor_Washer.JPG",
      "alt": "세탁기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Electric_Rotor_Washer.JPG/1280px-Electric_Rotor_Washer.JPG",
        "alt": "세탁기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/LG_%EB%93%9C%EB%9F%BC%EC%84%B8%ED%83%81%EA%B8%B0%EC%99%80_%EC%8B%9D%EA%B8%B0%EC%84%B8%EC%B2%99%EA%B8%B0%2C_%EC%98%81%EA%B5%AD%EC%84%9C_%EB%AC%BC%EC%82%AC%EC%9A%A9_%ED%9A%A8%EC%9C%A8_%EC%B5%9C%EC%9A%B0%EC%88%98_%EC%A0%9C%ED%92%88_%EC%88%98%EC%83%81.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Drum_of_a_washing_machine_%28Bosch_Maxx_WFO_2440%29.jpg/1280px-Drum_of_a_washing_machine_%28Bosch_Maxx_WFO_2440%29.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/EU_washing_machines_label.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/European_top_washingmachine.jpg",
        "alt": "세탁기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Fulling_mill_bockler.jpg",
        "alt": "세탁기 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/GE_2_Speed_Commercial_Washers.JPG/1280px-GE_2_Speed_Commercial_Washers.JPG",
        "alt": "세탁기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Hoover_0307_pulsator_washing_machine_%281%29.jpg",
        "alt": "세탁기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "vacuum-cleaner": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Numatic_Henry_vacuum_cleaner_%283308986870%29_%28cropped%29.jpg",
      "alt": "청소기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Numatic_Henry_vacuum_cleaner_%283308986870%29_%28cropped%29.jpg",
        "alt": "청소기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/2043963769_cf57dac8d7_b_train_aspirateur.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/AEG_vacuum_cleaner.jpg/1280px-AEG_vacuum_cleaner.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Automotive_vacuums_in_Bayonet_Point%2C_Florida.jpg/1280px-Automotive_vacuums_in_Bayonet_Point%2C_Florida.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Drainvac_central_vacuum_with_air_inlet.jpg/1280px-Drainvac_central_vacuum_with_air_inlet.jpg",
        "alt": "청소기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Dusting_brush_rus.png",
        "alt": "청소기 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Early_electric_vacuum_cleaner%2C_circa_1908.jpg/1280px-Early_electric_vacuum_cleaner%2C_circa_1908.jpg",
        "alt": "청소기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "hair-dryer": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Hairdryer_20101109.jpg",
      "alt": "헤어드라이어 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Hairdryer_20101109.jpg",
        "alt": "헤어드라이어 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/98/AEG_Foen_Nr72355_03_mod03_res.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Bonnet-hood_hair_dryer%2C_1965.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Bonnet_hair_dryer%2C_circa_early_1970s.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Braun_hair_dryer.jpg/1280px-Braun_hair_dryer.jpg",
        "alt": "헤어드라이어와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Excelsior_hair_dryer_1962.jpg/1280px-Excelsior_hair_dryer_1962.jpg",
        "alt": "헤어드라이어 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Girl_under_hair_dryer%2C_1958.jpg",
        "alt": "헤어드라이어 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9e/HairDryer.jpg",
        "alt": "헤어드라이어 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "toaster": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/General_Electric_Model_D-12_toaster%2C_1910s.jpg/1280px-General_Electric_Model_D-12_toaster%2C_1910s.jpg",
      "alt": "토스터 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/General_Electric_Model_D-12_toaster%2C_1910s.jpg/1280px-General_Electric_Model_D-12_toaster%2C_1910s.jpg",
        "alt": "토스터 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Black_%26_Decker_toaster_oven.jpg/1280px-Black_%26_Decker_toaster_oven.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Conveyor_toaster.jpg/1280px-Conveyor_toaster.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ef/D12cord.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Fresh_made_bread_05.jpg/1280px-Fresh_made_bread_05.jpg",
        "alt": "토스터와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Korb_mit_Br%C3%B6tchen.JPG",
        "alt": "토스터 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/Breaddough1.jpg",
        "alt": "토스터 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "lithium-ion-battery": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Li_ion_laptop_battery.jpg",
      "alt": "리튬이온 배터리 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Li_ion_laptop_battery.jpg",
        "alt": "리튬이온 배터리 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/1-7-12_JAL787_APU_Battery.JPG/1280px-1-7-12_JAL787_APU_Battery.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/2022-Vermeer-F2.jpg/1280px-2022-Vermeer-F2.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Expanded_lithium-ion_polymer_battery_from_an_Apple_iPhone_3GS.jpg/1280px-Expanded_lithium-ion_polymer_battery_from_an_Apple_iPhone_3GS.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5c/GITT-2025-03-01a.png",
        "alt": "리튬이온 배터리와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Batteries.jpg",
        "alt": "리튬이온 배터리 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/2011-04-04_18-35-26_267.jpg/1280px-2011-04-04_18-35-26_267.jpg",
        "alt": "리튬이온 배터리 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/BATTERY_EXPLOSION_IN_TEST_CELL_-_NARA_-_17443202.jpg/1280px-BATTERY_EXPLOSION_IN_TEST_CELL_-_NARA_-_17443202.jpg",
        "alt": "리튬이온 배터리 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "solar-panel": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg",
      "alt": "태양광 패널 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg",
        "alt": "태양광 패널 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Actual_output_in_volts%2C_amps%2C_and_wattage_from_a_100_Watt_Solar_module_in_August.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Agrivoltaic_installation_Foulum.jpg/1280px-Agrivoltaic_installation_Foulum.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Children_of_the_Sun_Solar_Initiative_%2848132850231%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Cigsep.jpg",
        "alt": "태양광 패널와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Cleaning_solar_panel.jpg/1280px-Cleaning_solar_panel.jpg",
        "alt": "태양광 패널 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg/1280px-Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg",
        "alt": "태양광 패널 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/EarthRangersCentre-ImageEnhancement.jpg/1280px-EarthRangersCentre-ImageEnhancement.jpg",
        "alt": "태양광 패널 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "wind-turbine": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Albert_Betz.jpg",
      "alt": "풍력 발전기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Albert_Betz.jpg",
        "alt": "풍력 발전기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Windmills_D1-D4_%28Thornton_Bank%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Badaia_-_Parque_E%C3%B3lico_-BT-_01.jpg/1280px-Badaia_-_Parque_E%C3%B3lico_-BT-_01.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Counter_rotating_wind_turbine_animation.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/EERE_illust_large_turbine.gif",
        "alt": "풍력 발전기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "transformer": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Faradays_transformer.png/1280px-Faradays_transformer.png",
      "alt": "변압기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Faradays_transformer.png/1280px-Faradays_transformer.png",
        "alt": "변압기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Philips_N4422_without_background.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/DBZ_trafo.jpg/1280px-DBZ_trafo.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Abspannportal.jpg/1280px-Abspannportal.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Blachy_transformatorowe.jpg/1280px-Blachy_transformatorowe.jpg",
        "alt": "변압기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/Drehstromtransformater_im_Schnitt_Hochspannung.jpg",
        "alt": "변압기 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/EI-transformer_core_interleaved_with_flux_paths.png/1280px-EI-transformer_core_interleaved_with_flux_paths.png",
        "alt": "변압기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "electric-motor": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/An_electric_motor_presented_to_Kelvin_by_James_Joule_in_1842%2C_Hunterian_Museum%2C_Glasgow.jpg/1280px-An_electric_motor_presented_to_Kelvin_by_James_Joule_in_1842%2C_Hunterian_Museum%2C_Glasgow.jpg",
      "alt": "전기 모터 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/An_electric_motor_presented_to_Kelvin_by_James_Joule_in_1842%2C_Hunterian_Museum%2C_Glasgow.jpg/1280px-An_electric_motor_presented_to_Kelvin_by_James_Joule_in_1842%2C_Hunterian_Museum%2C_Glasgow.jpg",
        "alt": "전기 모터 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/53/VEM_motor_Wernigerode.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/04/Electric_motor_cycle_2.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Elliott-Motor.jpg/1280px-Elliott-Motor.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/98/Jedlik_motor.jpg",
        "alt": "전기 모터와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "generator": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Faraday_disk_generator.jpg/1280px-Faraday_disk_generator.jpg",
      "alt": "발전기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Faraday_disk_generator.jpg/1280px-Faraday_disk_generator.jpg",
        "alt": "발전기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/DSCN1028.JPG/1280px-DSCN1028.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Day_47_Occupy_Wall_Street_November_2_2011_Shankbone_15.JPG/1280px-Day_47_Occupy_Wall_Street_November_2_2011_Shankbone_15.JPG",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Ferranti_two-phase_generator_set_%28Rankin_Kennedy%2C_Electrical_Installations%2C_Vol_III%2C_1903%29.jpg/1280px-Ferranti_two-phase_generator_set_%28Rankin_Kennedy%2C_Electrical_Installations%2C_Vol_III%2C_1903%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Generator-20071117.jpg/1280px-Generator-20071117.jpg",
        "alt": "발전기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "transistor": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/1957%28Figure_9%29-Gate_oxide_transistor_by_Frosch_and_Derrick.png",
      "alt": "반도체(트랜지스터) 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/1957%28Figure_9%29-Gate_oxide_transistor_by_Frosch_and_Derrick.png",
        "alt": "반도체(트랜지스터) 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Transbauformen.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/2N2222A_NPN_Transsitor.jpg/1280px-2N2222A_NPN_Transsitor.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Darlington_transistor_MJ1000.jpg/1280px-Darlington_transistor_MJ1000.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Herbert_F._Matar%C3%A9_1950.png",
        "alt": "반도체(트랜지스터)와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/45/Semiconductor_outlines.jpg",
        "alt": "반도체(트랜지스터) 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "led": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Herb_Maruska_original_blue_LED_College_of_New_Jersey_Sarnoff_Collection.png",
      "alt": "LED 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Herb_Maruska_original_blue_LED_College_of_New_Jersey_Sarnoff_Collection.png",
        "alt": "LED 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cb/RBG-LED.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/1_watt_9_volt_SMD_LED.jpg/1280px-1_watt_9_volt_SMD_LED.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/2007-07-24_High-power_light_emitting_diodes_%28Luxeon%2C_Lumiled%29.jpg/1280px-2007-07-24_High-power_light_emitting_diodes_%28Luxeon%2C_Lumiled%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Blue_light_emitting_diodes_over_a_proto-board.jpg",
        "alt": "LED와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/Br20_1.jpg",
        "alt": "LED 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Digitally_printed_LED_wallpaper_Dolomites.jpg/1280px-Digitally_printed_LED_wallpaper_Dolomites.jpg",
        "alt": "LED 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Genesis_G90_RS4_Bariloche_Brown_%2811%29.jpg/1280px-Genesis_G90_RS4_Bariloche_Brown_%2811%29.jpg",
        "alt": "LED 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "touchscreen": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Hear_Music_touchscreen.jpg",
      "alt": "스마트폰 터치스크린 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Hear_Music_touchscreen.jpg",
        "alt": "스마트폰 터치스크린 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/CERN-Stumpe_Capacitance_Touchscreen.jpg/1280px-CERN-Stumpe_Capacitance_Touchscreen.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Capacitive_touchscreen.jpg/1280px-Capacitive_touchscreen.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Ecobee4_on_the_wall_from_an_angle_showing_home_screen.jpg/1280px-Ecobee4_on_the_wall_from_an_angle_showing_home_screen.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/IPad_with_extensive_fingerprints_and_smudges.jpg/1280px-IPad_with_extensive_fingerprints_and_smudges.jpg",
        "alt": "스마트폰 터치스크린와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Infrared_touchscreen_pcb.jpg/1280px-Infrared_touchscreen_pcb.jpg",
        "alt": "스마트폰 터치스크린 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "speaker": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Electrodynamic-loudspeaker.png",
      "alt": "스피커 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Electrodynamic-loudspeaker.png",
        "alt": "스피커 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/2007-07-24_Piezoelectric_buzzer.jpg/1280px-2007-07-24_Piezoelectric_buzzer.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/20070919_Pritzker_Pavilion_from_stage.JPG/1280px-20070919_Pritzker_Pavilion_from_stage.JPG",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/20070919_Pritzker_Pavilion_speakers.JPG/1280px-20070919_Pritzker_Pavilion_speakers.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d4/3-way_horn_speaker.png",
        "alt": "스피커와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/4-Wege_Lautsprecher.jpg",
        "alt": "스피커 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/45_record.png",
        "alt": "스피커 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/AirMotionTransformer.png",
        "alt": "스피커 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "wifi-router": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/D-Link_DI-524.jpg",
      "alt": "와이파이 공유기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/D-Link_DI-524.jpg",
        "alt": "와이파이 공유기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/D-Link_DI-524.jpg/1280px-D-Link_DI-524.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Linksys-Wireless-G-Router.jpg/1280px-Linksys-Wireless-G-Router.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Wireless_router%2C_internal_components_%28LevelOne_WBR-6002%29.jpg/1280px-Wireless_router%2C_internal_components_%28LevelOne_WBR-6002%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/2.4_GHz_spectrum_example_Screenshot.png",
        "alt": "와이파이 공유기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/3GN.jpg",
        "alt": "와이파이 공유기 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/5_GHz_Wi-Fi_spectrum_screenshot.png",
        "alt": "와이파이 공유기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/802.11_Beacon_frame.gif",
        "alt": "와이파이 공유기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "digital-camera": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Canon_PowerShot_A95_-_front_and_back.jpg",
      "alt": "디지털 카메라 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Canon_PowerShot_A95_-_front_and_back.jpg",
        "alt": "디지털 카메라 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/BASF_diskette_%281%29.jpg/1280px-BASF_diskette_%281%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Ccd-sensor.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Cf-card.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Cross_section_of_a_DSLR_camera.png/1280px-Cross_section_of_a_DSLR_camera.png",
        "alt": "디지털 카메라와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Disassembled_digital_camera.jpg",
        "alt": "디지털 카메라 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Hasselblad_503CW_V96C.jpg/1280px-Hasselblad_503CW_V96C.jpg",
        "alt": "디지털 카메라 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/A_deep_infrared_view_of_the_Orion_Nebula_from_HAWK-I_-_Eso1625a.jpg/1280px-A_deep_infrared_view_of_the_Orion_Nebula_from_HAWK-I_-_Eso1625a.jpg",
        "alt": "디지털 카메라 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "optical-fiber": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg",
      "alt": "광섬유 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg",
        "alt": "광섬유 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Angular_dependence_of_Rayleigh_Scattering.jpg/1280px-Angular_dependence_of_Rayleigh_Scattering.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cb/DShaped1.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/DanielColladon%27s_Lightfountain_or_Lightpipe%2CLaNature%28magazine%29%2C1884.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Fiber-engineerguy.ogv/500px-Fiber-engineerguy.ogv.jpg",
        "alt": "광섬유와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Fiber_optic_illuminated.jpg/1280px-Fiber_optic_illuminated.jpg",
        "alt": "광섬유 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Figure1_Wiki_FS-01.png/1280px-Figure1_Wiki_FS-01.png",
        "alt": "광섬유 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Flashflight_red.jpg",
        "alt": "광섬유 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "hard-disk": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Broken_HDD_head_%28kaputt%29.jpg/1280px-Broken_HDD_head_%28kaputt%29.jpg",
      "alt": "하드디스크 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Broken_HDD_head_%28kaputt%29.jpg/1280px-Broken_HDD_head_%28kaputt%29.jpg",
        "alt": "하드디스크 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/ST3320620AS.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/2.5-inch_SATA_drive_on_top_of_a_3.5-inch_SATA_drive%2C_close-up_of_data_and_power_connectors.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/2019_Rozebrane_dyski_twarde.jpg/1280px-2019_Rozebrane_dyski_twarde.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/5.25_inch_MFM_hard_disk_drive.JPG",
        "alt": "하드디스크와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Aufnahme_einzelner_Magnetisierungen_gespeicherter_Bits_auf_einem_Festplatten-Platter..jpg",
        "alt": "하드디스크 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Circuit_board_of_a_Samsung_hard_disk_MP0402H.jpg/1280px-Circuit_board_of_a_Samsung_hard_disk_MP0402H.jpg",
        "alt": "하드디스크 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "power-strip": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Tricklestar_Plug_Strip.jpg",
      "alt": "멀티탭 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Tricklestar_Plug_Strip.jpg",
        "alt": "멀티탭 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/2_French_extension_leads.JPG/1280px-2_French_extension_leads.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Australian_10_A_Power_Board_with_Overload_Protection.jpg/1280px-Australian_10_A_Power_Board_with_Overload_Protection.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Australian_switched_powerboard.jpg/1280px-Australian_switched_powerboard.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Italian_power_strip.jpg",
        "alt": "멀티탭와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Master-Slave-Steckdose.jpg/1280px-Master-Slave-Steckdose.jpg",
        "alt": "멀티탭 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Nuvola_apps_ksim.png",
        "alt": "멀티탭 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Socket_5.jpg/1280px-Socket_5.jpg",
        "alt": "멀티탭 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "circuit-breaker": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Jtecul.jpg",
      "alt": "차단기(두꺼비집) 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Jtecul.jpg",
        "alt": "차단기(두꺼비집) 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/400kv.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a1/ABB_RCBO.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/AEG_Circuit_breaker_type_ME_800_%281%29.JPG/1280px-AEG_Circuit_breaker_type_ME_800_%281%29.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Abspannportal.jpg/1280px-Abspannportal.jpg",
        "alt": "차단기(두꺼비집)와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Arc-chute_1.21.1.jpg/1280px-Arc-chute_1.21.1.jpg",
        "alt": "차단기(두꺼비집) 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Breaker3phase2a_proc.jpg/1280px-Breaker3phase2a_proc.jpg",
        "alt": "차단기(두꺼비집) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Circuitbreaker.jpg",
        "alt": "차단기(두꺼비집) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "fuse": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Edison-base-and-Type-S-fuses.jpg/1280px-Edison-base-and-Type-S-fuses.jpg",
      "alt": "퓨즈 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Edison-base-and-Type-S-fuses.jpg/1280px-Edison-base-and-Type-S-fuses.jpg",
        "alt": "퓨즈 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Tektronixoscilloscope442backfuse-ccbysawikipedia.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/FuseBoxforWikipedia.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Fuse_115kv_640.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/Fuse_wire.jpg",
        "alt": "퓨즈와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "fire-extinguisher": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Blythe_House%2C_Science_Museum_14_-_cut_fire_extinguishers.JPG/1280px-Blythe_House%2C_Science_Museum_14_-_cut_fire_extinguishers.JPG",
      "alt": "소화기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Blythe_House%2C_Science_Museum_14_-_cut_fire_extinguishers.JPG/1280px-Blythe_House%2C_Science_Museum_14_-_cut_fire_extinguishers.JPG",
        "alt": "소화기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Wheeled_fire_extinguisher.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/10lb._CO2_Fire_Extinguisher.jpg/1280px-10lb._CO2_Fire_Extinguisher.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Aa_big_fire_extinguisher_00.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Automatic_engine_compartment_fire_extinguisher.jpg/1280px-Automatic_engine_compartment_fire_extinguisher.jpg",
        "alt": "소화기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Buffalo_M-X_Fire_extinguishers.jpg/1280px-Buffalo_M-X_Fire_extinguishers.jpg",
        "alt": "소화기 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Carbon_tetrachloride_1930s_fire_extinguisher.jpg",
        "alt": "소화기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Childs_soda-acid.JPG",
        "alt": "소화기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "seatbelt": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Aircraft_Seatbelt.jpg/1280px-Aircraft_Seatbelt.jpg",
      "alt": "안전벨트 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Aircraft_Seatbelt.jpg/1280px-Aircraft_Seatbelt.jpg",
        "alt": "안전벨트 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/40/Female_driver_buckling_seatbelt.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/1990_Honda_Civic_DX_interior.JPG/1280px-1990_Honda_Civic_DX_interior.JPG",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/5th_and_Wall.webm/500px-5th_and_Wall.webm.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Airplane_seat_belt_2.jpg/1280px-Airplane_seat_belt_2.jpg",
        "alt": "안전벨트와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Bucket_seat_with_Schroth_six-point_harness_in_a_2010_Porsche_997_GT3_RS_3.8.jpg/1280px-Bucket_seat_with_Schroth_six-point_harness_in_a_2010_Porsche_997_GT3_RS_3.8.jpg",
        "alt": "안전벨트 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Child_car_seat.JPG/1280px-Child_car_seat.JPG",
        "alt": "안전벨트 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "airbag": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Airbag_SEAT_Ibiza.jpg",
      "alt": "에어백 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Airbag_SEAT_Ibiza.jpg",
        "alt": "에어백 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Peugeot_306_airbags_deployed.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/2008-04-14_Airbag_control_unit.jpg/1280px-2008-04-14_Airbag_control_unit.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Airbag1.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/59/Airbag2.jpg",
        "alt": "에어백와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Airbag3.jpg",
        "alt": "에어백 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Airbag_backpack%2C_IAA_2021%2C_Munich_%28IAA10362%29.webm/1280px-Airbag_backpack%2C_IAA_2021%2C_Munich_%28IAA10362%29.webm.jpg",
        "alt": "에어백 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "airplane-wing": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/04/Wright_Glider_1902.jpg",
      "alt": "비행기 날개(양력) 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/04/Wright_Glider_1902.jpg",
        "alt": "비행기 날개(양력) 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Wing.two.arp.600pix.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bmi_a319-100_g-dbca_closeup_arp.jpg/1280px-Bmi_a319-100_g-dbca_closeup_arp.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Cloud_over_A340_wing.JPG/1280px-Cloud_over_A340_wing.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/PSM_V19_D181_Various_seeds_of_trees.jpg/1280px-PSM_V19_D181_Various_seeds_of_trees.jpg",
        "alt": "비행기 날개(양력)와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/PikiWiki_Israel_11327_Wildlife_and_Plants_of_Israel-Bat-003.jpg",
        "alt": "비행기 날개(양력) 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Seagull_wing.jpg",
        "alt": "비행기 날개(양력) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Skimmer_%28Dragonfly%29_mating_in_air.jpg/1280px-Skimmer_%28Dragonfly%29_mating_in_air.jpg",
        "alt": "비행기 날개(양력) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "helicopter": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Advanced_Helicopter_Rescue_School_%28cropped%29.jpg/1280px-Advanced_Helicopter_Rescue_School_%28cropped%29.jpg",
      "alt": "헬리콥터 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Advanced_Helicopter_Rescue_School_%28cropped%29.jpg/1280px-Advanced_Helicopter_Rescue_School_%28cropped%29.jpg",
        "alt": "헬리콥터 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/70/VH-SUF_Taking_Off.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/150610-Z-II459-035_%2818071389214%29.jpg/1280px-150610-Z-II459-035_%2818071389214%29.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/48th_Rescue_Squadron_-_HH-60_Pave_Hawk_-_2010.jpg/1280px-48th_Rescue_Squadron_-_HH-60_Pave_Hawk_-_2010.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Aviacionavion.png/1280px-Aviacionavion.png",
        "alt": "헬리콥터와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Bits_%26_Pieces_-_BP374_-_Test_flight_of_Pescara%27s_helicopter_-_1922_-_EYE_FLM7760_-_OB105716.ogv/500px-Bits_%26_Pieces_-_BP374_-_Test_flight_of_Pescara%27s_helicopter_-_1922_-_EYE_FLM7760_-_OB105716.ogv.jpg",
        "alt": "헬리콥터 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "rocket": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Soyuz_TMA-9_launch.jpg",
      "alt": "로켓 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Soyuz_TMA-9_launch.jpg",
        "alt": "로켓 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2f/A_balloon_with_a_tapering_nozzle.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Ap6-68-HC-191.jpg/1280px-Ap6-68-HC-191.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Apollo_15_launch.ogv/250px-Apollo_15_launch.ogv.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Artistsconcept_separation.jpg",
        "alt": "로켓와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Atlantis_taking_off_on_STS-27.jpg/1280px-Atlantis_taking_off_on_STS-27.jpg",
        "alt": "로켓 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/50/Average_propulsive_efficiency_of_rockets.png",
        "alt": "로켓 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "satellite": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Earth_Radiation_Budget_Satellite.jpg/1280px-Earth_Radiation_Budget_Satellite.jpg",
      "alt": "인공위성 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Earth_Radiation_Budget_Satellite.jpg/1280px-Earth_Radiation_Budget_Satellite.jpg",
        "alt": "인공위성 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Two_3U_CubeSats.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/1280px-Earth-moon.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Iridium_satellite.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/Atlas-B_with_Score_payload.jpg",
        "alt": "인공위성와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Geostat.gif",
        "alt": "인공위성 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Iridium_satellite.jpg/1280px-Iridium_satellite.jpg",
        "alt": "인공위성 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/STS115_Atlantis_undock_ISS_edit2.jpg/1280px-STS115_Atlantis_undock_ISS_edit2.jpg",
        "alt": "인공위성 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "drone": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Bayraktar_TB2_of_UAF%2C_2020%2C_09.jpg",
      "alt": "드론 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Bayraktar_TB2_of_UAF%2C_2020%2C_09.jpg",
        "alt": "드론 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/12/MQ-9_Reaper_UAV_%28cropped%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/AbuseMark_AfroFlight_Naze_32_Flight_Controller_rev5_white.jpg/1280px-AbuseMark_AfroFlight_Naze_32_Flight_Controller_rev5_white.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Aviacionavion.png/1280px-Aviacionavion.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Cannon_support_of_anti-drone_complex_%22Rat%60h%22_on_the_SBA-70K2_chassis_%28front_view%29.jpg/1280px-Cannon_support_of_anti-drone_complex_%22Rat%60h%22_on_the_SBA-70K2_chassis_%28front_view%29.jpg",
        "alt": "드론와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Complex-adaptive-system.jpg/1280px-Complex-adaptive-system.jpg",
        "alt": "드론 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Degrees_of_autonomy.jpg",
        "alt": "드론 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Drone_crop_fertilizer.jpg/1280px-Drone_crop_fertilizer.jpg",
        "alt": "드론 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "gps": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/GPS_Block_IIIA.jpg",
      "alt": "GPS 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/GPS_Block_IIIA.jpg",
        "alt": "GPS 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/160921-F-0000U-001.jpg/1280px-160921-F-0000U-001.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/181206-F-DT527-136.jpg/1280px-181206-F-DT527-136.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/83/2D_Trilat_Scenario_2019-0116.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/2nd_Space_Operations_Squadron_%287033686%29.jpeg/1280px-2nd_Space_Operations_Squadron_%287033686%29.jpeg",
        "alt": "GPS와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b3/2nd_Space_Operations_Squadron_emblem.png",
        "alt": "GPS 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/AFSC_Film%2C_NAVSTAR_GPS-Circa_1977.ogv/960px-AFSC_Film%2C_NAVSTAR_GPS-Circa_1977.ogv.jpg",
        "alt": "GPS 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/GPSTest_screenshot_%282025%29.webp",
        "alt": "GPS 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "parachute": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Bangladesh_Air_Force_%28BAF%29_paratroopers_jump_from_a_U.S._Air_Force_C-130_Hercules_aircraft_over_Bangladesh_during_exercise_Cope_South_14_Nov._10%2C_2013_131110-F-SI013-240.jpg",
      "alt": "낙하산 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Bangladesh_Air_Force_%28BAF%29_paratroopers_jump_from_a_U.S._Air_Force_C-130_Hercules_aircraft_over_Bangladesh_during_exercise_Cope_South_14_Nov._10%2C_2013_131110-F-SI013-240.jpg",
        "alt": "낙하산 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/1970s_%27High_Performance%27_round_elliptical.jpg/1280px-1970s_%27High_Performance%27_round_elliptical.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/3Ring_release_animation.gif",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Apollo_15_descends_to_splashdown.jpg/1280px-Apollo_15_descends_to_splashdown.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/C._1970s_%27High_Performance%27_canopy.jpg/1280px-C._1970s_%27High_Performance%27_canopy.jpg",
        "alt": "낙하산와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "gunpowder": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Hexagonal_Gunpowder.png",
      "alt": "화약 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Hexagonal_Gunpowder.png",
        "alt": "화약 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/18th_century_English_illustration_of_Chinese_fireworks.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2013_Fireworks_on_Eiffel_Tower_10.jpg/1280px-2013_Fireworks_on_Eiffel_Tower_10.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/De_la_pirotechnia_1540_Title_Page_AQ1_%281%29.jpg/1280px-De_la_pirotechnia_1540_Title_Page_AQ1_%281%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "car-engine": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/47/Four_stroke_engine_diagram.jpg",
      "alt": "자동차 엔진 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/47/Four_stroke_engine_diagram.jpg",
        "alt": "자동차 엔진 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/18XER_engine_block.jpg/1280px-18XER_engine_block.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/1970_AMX_BBG-2part3.JPG/1280px-1970_AMX_BBG-2part3.JPG",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/4StrokeEngine_Ortho_3D_Small.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "자동차 엔진와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/83/Automobile_starter.JPG",
        "alt": "자동차 엔진 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Bosch_magneto_%28Army_Service_Corps_Training%2C_Mechanical_Transport%2C_1911%29.jpg",
        "alt": "자동차 엔진 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/74/Brayton_walking_beam_engine_1872.jpg",
        "alt": "자동차 엔진 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "disc-brake": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Brembo_Disc_brake.jpg/1280px-Brembo_Disc_brake.jpg",
      "alt": "디스크 브레이크 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Brembo_Disc_brake.jpg/1280px-Brembo_Disc_brake.jpg",
        "alt": "디스크 브레이크 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/Disk_brake_dsc03682.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/1894_Hildebrand_%26_Wolfm%C3%BCller_diagram.png/1280px-1894_Hildebrand_%26_Wolfm%C3%BCller_diagram.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/AMG_Carbon_Ceramic_brake..JPG/1280px-AMG_Carbon_Ceramic_brake..JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/BrakeDiskVR.JPG/1280px-BrakeDiskVR.JPG",
        "alt": "디스크 브레이크와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Detail_of_-_AMC_Pacer_-_right_front_disc_brake_and_suspension_system.jpg/1280px-Detail_of_-_AMC_Pacer_-_right_front_disc_brake_and_suspension_system.jpg",
        "alt": "디스크 브레이크 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "bicycle-gear": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Rohloff-nabe.jpg",
      "alt": "자전거 기어 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Rohloff-nabe.jpg",
        "alt": "자전거 기어 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/2009-07-26-berlin-by-RalfR-99.jpg/1280px-2009-07-26-berlin-by-RalfR-99.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2010_Cervelo_RS_02.jpg/1280px-2010_Cervelo_RS_02.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Half-step_plus_granny_crankset_on_a_Trek_620_Touring_Bicycle.JPG/1280px-Half-step_plus_granny_crankset_on_a_Trek_620_Touring_Bicycle.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Pinion_P1.18_mounted.jpg/1280px-Pinion_P1.18_mounted.jpg",
        "alt": "자전거 기어와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/SRAM_Dual_Drive.jpg/1280px-SRAM_Dual_Drive.jpg",
        "alt": "자전거 기어 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/Shimano_xt_rear_derailleur.jpg",
        "alt": "자전거 기어 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Singlespeed-mountainbike.jpg",
        "alt": "자전거 기어 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "hydraulic-jack": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/The_British_Army_in_North-west_Europe_1944-45_BU1571.jpg",
      "alt": "유압 잭 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/The_British_Army_in_North-west_Europe_1944-45_BU1571.jpg",
        "alt": "유압 잭 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Cembalospringer_historische_Bauart.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Cric_005.jpg/1280px-Cric_005.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Farm_jack.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Jackscrew.jpg/1280px-Jackscrew.jpg",
        "alt": "유압 잭와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Rescue_demonstration_on_hydraulic_tools.jpg/1280px-Rescue_demonstration_on_hydraulic_tools.jpg",
        "alt": "유압 잭 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "elevator": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Spalding_Building%2C_Portland%2C_Oregon_%282012%29_-_15.JPG",
      "alt": "엘리베이터 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Spalding_Building%2C_Portland%2C_Oregon_%282012%29_-_15.JPG",
        "alt": "엘리베이터 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Aircraft_elevator_USS_Kitty_Hawk.jpg/1280px-Aircraft_elevator_USS_Kitty_Hawk.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/BMF_Paternoster.jpg/1280px-BMF_Paternoster.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/DestinationDispatchElevator.jpg/1280px-DestinationDispatchElevator.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Destination_control_elevator_floor_selection.jpg/1280px-Destination_control_elevator_floor_selection.jpg",
        "alt": "엘리베이터와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Diag3.jpg",
        "alt": "엘리베이터 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Dual_elevator_door_buttons_-_cropped.jpg/1280px-Dual_elevator_door_buttons_-_cropped.jpg",
        "alt": "엘리베이터 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Ekocity.jpg",
        "alt": "엘리베이터 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "submarine": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Allveelaev_Lembit_2012.jpg/1280px-Allveelaev_Lembit_2012.jpg",
      "alt": "잠수함 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Allveelaev_Lembit_2012.jpg/1280px-Allveelaev_Lembit_2012.jpg",
        "alt": "잠수함 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bb/US_Navy_040730-N-1234E-002_PCU_Virginia_%28SSN_774%29_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/2004-Bremerhaven_U-Boot-Museum-Sicherlich_retouched.jpg/1280px-2004-Bremerhaven_U-Boot-Museum-Sicherlich_retouched.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Akula%26Ryurik1913.jpg/1280px-Akula%26Ryurik1913.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/AtlantisSubInterior3497.JPG/1280px-AtlantisSubInterior3497.JPG",
        "alt": "잠수함와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/AtlantisVIISubmarineClip3494.jpg/1280px-AtlantisVIISubmarineClip3494.jpg",
        "alt": "잠수함 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Battery_well_of_USS_Nautilus.jpg/1280px-Battery_well_of_USS_Nautilus.jpg",
        "alt": "잠수함 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "ship-propeller": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/Archimedes_screw.JPG",
      "alt": "선박 프로펠러 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/Archimedes_screw.JPG",
        "alt": "선박 프로펠러 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/28/Ship-propeller_2000.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/en/a/a8/F._P._Smith%27s_original_1836_screw_propeller_patent.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/Cavitating-prop.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/EricssonCounterRotatingScrews.png",
        "alt": "선박 프로펠러와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "laser": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Aleksandr_Prokhorov.jpg",
      "alt": "레이저 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Aleksandr_Prokhorov.jpg",
        "alt": "레이저 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/88/Guiding_the_Milky_Way_%28potw2222a%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/en/d/dd/Gould_notebook_001.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Coherent_899_dye_laser.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Diode_laser.jpg/1280px-Diode_laser.jpg",
        "alt": "레이저와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/FELIX.jpg/1280px-FELIX.jpg",
        "alt": "레이저 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "lens": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Double-lens_burning_apparatus%2C_Ehrenfried_Walther_von_Tschirnhaus%2C_Kieslingswalde_%28today_Slawonice%2C_Poland%29%2C_c._1690_-_Mathematisch-Physikalischer_Salon%2C_Dresden_-_DSC08133.JPG",
      "alt": "렌즈 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Double-lens_burning_apparatus%2C_Ehrenfried_Walther_von_Tschirnhaus%2C_Kieslingswalde_%28today_Slawonice%2C_Poland%29%2C_c._1690_-_Mathematisch-Physikalischer_Salon%2C_Dresden_-_DSC08133.JPG",
        "alt": "렌즈 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/A_Diagram_for_a_Spherical_Lens_Equation_with_Paraxial_Rays%2C_2024-08-27.png/1280px-A_Diagram_for_a_Spherical_Lens_Equation_with_Paraxial_Rays%2C_2024-08-27.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/32/Concave_lens.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Convex_lens_%28magnifying_glass%29_and_upside-down_image.jpg/1280px-Convex_lens_%28magnifying_glass%29_and_upside-down_image.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Double-lens_burning_apparatus%2C_Ehrenfried_Walther_von_Tschirnhaus%2C_Kieslingswalde_%28today_Slawonice%2C_Poland%29%2C_c._1690_-_Mathematisch-Physikalischer_Salon%2C_Dresden_-_DSC08133.JPG/1280px-thumbnail.jpg",
        "alt": "렌즈와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Flat_flexible_plastic_sheet_lens.JPG/1280px-Flat_flexible_plastic_sheet_lens.JPG",
        "alt": "렌즈 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Four_spherical_refractions.png/1280px-Four_spherical_refractions.png",
        "alt": "렌즈 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/LSST_Telescope_-_L1_Lens_of_the_camera.jpg/1280px-LSST_Telescope_-_L1_Lens_of_the_camera.jpg",
        "alt": "렌즈 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "prism": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/en/3/38/Spidergraph_Dispersion.GIF",
      "alt": "프리즘 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/en/3/38/Spidergraph_Dispersion.GIF",
        "alt": "프리즘 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Dispersive_prism.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Dispersive_prism.png/1280px-Dispersive_prism.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Light_dispersion_conceptual_waves.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Light_dispersion_of_a_compact_fluorescent_lamp_seen_through_an_Amici_direct-vision_prism_PNr%C2%B00114.jpg/1280px-Light_dispersion_of_a_compact_fluorescent_lamp_seen_through_an_Amici_direct-vision_prism_PNr%C2%B00114.jpg",
        "alt": "프리즘와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/Optical_dispersion_dynamics.gif",
        "alt": "프리즘 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "compass": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8e/2016_Busola.JPG",
      "alt": "나침반 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8e/2016_Busola.JPG",
        "alt": "나침반 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/2016_Busola.JPG/1280px-2016_Busola.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Boussole_fantassin_russe.jpg/1280px-Boussole_fantassin_russe.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Brunton.JPG/1280px-Brunton.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Cammenga-lensatic-compass-model-27.jpg/1280px-Cammenga-lensatic-compass-model-27.jpg",
        "alt": "나침반와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/CompassUseMapMarked.jpg/1280px-CompassUseMapMarked.jpg",
        "alt": "나침반 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/CompassUseTargetMarked.jpg/1280px-CompassUseTargetMarked.jpg",
        "alt": "나침반 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/CompassWick.jpg/1280px-CompassWick.jpg",
        "alt": "나침반 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "thermometer": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Mercury_Thermometer.jpg",
      "alt": "온도계 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Mercury_Thermometer.jpg",
        "alt": "온도계 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/1024_Pyrometer-8445.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/1913_Car-Nation_Tourer_RadiatorBoyce_MotoMeter.jpg/1280px-1913_Car-Nation_Tourer_RadiatorBoyce_MotoMeter.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/Alcohol-In-Glass_Taylor_Thermometer.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Backofenthermometer.jpg",
        "alt": "온도계와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Clinical_thermometer_38.7.JPG/1280px-Clinical_thermometer_38.7.JPG",
        "alt": "온도계 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Fludd_figure_of_philo_experiment.png/1280px-Fludd_figure_of_philo_experiment.png",
        "alt": "온도계 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Hasler_scale.png/1280px-Hasler_scale.png",
        "alt": "온도계 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "spring-scale": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Force_Gauge.jpg",
      "alt": "용수철저울 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Force_Gauge.jpg",
        "alt": "용수철저울 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Bogenfedern_und_Bogenfedersysteme.jpg/1280px-Bogenfedern_und_Bogenfedersysteme.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Englishlongbow.jpg/1280px-Englishlongbow.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/63/Leafs1.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "printer": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Brother_QR_printer_QL-500.JPG/1280px-Brother_QR_printer_QL-500.JPG",
      "alt": "프린터 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Brother_QR_printer_QL-500.JPG/1280px-Brother_QR_printer_QL-500.JPG",
        "alt": "프린터 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/HP_Laserjet_5_DN_1.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/3D_printer_at_35c3_01.jpg/1280px-3D_printer_at_35c3_01.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Calcomp_565_drum_plotter.jpg/1280px-Calcomp_565_drum_plotter.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/Dot_matrix_example_text.png",
        "alt": "프린터와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Drum-printer.jpg/1280px-Drum-printer.jpg",
        "alt": "프린터 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "qr-code": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Adrian_Warburton_grave.jpg/1280px-Adrian_Warburton_grave.jpg",
      "alt": "QR코드 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Adrian_Warburton_grave.jpg/1280px-Adrian_Warburton_grave.jpg",
        "alt": "QR코드 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/2_150_150DPI_ty_oerny_08_2011.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/313-qr.jpg/1280px-313-qr.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/460-0061-COVID-19_7-2021-hinnerk-ruemenapf.jpg/1280px-460-0061-COVID-19_7-2021-hinnerk-ruemenapf.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/460-0095-COVID-19_7-2021-hinnerk-ruemenapf.jpg/1280px-460-0095-COVID-19_7-2021-hinnerk-ruemenapf.jpg",
        "alt": "QR코드와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/35mm_film_audio_macro.jpg/1280px-35mm_film_audio_macro.jpg",
        "alt": "QR코드 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "nfc": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/NFC_Protocol_Stack.png/1280px-NFC_Protocol_Stack.png",
      "alt": "NFC 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/NFC_Protocol_Stack.png/1280px-NFC_Protocol_Stack.png",
        "alt": "NFC 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/PXE1.jpg/1280px-PXE1.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Nfc-logo.svg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/NFC_N-Mark_Logo.svg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/RFID_Chip_001.jpg",
        "alt": "NFC와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9c/MIFARE_card.jpg",
        "alt": "NFC 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "clock-quartz": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Armbanduhr_Rueckseite.jpg/1280px-Armbanduhr_Rueckseite.jpg",
      "alt": "수정시계 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Armbanduhr_Rueckseite.jpg/1280px-Armbanduhr_Rueckseite.jpg",
        "alt": "수정시계 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/61/Circuitboard_from_chronograph-watch.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Clock_%284140348113%29.jpg/1280px-Clock_%284140348113%29.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Clock_lock.jpg/1280px-Clock_lock.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Frequency_divider_animation.gif/1280px-Frequency_divider_animation.gif",
        "alt": "수정시계와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "radio-antenna": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Car_radio_antenna_extended_portrait.jpeg/1280px-Car_radio_antenna_extended_portrait.jpeg",
      "alt": "안테나 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Car_radio_antenna_extended_portrait.jpeg/1280px-Car_radio_antenna_extended_portrait.jpeg",
        "alt": "안테나 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b6/A_television_antenna_in_Kakinada.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/6_sector_site_in_CDMA.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/A_television_antenna_in_Kakinada.JPG/1280px-A_television_antenna_in_Kakinada.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Antenna.jpg/1280px-Antenna.jpg",
        "alt": "안테나와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b3/CB_antenna.jpg",
        "alt": "안테나 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Dipole_antenna_standing_waves_animation_6_-_5fps.gif",
        "alt": "안테나 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Dipole_receiving_antenna_animation_6_300ms.gif",
        "alt": "안테나 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "magnet": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Magnetite_sample_with_neodymium_magnet.jpg",
      "alt": "자석 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Magnetite_sample_with_neodymium_magnet.jpg",
        "alt": "자석 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Ceramic_magnets.jpg/1280px-Ceramic_magnets.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Hard_disk.jpg/1280px-Hard_disk.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/70/M_tic.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Magnet0873.png",
        "alt": "자석와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Magnet_bar.ogv/1280px-Magnet_bar.ogv.jpg",
        "alt": "자석 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Magnetic_separator_hg.jpg/1280px-Magnetic_separator_hg.jpg",
        "alt": "자석 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Magnetite_sample_with_neodymium_magnet.jpg/1280px-Magnetite_sample_with_neodymium_magnet.jpg",
        "alt": "자석 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "pressure-cooker": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Pressure_cooker.jpg",
      "alt": "압력솥 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Pressure_cooker.jpg",
        "alt": "압력솥 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/92/Boilingkettle.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/11._%D0%A2%D0%B5%D0%BC%D0%BF%D0%B5%D1%80%D0%B0%D1%82%D1%83%D1%80%D0%B0%D1%82%D0%B0_%D0%B8_%D0%B2%D1%80%D0%B8%D0%B5%D1%9A%D0%B5%D1%82%D0%BE_%D0%BD%D0%B0_%D1%82%D0%B5%D1%87%D0%BD%D0%BE%D1%81%D1%82.ogv/1280px-11._%D0%A2%D0%B5%D0%BC%D0%BF%D0%B5%D1%80%D0%B0%D1%82%D1%83%D1%80%D0%B0%D1%82%D0%B0_%D0%B8_%D0%B2%D1%80%D0%B8%D0%B5%D1%9A%D0%B5%D1%82%D0%BE_%D0%BD%D0%B0_%D1%82%D0%B5%D1%87%D0%BD%D0%BE%D1%81%D1%82.ogv.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/88/Boiling_point_vs_molar_mass_graph.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Boilingkettle.jpg/1280px-Boilingkettle.jpg",
        "alt": "압력솥와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Butane-3D-balls.png",
        "alt": "압력솥 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Isobutane-3D-balls.png",
        "alt": "압력솥 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Isopentane-3D-balls.png",
        "alt": "압력솥 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "humidifier": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/Augsburg_Schaezlerpalais_Mattes_2013-05-05_%2823%29.JPG",
      "alt": "가습기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/Augsburg_Schaezlerpalais_Mattes_2013-05-05_%2823%29.JPG",
        "alt": "가습기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/97/Ceiling_vent.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/%D8%AF%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%A8%D8%AE%D9%88%D8%B1_%D8%B3%D8%B1%D8%AF.jpg/1280px-%D8%AF%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%A8%D8%AE%D9%88%D8%B1_%D8%B3%D8%B1%D8%AF.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/83/Cloud_forest_mount_kinabalu.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Acoustic_guitar_room_at_Guitar_Center_humidified_to_50%25_relative_humidity_in_winter.jpg/1280px-Acoustic_guitar_room_at_Guitar_Center_humidified_to_50%25_relative_humidity_in_winter.jpg",
        "alt": "가습기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "microwave-tower": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/At_La_Palma_2021_1880.jpg/1280px-At_La_Palma_2021_1880.jpg",
      "alt": "이동통신 기지국 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/At_La_Palma_2021_1880.jpg/1280px-At_La_Palma_2021_1880.jpg",
        "alt": "이동통신 기지국 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Cell_tower_aerial.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/A_Cell_Tower_in_Peristeri%2C_Greece.jpg/1280px-A_Cell_Tower_in_Peristeri%2C_Greece.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Anlage318_Mast88_22052020_1.png/1280px-Anlage318_Mast88_22052020_1.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/BTS_NodeB_antenna_Sopot_%28cropped%29.jpg/1280px-BTS_NodeB_antenna_Sopot_%28cropped%29.jpg",
        "alt": "이동통신 기지국와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Cell_on_wheels.jpg/1280px-Cell_on_wheels.jpg",
        "alt": "이동통신 기지국 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Cell_site_antenna_on_a_building_with_a_bird_on_top_in_October_2026_in_the_Netherlands.jpg/1280px-Cell_site_antenna_on_a_building_with_a_bird_on_top_in_October_2026_in_the_Netherlands.jpg",
        "alt": "이동통신 기지국 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "photosynthesis": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/19/Jan_Baptist_van_Helmont_portrait.jpg",
      "alt": "광합성 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/19/Jan_Baptist_van_Helmont_portrait.jpg",
        "alt": "광합성 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Leaf_1_web.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/20110123_185042_Diatom.jpg/1280px-20110123_185042_Diatom.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/AMP_Capo_Gallo_030_Peyssonnelia_squamaria.JPG/1280px-AMP_Capo_Gallo_030_Peyssonnelia_squamaria.JPG",
        "alt": "광합성와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Abg4102.F1.large.jpg/1280px-Abg4102.F1.large.jpg",
        "alt": "광합성 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "cellular-respiration": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Carbon_Catabolism.png/1280px-Carbon_Catabolism.png",
      "alt": "세포 호흡 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Carbon_Catabolism.png/1280px-Carbon_Catabolism.png",
        "alt": "세포 호흡 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Cellular_respiration.gif",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Animal_mitochondrion_diagram_en.svg/1280px-Animal_mitochondrion_diagram_en.svg.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Citric_acid_cycle_with_aconitate_2.svg/1280px-Citric_acid_cycle_with_aconitate_2.svg.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/ATP_structure.svg/1280px-ATP_structure.svg.png",
        "alt": "세포 호흡와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "cell-membrane": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Annular_Gap_Junction_Vesicle.jpg",
      "alt": "세포막 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Annular_Gap_Junction_Vesicle.jpg",
        "alt": "세포막 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Blausen_0213_CellularDiffusion.png/1280px-Blausen_0213_CellularDiffusion.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/18/1r3j.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Bacillus_subtilis.jpg/1280px-Bacillus_subtilis.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/90/Exocytosis-machinery.jpg",
        "alt": "세포막와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Lipid_bilayer_section.gif",
        "alt": "세포막 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "dna": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Benzopyrene_DNA_adduct_1JDG.png",
      "alt": "DNA 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Benzopyrene_DNA_adduct_1JDG.png",
        "alt": "DNA 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/DNA-ligand-by-Abalone.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/DNA_orbit_animated_static_thumb.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "enzyme": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Glucosidase_enzyme.png",
      "alt": "효소 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Glucosidase_enzyme.png",
        "alt": "효소 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/19/Autosomal_recessive_inheritance_for_affected_enzyme.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Eduardbuchner.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Glucosidase_enzyme.png/1280px-Glucosidase_enzyme.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Catalysts.JPG",
        "alt": "효소와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/CataylstExampleSulfuricAcidPlant.jpg",
        "alt": "효소 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Ceolite_nax.JPG",
        "alt": "효소 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Issoria_lathonia.jpg",
        "alt": "효소 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "blood-circulation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/2101_Blood_Flow_Through_the_Heart.jpg/1280px-2101_Blood_Flow_Through_the_Heart.jpg",
      "alt": "혈액순환 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/2101_Blood_Flow_Through_the_Heart.jpg/1280px-2101_Blood_Flow_Through_the_Heart.jpg",
        "alt": "혈액순환 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/2105_Capillary_Bed.jpg/1280px-2105_Capillary_Bed.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/2119_Pulmonary_Circuit.jpg/1280px-2119_Pulmonary_Circuit.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Arteria-lusoria_MRA_MIP.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Capillary_system_CERT.jpg",
        "alt": "혈액순환와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Charta_ex_qva_figvram_parare_convenit%2C_illi_qvae_nervorvm_seriem_exprimit_appendendam%2C_1543..JPG",
        "alt": "혈액순환 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/Erytrocyte_deoxy_to_oxy_v0.7.gif",
        "alt": "혈액순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Heart_anterior_exterior_view.png",
        "alt": "혈액순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "neuron": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Golgi_Hippocampus.jpg",
      "alt": "뉴런(신경세포) 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Golgi_Hippocampus.jpg",
        "alt": "뉴런(신경세포) 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/10/Blausen_0657_MultipolarNeuron.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Anatomy_of_a_Neuron_with_Synapse.png/1280px-Anatomy_of_a_Neuron_with_Synapse.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Blausen_0657_MultipolarNeuron.png/1280px-Blausen_0657_MultipolarNeuron.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/Chemical_synapse_schema_cropped.jpg",
        "alt": "뉴런(신경세포)와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/GFPneuron.png",
        "alt": "뉴런(신경세포) 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Guillain-barr%C3%A9_syndrome_-_Nerve_Damage.gif",
        "alt": "뉴런(신경세포) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/50/Synapse_figure.png",
        "alt": "뉴런(신경세포) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "digestion": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/17th_century_Persian_digestive_system.jpg",
      "alt": "소화 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/17th_century_Persian_digestive_system.jpg",
        "alt": "소화 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/3D_Medical_Animation_Oral_Cavity.jpg/1280px-3D_Medical_Animation_Oral_Cavity.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Anatomy_of_liver_and_gall_bladder.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Blausen_0780_SalivaryGlands.png/1280px-Blausen_0780_SalivaryGlands.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Blausen_0817_SmallIntestine_Anatomy.png/1280px-Blausen_0817_SmallIntestine_Anatomy.png",
        "alt": "소화와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/Digestive_hormones.jpg",
        "alt": "소화 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/GI_normal.jpg/1280px-GI_normal.jpg",
        "alt": "소화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Gastro-intestinal_tract.png",
        "alt": "소화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "food-chain": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Chesapeake_Waterbird_Food_Web.jpg",
      "alt": "먹이그물 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Chesapeake_Waterbird_Food_Web.jpg",
        "alt": "먹이그물 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Sea_otter_cropped.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Food_chain.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/40/Aquatic_food_web.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "먹이그물와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/EcologicalPyramids.jpg/1280px-EcologicalPyramids.jpg",
        "alt": "먹이그물 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9b/EltonFW.jpg",
        "alt": "먹이그물 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "osmosis": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Osmotic_Pressure_and_a_Semipermeable_Membrane.png",
      "alt": "삼투 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Osmotic_Pressure_and_a_Semipermeable_Membrane.png",
        "alt": "삼투 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/0307_Osmosis.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Nouvelles_recherches_sur_l_endosmose_et_125.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Raisin_swells_due_to_osmosis.jpg/1280px-Raisin_swells_due_to_osmosis.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/98/Dialysis_new.jpg",
        "alt": "삼투와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "atom-structure": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Bohr_atom_animation_2.gif",
      "alt": "원자 구조 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Bohr_atom_animation_2.gif",
        "alt": "원자 구조 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Atomic_resolution_Au100.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Atomic-orbital-clouds_spdf_m0.png/1280px-Atomic-orbital-clouds_spdf_m0.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Daltons_symbols.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Atomic-orbital-clouds_spd_m0.png",
        "alt": "원자 구조와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Asymmetricwave2.png/1280px-Asymmetricwave2.png",
        "alt": "원자 구조 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "chemical-bond": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Dihydrogen-phase-3D-balls.png",
      "alt": "화학 결합 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Dihydrogen-phase-3D-balls.png",
        "alt": "화학 결합 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Dihydrogen-phase-3D-balls.png/1280px-Dihydrogen-phase-3D-balls.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/NH3-BF3-adduct-bond-lengthening-2D.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/81/Nitrate-ion-resonance-2D.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "acid-base": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Johannes_Br%C3%B8nsted.jpg",
      "alt": "산과 염기 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Johannes_Br%C3%B8nsted.jpg",
        "alt": "산과 염기 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/08._%D0%94%D0%B8%D1%80%D0%B5%D0%BA%D1%82%D0%BD%D0%B0_%D1%81%D0%B8%D0%BD%D1%82%D0%B5%D0%B7%D0%B0_%D0%BD%D0%B0_%D0%B0%D0%BC%D0%BE%D0%BD%D0%B8%D1%83%D0%BC_%D1%85%D0%BB%D0%BE%D1%80%D0%B8%D0%B4.webm/1280px-08._%D0%94%D0%B8%D1%80%D0%B5%D0%BA%D1%82%D0%BD%D0%B0_%D1%81%D0%B8%D0%BD%D1%82%D0%B5%D0%B7%D0%B0_%D0%BD%D0%B0_%D0%B0%D0%BC%D0%BE%D0%BD%D0%B8%D1%83%D0%BC_%D1%85%D0%BB%D0%BE%D1%80%D0%B8%D0%B4.webm.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Acetic-acid-dissociation-3D-balls.png/1280px-Acetic-acid-dissociation-3D-balls.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Arrhenius2.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Bronsted_lowry_3d_diagram.png/1280px-Bronsted_lowry_3d_diagram.png",
        "alt": "산과 염기와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Calcium_dihydrogen_phosphate.png",
        "alt": "산과 염기 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/PH_scale_3.jpg",
        "alt": "산과 염기 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "oxidation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Collapsed_Kinzua_Bridge.jpg/1280px-Collapsed_Kinzua_Bridge.jpg",
      "alt": "산화와 환원 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Collapsed_Kinzua_Bridge.jpg/1280px-Collapsed_Kinzua_Bridge.jpg",
        "alt": "산화와 환원 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/16._%D0%A0%D0%B5%D0%B0%D0%BA%D1%86%D0%B8%D1%98%D0%B0_%D0%BC%D0%B5%D1%93%D1%83_%D1%81%D0%B8%D0%BB%D0%BD%D0%BE_%D0%BE%D0%BA%D1%81%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D0%B8_%D1%80%D0%B5%D0%B4%D1%83%D0%BA%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D1%81%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B2%D0%BE.webm/1280px-16._%D0%A0%D0%B5%D0%B0%D0%BA%D1%86%D0%B8%D1%98%D0%B0_%D0%BC%D0%B5%D1%93%D1%83_%D1%81%D0%B8%D0%BB%D0%BD%D0%BE_%D0%BE%D0%BA%D1%81%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D0%B8_%D1%80%D0%B5%D0%B4%D1%83%D0%BA%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D1%81%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B2%D0%BE.webm.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Extremely_overripe_banana.jpg/1280px-Extremely_overripe_banana.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a8/NaF.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/PyOx.JPG/1280px-PyOx.JPG",
        "alt": "산화와 환원와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Rust_on_iron.jpg",
        "alt": "산화와 환원 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Flaking_paint_on_rusting_metal.jpg/1280px-Flaking_paint_on_rusting_metal.jpg",
        "alt": "산화와 환원 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "water-molecule": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/And_The_Kitchen_Sink_Too_%28137906641%29.jpeg/1280px-And_The_Kitchen_Sink_Too_%28137906641%29.jpeg",
      "alt": "물 분자 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/And_The_Kitchen_Sink_Too_%28137906641%29.jpeg/1280px-And_The_Kitchen_Sink_Too_%28137906641%29.jpeg",
        "alt": "물 분자 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/200407-sandouping-sanxiadaba-4.med.jpg/1280px-200407-sandouping-sanxiadaba-4.med.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Band_5_ALMA_receiver.jpg/1280px-Band_5_ALMA_receiver.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Bay_of_Fundy_High_Tide.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Bay_of_Fundy_Low_Tide.jpg",
        "alt": "물 분자와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/DNA_animation.gif",
        "alt": "물 분자 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Hex_ice.GIF",
        "alt": "물 분자 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "dissolve": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/SaltInWaterSolutionLiquid.jpg",
      "alt": "용해 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/SaltInWaterSolutionLiquid.jpg",
        "alt": "용해 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Effect_of_solvent_on_solubility.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Nile_red_01.jpg/1280px-Nile_red_01.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Salt_crystal.jpg/1280px-Salt_crystal.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Sodium_chloride_crystal.svg/1280px-Sodium_chloride_crystal.svg.png",
        "alt": "용해와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Water_droplet_blue_bg05.jpg/1280px-Water_droplet_blue_bg05.jpg",
        "alt": "용해 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "combustion": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Microgravity_Burning.jpg/1280px-Microgravity_Burning.jpg",
      "alt": "연소 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Microgravity_Burning.jpg/1280px-Microgravity_Burning.jpg",
        "alt": "연소 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg/1280px-Fire%2C_Fireplace%2C_Rostov-on-Don%2C_Russia.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Regenerative_thermal_oxidizer.jpg/1280px-Regenerative_thermal_oxidizer.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/DancingFlames.jpg",
        "alt": "연소와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Bunsen_burner_flame_types.jpg/1280px-Bunsen_burner_flame_types.jpg",
        "alt": "연소 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Candlespace.jpg",
        "alt": "연소 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/DancingFlames.jpg/1280px-DancingFlames.jpg",
        "alt": "연소 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "catalyst": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Low_Temperature_Oxidation_Catalyst.jpeg/1280px-Low_Temperature_Oxidation_Catalyst.jpeg",
      "alt": "촉매 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Low_Temperature_Oxidation_Catalyst.jpeg/1280px-Low_Temperature_Oxidation_Catalyst.jpeg",
        "alt": "촉매 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Catalysts.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/CataylstExampleSulfuricAcidPlant.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Ceolite_nax.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Issoria_lathonia.jpg",
        "alt": "촉매와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Levofloxacin3.png",
        "alt": "촉매 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/DodgeCatCon.jpg",
        "alt": "촉매 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "electrolysis": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Ritter_Wasserelektrolyse.jpg",
      "alt": "전기분해 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Ritter_Wasserelektrolyse.jpg",
        "alt": "전기분해 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Hall-heroult-kk-2008-12-31.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Aa-battery-electrolysis.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Electrolysis_of_Water.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Elektrolyse1.jpg",
        "alt": "전기분해와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2f/H2_production_cost_%28%24-gge_untaxed%29_at_varying_natural_gas_prices.jpg",
        "alt": "전기분해 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Hydrogen_production_via_Electrolysis.png/1280px-Hydrogen_production_via_Electrolysis.png",
        "alt": "전기분해 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/PourbaixWater.png",
        "alt": "전기분해 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "polymer": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Single_Polymer_Chains_AFM.jpg",
      "alt": "고분자(플라스틱) 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Single_Polymer_Chains_AFM.jpg",
        "alt": "고분자(플라스틱) 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Atactic-2D-skeletal.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/10/Chlorine_attack1.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/DNA_animation.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Plastic_household_items.jpg",
        "alt": "고분자(플라스틱)와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/A_Ziploc_bag_made_from_LDPE.jpg/1280px-A_Ziploc_bag_made_from_LDPE.jpg",
        "alt": "고분자(플라스틱) 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Bales_of_PET_bottles_stacked.jpg/1280px-Bales_of_PET_bottles_stacked.jpg",
        "alt": "고분자(플라스틱) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "earthquake": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/48/Piqiang_Fault%2C_China_detail.jpg",
      "alt": "지진 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/48/Piqiang_Fault%2C_China_detail.jpg",
        "alt": "지진 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Quake_epicenters_1963-98.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2004-tsunami.jpg/1280px-2004-tsunami.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/1755_Lisbon_earthquake.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Comerio%2C_Luca_%281878-1940%29_-_Vittime_del_terremoto_di_Messina_%28dicembre_1908%29.jpg",
        "alt": "지진와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Kinemetrics_seismograph.jpg",
        "alt": "지진 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/CREIGHTON-fault-sudbury-basin-science-north.jpg/1280px-CREIGHTON-fault-sudbury-basin-science-north.jpg",
        "alt": "지진 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Falla_normal_Morro_Solar_Peru.jpg",
        "alt": "지진 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "plate-tectonics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/%28Manuscript_painting_of_Heezen-Tharp_World_ocean_floor_map_by_Berann%29.jpg/1280px-%28Manuscript_painting_of_Heezen-Tharp_World_ocean_floor_map_by_Berann%29.jpg",
      "alt": "판구조운동 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/%28Manuscript_painting_of_Heezen-Tharp_World_ocean_floor_map_by_Berann%29.jpg/1280px-%28Manuscript_painting_of_Heezen-Tharp_World_ocean_floor_map_by_Berann%29.jpg",
        "alt": "판구조운동 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Global_plate_motion_2008-04-17.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Earth_seafloor_crust_age_1996_-_2.png/1280px-Earth_seafloor_crust_age_1996_-_2.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/40/MgCaRatioChanges.jpg",
        "alt": "판구조운동와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Mid-ocean_ridge_cut_away_view.png/1280px-Mid-ocean_ridge_cut_away_view.png",
        "alt": "판구조운동 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Mid-ocean_ridge_topography.gif",
        "alt": "판구조운동 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "volcano": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm/1280px-007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm.jpg",
      "alt": "화산 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm/1280px-007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm.jpg",
        "alt": "화산 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/48/Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Aerial_image_of_Stromboli_%28view_from_the_northeast%29.jpg/1280px-Aerial_image_of_Stromboli_%28view_from_the_northeast%29.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg/1280px-Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Capulin_1980_tde00005.jpg/1280px-Capulin_1980_tde00005.jpg",
        "alt": "화산와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "tsunami": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Bamfield_Tsunami_Hazard_Zone_sign.jpg/1280px-Bamfield_Tsunami_Hazard_Zone_sign.jpg",
      "alt": "쓰나미 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Bamfield_Tsunami_Hazard_Zone_sign.jpg/1280px-Bamfield_Tsunami_Hazard_Zone_sign.jpg",
        "alt": "쓰나미 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/2004-tsunami.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2004-tsunami.jpg/1280px-2004-tsunami.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/1755_Lisbon_earthquake.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/A_tsunami_warning_sign_in_Kamakura%2C_Japan.jpg/1280px-A_tsunami_warning_sign_in_Kamakura%2C_Japan.jpg",
        "alt": "쓰나미와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Dart_tsunamicover.jpg",
        "alt": "쓰나미 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/SH-60B_helicopter_flies_over_Sendai.jpg",
        "alt": "쓰나미 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "water-cycle": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Earth_Day_Flag.png/1280px-Earth_Day_Flag.png",
      "alt": "물의 순환 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Earth_Day_Flag.png/1280px-Earth_Day_Flag.png",
        "alt": "물의 순환 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/USGS_WaterCycle_English_ONLINE_20221013.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Drinking_water.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Earth%27s_Water_Cycle.ogv/500px-Earth%27s_Water_Cycle.ogv.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/HumanIntegratedWaterCycle_%282%29.jpg/1280px-HumanIntegratedWaterCycle_%282%29.jpg",
        "alt": "물의 순환와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/HydrologicalCycle1.png/1280px-HydrologicalCycle1.png",
        "alt": "물의 순환 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/46/Natural_%26_impervious_cover_diagrams_EPA.jpg",
        "alt": "물의 순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Rock_cycle_nps_2.png",
        "alt": "물의 순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "seasons": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Diamond_Head_Hike_-_Wet_%26_Dry_Seasons.jpg/1280px-Diamond_Head_Hike_-_Wet_%26_Dry_Seasons.jpg",
      "alt": "계절의 변화 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Diamond_Head_Hike_-_Wet_%26_Dry_Seasons.jpg/1280px-Diamond_Head_Hike_-_Wet_%26_Dry_Seasons.jpg",
        "alt": "계절의 변화 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/ChangingSeasons_NH_01.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/365_days_tree.ogv/120px-365_days_tree.ogv.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/BlueMarble_monthlies_animation.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/B%C3%A4ume_Jahreszeit_2013.jpg/1280px-B%C3%A4ume_Jahreszeit_2013.jpg",
        "alt": "계절의 변화와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/ChangingSeasons_NH_01.png/1280px-ChangingSeasons_NH_01.png",
        "alt": "계절의 변화 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Cumulus_clouds_in_fair_weather.jpeg",
        "alt": "계절의 변화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Earth%27s_axial_tilt_and_seasons.webm/1280px-Earth%27s_axial_tilt_and_seasons.webm.jpg",
        "alt": "계절의 변화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "greenhouse-effect": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/18560823_Eunice_Newton_Foote_-_greenhouse_effect.png/1280px-18560823_Eunice_Newton_Foote_-_greenhouse_effect.png",
      "alt": "온실효과 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/18560823_Eunice_Newton_Foote_-_greenhouse_effect.png/1280px-18560823_Eunice_Newton_Foote_-_greenhouse_effect.png",
        "alt": "온실효과 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/191203_Furnaces_of_the_world_-_Popular_Mechanics_-_Global_warming.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Apollo13_apparatus.jpg/1280px-Apollo13_apparatus.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Auto-and_heterotrophs.png/1280px-Auto-and_heterotrophs.png",
        "alt": "온실효과와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/CO2Mini_monitor_TFA_Dostmann.jpg/1280px-CO2Mini_monitor_TFA_Dostmann.jpg",
        "alt": "온실효과 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/CO2_use_in_2015_-_IEA.png",
        "alt": "온실효과 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "moon-tide": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Bangchuidao_Island.JPG/1280px-Bangchuidao_Island.JPG",
      "alt": "조석(밀물·썰물) 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Bangchuidao_Island.JPG/1280px-Bangchuidao_Island.JPG",
        "alt": "조석(밀물·썰물) 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Atlantic_coast_at_low_tide%2C_Bar_Harbor_IMG_2262.JPG/1280px-Atlantic_coast_at_low_tide%2C_Bar_Harbor_IMG_2262.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/Diurnal_tide_types_map.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Drinking_water.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg",
        "alt": "조석(밀물·썰물)와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "rock-cycle": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Rock_Cycle_Stages.png",
      "alt": "암석의 순환 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Rock_Cycle_Stages.png",
        "alt": "암석의 순환 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Rock_cycle_diagram.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Igneous_structures.jpg/1280px-Igneous_structures.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Rock_cycle_nps.PNG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Rough_diamond.jpg",
        "alt": "암석의 순환와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a9/World_geologic_provinces.jpg",
        "alt": "암석의 순환 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/%22This_means_something._This_is_important%22_%2819967592275%29.jpg/1280px-%22This_means_something._This_is_important%22_%2819967592275%29.jpg",
        "alt": "암석의 순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/BasaltColumns_PortoSanto.JPG/1280px-BasaltColumns_PortoSanto.JPG",
        "alt": "암석의 순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "atmosphere": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "대기 구조 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "대기 구조 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Top_of_Atmosphere.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Cumulus_clouds_in_fair_weather.jpeg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/ISS-46_Soyuz_TMA-17M_reentry.jpg",
        "alt": "대기 구조와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Gigantic_jet_NOIRLab.jpg/1280px-Gigantic_jet_NOIRLab.jpg",
        "alt": "대기 구조 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Boeing_737_view_1.jpg/1280px-Boeing_737_view_1.jpg",
        "alt": "대기 구조 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "weather-front": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Unusually_well_defined_warm_front.jpg",
      "alt": "전선과 날씨 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Unusually_well_defined_warm_front.jpg",
        "alt": "전선과 날씨 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Airmassesorigin.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Cumulus_clouds_in_fair_weather.jpeg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/DangerousShelfCloud.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg/1280px-ISS-48_Towering_cumulonimbus_and_other_clouds_over_the_Earth_%282%29.jpg",
        "alt": "전선과 날씨와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Konvektionsregen.jpg",
        "alt": "전선과 날씨 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/AltocumulusUndulatusClouds.png",
        "alt": "전선과 날씨 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Altocumulus_clouds_NL.jpg/1280px-Altocumulus_clouds_NL.jpg",
        "alt": "전선과 날씨 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "earth-magnetic-field": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "지구 자기장 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "지구 자기장 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Brunhes_geomagnetism_western_US.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/29/Geographical_and_Magnetic_Poles.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Anatomy_of_Earth%27s_magnetosphere_ESA518009.jpg/1280px-Anatomy_of_Earth%27s_magnetosphere_ESA518009.jpg",
        "alt": "지구 자기장와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Aurora-SpaceShuttle-EO.jpg/1280px-Aurora-SpaceShuttle-EO.jpg",
        "alt": "지구 자기장 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "state-change": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Argon_ice_1.jpg/1280px-Argon_ice_1.jpg",
      "alt": "상태 변화 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Argon_ice_1.jpg/1280px-Argon_ice_1.jpg",
        "alt": "상태 변화 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Binary_phase_diagram_of_NiTI_%28phase_and_temperature%29.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c6/MnSi_magnetic_phase_diagram.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/16/Melting_icecubes.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/92/Boilingkettle.jpg",
        "alt": "상태 변화와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Boiling_water_-_close_up_%28short_shutter_speed%29.ogv/1280px-Boiling_water_-_close_up_%28short_shutter_speed%29.ogv.jpg",
        "alt": "상태 변화 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Boilingkettle.jpg/1280px-Boilingkettle.jpg",
        "alt": "상태 변화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Flickr_-_cyclonebill_-_Pasta_%281%29.jpg/1280px-Flickr_-_cyclonebill_-_Pasta_%281%29.jpg",
        "alt": "상태 변화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "friction": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Heat_by_friction.webm/500px-Heat_by_friction.webm.jpg",
      "alt": "마찰 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Heat_by_friction.webm/500px-Heat_by_friction.webm.jpg",
        "alt": "마찰 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Friction_between_surfaces.jpg/1280px-Friction_between_surfaces.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Bathpool_-_GWR_150266_Bristol_train_in_the_snow.JPG/1280px-Bathpool_-_GWR_150266_Bristol_train_in_the_snow.JPG",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "inertia": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Galileo.arp.300pix.jpg",
      "alt": "관성 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Galileo.arp.300pix.jpg",
        "alt": "관성 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "density": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Density_column.JPG/1280px-Density_column.JPG",
      "alt": "밀도 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Density_column.JPG/1280px-Density_column.JPG",
        "alt": "밀도 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Ingots_of_Ge%2C_Fe%2C_Al%2C_Re%2C_Os%2C_one_troy_ounce_each_%282%29.jpg/1280px-Ingots_of_Ge%2C_Fe%2C_Al%2C_Re%2C_Os%2C_one_troy_ounce_each_%282%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/Battery_condition_indicator.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Brine_concentration_measurement.jpg/1280px-Brine_concentration_measurement.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Coolant_indicator.jpg",
        "alt": "밀도와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Densimetro_o_galattometro_con_custodia_-_Musei_del_cibo_-_Parmigiano_-_314a.jpg",
        "alt": "밀도 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Hydrometer6455.png",
        "alt": "밀도 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "pressure": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/13-07-23-kienbaum-unterdruckkammer-33.jpg/1280px-13-07-23-kienbaum-unterdruckkammer-33.jpg",
      "alt": "압력 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/13-07-23-kienbaum-unterdruckkammer-33.jpg/1280px-13-07-23-kienbaum-unterdruckkammer-33.jpg",
        "alt": "압력 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Aluminium_cylinder.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Barometer_mercury_column_hg.jpg/1280px-Barometer_mercury_column_hg.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Defekter_unterflurhydrant_goettingen.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Psidial.jpg",
        "alt": "압력와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Psidial.jpg/1280px-Psidial.jpg",
        "alt": "압력 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "eye-vision": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Human_eye_with_blood_vessels.jpg",
      "alt": "눈의 시각 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Human_eye_with_blood_vessels.jpg",
        "alt": "눈의 시각 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/3D_Medical_Animation_Eye_Structure.jpg/1280px-3D_Medical_Animation_Eye_Structure.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/A_human_male_brown_eye.jpg/1280px-A_human_male_brown_eye.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Ambereye.jpg/1280px-Ambereye.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Anatomy_posture_and_body_mechanics_08.jpg",
        "alt": "눈의 시각와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Arizona_eye_model.png",
        "alt": "눈의 시각 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Blausen_0388_EyeAnatomy_01.png",
        "alt": "눈의 시각 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Blausen_0389_EyeAnatomy_02.png/1280px-Blausen_0389_EyeAnatomy_02.png",
        "alt": "눈의 시각 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "mitosis": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/Anaphase_IF.jpg",
      "alt": "체세포 분열 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/Anaphase_IF.jpg",
        "alt": "체세포 분열 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Atypical_mitosis.jpg/1280px-Atypical_mitosis.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/CONDENSING_CHROMOSOMES_2.jpg/1280px-CONDENSING_CHROMOSOMES_2.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Cell-shape-mitosis.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/MetaphaseIF.jpg",
        "alt": "체세포 분열와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/1943_Device_for_micro-cinematography-_under_the_direction_of_Kurt_Michel%2C_the_first_film_on_cell_division_is_produced_in_a_Zeiss_laboratory_with_the_aid_of_a_phase-contrast_microscope_%286892933110%29.jpg",
        "alt": "체세포 분열 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Divisome.jpg",
        "alt": "체세포 분열 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/Kinetochore.jpg",
        "alt": "체세포 분열 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "transpiration": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Afternoon_Clouds_over_the_Amazon_Rainforest.jpg/1280px-Afternoon_Clouds_over_the_Amazon_Rainforest.jpg",
      "alt": "증산 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Afternoon_Clouds_over_the_Amazon_Rainforest.jpg/1280px-Afternoon_Clouds_over_the_Amazon_Rainforest.jpg",
        "alt": "증산 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/Tomato_leaf_stomate_1-color.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/HPIM0188-ligusterblad.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/LeafUndersideWithStomata.jpg/1280px-LeafUndersideWithStomata.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/Stoma_with_Accompanying_Guard_Cells.jpg",
        "alt": "증산와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Tomato_stoma_observed_through_immersion_oil.gif",
        "alt": "증산 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "fermentation": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Impossible_Burger_-_Gott%27s_Roadside-_2018_-_Stierch.jpg/1280px-Impossible_Burger_-_Gott%27s_Roadside-_2018_-_Stierch.jpg",
      "alt": "발효 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Impossible_Burger_-_Gott%27s_Roadside-_2018_-_Stierch.jpg/1280px-Impossible_Burger_-_Gott%27s_Roadside-_2018_-_Stierch.jpg",
        "alt": "발효 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Phylogenetic_tree_of_bacteria_and_archaea%2C_highlighting_those_that_carry_out_fermentation.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Issoria_lathonia.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d9/S_cerevisiae_under_DIC_microscopy.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/2009-03-21_Beer_brewing_bubbles.jpg/1280px-2009-03-21_Beer_brewing_bubbles.jpg",
        "alt": "발효와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/C_albicans_en.jpg",
        "alt": "발효 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Compressed_fresh_yeast_-_1.jpg/1280px-Compressed_fresh_yeast_-_1.jpg",
        "alt": "발효 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "vaccine": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/Smallpox_vaccine.jpg",
      "alt": "백신 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/Smallpox_vaccine.jpg",
        "alt": "백신 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Administraci%C3%B3_de_la_vacuna_oral_contra_la_poliomielitis_a_Alginet_%28Pa%C3%ADs_Valenci%C3%A0%2C_1963%29.jpg/1280px-Administraci%C3%B3_de_la_vacuna_oral_contra_la_poliomielitis_a_Alginet_%28Pa%C3%ADs_Valenci%C3%A0%2C_1963%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Centenaire_de_la_d%C3%A9couverte_de_la_vaccine_par_Jenner_CIPB0429.jpg/1280px-Centenaire_de_la_d%C3%A9couverte_de_la_vaccine_par_Jenner_CIPB0429.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Inoculation_day_16.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Jenner_and_his_two_colleagues_seeing_off_three_anti-vaccinat_Wellcome_V0011075.jpg/1280px-Jenner_and_his_two_colleagues_seeing_off_three_anti-vaccinat_Wellcome_V0011075.jpg",
        "alt": "백신와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Preparation_of_measles_vaccines.jpg/1280px-Preparation_of_measles_vaccines.jpg",
        "alt": "백신 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Typhoid_inoculation2.jpg",
        "alt": "백신 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Typhoid_inoculation2.jpg/1280px-Typhoid_inoculation2.jpg",
        "alt": "백신 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "neutralization": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Bismuth_Subsalicylate_Bottle.png",
      "alt": "중화 반응 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Bismuth_Subsalicylate_Bottle.png",
        "alt": "중화 반응 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Titolazione.gif",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Antacid-L478.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Antacid-L478.jpg/1280px-Antacid-L478.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "rainbow": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Descartes_Rainbow.png/1280px-Descartes_Rainbow.png",
      "alt": "무지개 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Descartes_Rainbow.png/1280px-Descartes_Rainbow.png",
        "alt": "무지개 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Double-alaskan-rainbow.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/A_Double_Rainbow_Halo_on_June_1%2C_2014%2C_at_1-57_PM.jpg/1280px-A_Double_Rainbow_Halo_on_June_1%2C_2014%2C_at_1-57_PM.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Circular_rainbow.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Double-alaskan-rainbow.jpg/1280px-Double-alaskan-rainbow.jpg",
        "alt": "무지개와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/First_order_rainbows_from_water_droplets_and_a_sugar_solution_droplets.jpg/1280px-First_order_rainbows_from_water_droplets_and_a_sugar_solution_droplets.jpg",
        "alt": "무지개 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Fogbow_spectre_and_glory_filtered.jpg/1280px-Fogbow_spectre_and_glory_filtered.jpg",
        "alt": "무지개 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "aurora": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Aurora_Borealis_by_Frederic_Edwin_Church.jpg/1280px-Aurora_Borealis_by_Frederic_Edwin_Church.jpg",
      "alt": "오로라 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Aurora_Borealis_by_Frederic_Edwin_Church.jpg/1280px-Aurora_Borealis_by_Frederic_Edwin_Church.jpg",
        "alt": "오로라 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Antarctic_aurora_ESA313457.jpg/1280px-Antarctic_aurora_ESA313457.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/AuroraBorealisOkeford20240510-01.jpg/1280px-AuroraBorealisOkeford20240510-01.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "typhoon": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Cyclone_Catarina_from_the_ISS_on_March_26_2004.JPG/1280px-Cyclone_Catarina_from_the_ISS_on_March_26_2004.JPG",
      "alt": "태풍 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Cyclone_Catarina_from_the_ISS_on_March_26_2004.JPG/1280px-Cyclone_Catarina_from_the_ISS_on_March_26_2004.JPG",
        "alt": "태풍 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Sinlaku_2026-04-12_2100z.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Cumulus_clouds_in_fair_weather.jpeg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "fossil": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Fossil_Diversity.png",
      "alt": "화석 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Fossil_Diversity.png",
        "alt": "화석 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Anoplotherium_1812_Skeleton_Sketch.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/2017-07-15_22-10-35_%28C%29_DxO.jpg/1280px-2017-07-15_22-10-35_%28C%29_DxO.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Addyman_3.JPG/1280px-Addyman_3.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Anomalodonta_gigantea_Waynesville_Franklin_Co_IN.JPG/1280px-Anomalodonta_gigantea_Waynesville_Franklin_Co_IN.JPG",
        "alt": "화석와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Asaphus_kowalewskii_3.jpg",
        "alt": "화석 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "erosion": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Dobbingstone_Burn_-_geograph.org.uk_-_1291882.jpg",
      "alt": "침식과 풍화 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Dobbingstone_Burn_-_geograph.org.uk_-_1291882.jpg",
        "alt": "침식과 풍화 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Eroding_rill_in_field_in_eastern_Germany.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/CanyonsbathyLG_USGS.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/KharazaArch.jpg/1280px-KharazaArch.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/NegevWadi2009.JPG/1280px-NegevWadi2009.JPG",
        "alt": "침식과 풍화와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Pirunpes%C3%A4_Jalasj%C3%A4rvi_8.JPG/1280px-Pirunpes%C3%A4_Jalasj%C3%A4rvi_8.JPG",
        "alt": "침식과 풍화 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "heat-transfer": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Enoch_Seeman_the_younger_-_Isaac_Newton_-_NPG_558_-_National_Portrait_Gallery_%28cropped%29.jpg",
      "alt": "열의 이동 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Enoch_Seeman_the_younger_-_Isaac_Newton_-_NPG_558_-_National_Portrait_Gallery_%28cropped%29.jpg",
        "alt": "열의 이동 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Convection-snapshot.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Air_cooler.jpg/1280px-Air_cooler.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Biochar.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Erbe.gif",
        "alt": "열의 이동와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Fireplace_%2860857557%29_%28cropped%29.jpg",
        "alt": "열의 이동 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Heat-transmittance-means2.jpg",
        "alt": "열의 이동 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "reflection": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Mount_Hood_reflected_in_Mirror_Lake%2C_Oregon.jpg",
      "alt": "빛의 반사 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Mount_Hood_reflected_in_Mirror_Lake%2C_Oregon.jpg",
        "alt": "빛의 반사 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/F%C3%A9nyvisszaver%C5%91d%C3%A9s.jpg/1280px-F%C3%A9nyvisszaver%C5%91d%C3%A9s.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/MIT_4.492_Daylighting%2C_Fall_2004_-_Types_of_Reflection_-_4815499473.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Reflection_of_a_quantum_particle.webm/330px-Reflection_of_a_quantum_particle.webm.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/Mirror.jpg",
        "alt": "빛의 반사와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/-94wiki.jpg/1280px--94wiki.jpg",
        "alt": "빛의 반사 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/130_-_Grove_Of_Mirrors%2C_Hilary_Arnold_Baker_%284655892606%29.jpg/1280px-130_-_Grove_Of_Mirrors%2C_Hilary_Arnold_Baker_%284655892606%29.jpg",
        "alt": "빛의 반사 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "buoyancy": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Canard_Colvert_02.jpg/1280px-Canard_Colvert_02.jpg",
      "alt": "부력 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Canard_Colvert_02.jpg/1280px-Canard_Colvert_02.jpg",
        "alt": "부력 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/04._%D0%93%D0%B0%D0%BB%D0%B8%D0%BB%D0%B5%D0%B5%D0%B2%D0%BE_%D1%82%D0%BE%D0%BF%D1%87%D0%B5.ogv/1280px-04._%D0%93%D0%B0%D0%BB%D0%B8%D0%BB%D0%B5%D0%B5%D0%B2%D0%BE_%D1%82%D0%BE%D0%BF%D1%87%D0%B5.ogv.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Approximation_of_an_arbitrary_volume_as_a_group_of_cubes.png/1280px-Approximation_of_an_arbitrary_volume_as_a_group_of_cubes.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Density_column.JPG/1280px-Density_column.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Forces_on_an_immersed_cube.png/1280px-Forces_on_an_immersed_cube.png",
        "alt": "부력와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Pressure_distribution_on_an_immersed_cube.png/1280px-Pressure_distribution_on_an_immersed_cube.png",
        "alt": "부력 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "sound-wave": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Thoth08BigasDrumEvansChalmette.jpg",
      "alt": "소리(음파) 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Thoth08BigasDrumEvansChalmette.jpg",
        "alt": "소리(음파) 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/FA-18_Hornet_breaking_sound_barrier_%287_July_1999%29.jpg/1280px-FA-18_Hornet_breaking_sound_barrier_%287_July_1999%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://en.wikipedia.org/w/resources/assets/file-type-icons/fileicon-ogg.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/23._%D0%97%D0%B2%D1%83%D1%87%D0%BD%D0%B8_%D0%B2%D0%B8%D1%99%D1%83%D1%88%D0%BA%D0%B8.ogv/1280px-23._%D0%97%D0%B2%D1%83%D1%87%D0%BD%D0%B8_%D0%B2%D0%B8%D1%99%D1%83%D1%88%D0%BA%D0%B8.ogv.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/Duration_perception.png",
        "alt": "소리(음파)와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/Loudness_perception_v5.gif",
        "alt": "소리(음파) 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/MIT_4.401_Introduction_to_Building_Technology%2C_Spring_2006_-_Sound_source%2C_Wavelength%2C_and_Amplitude_-_3043793636.jpg",
        "alt": "소리(음파) 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "ecosystem": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Blue_Linckia_Starfish.JPG",
      "alt": "생태계 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Blue_Linckia_Starfish.JPG",
        "alt": "생태계 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Decomposition_stages.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Aerial_view_of_the_Amazon_Rainforest.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Adirondacks_2016_Cascade_mountain_hike.jpg/1280px-Adirondacks_2016_Cascade_mountain_hike.jpg",
        "alt": "생태계와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "pH-scale": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/PH_scale_3.jpg",
      "alt": "pH 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/PH_scale_3.jpg",
        "alt": "pH 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Lemon_-_whole_and_split.jpg/1280px-Lemon_-_whole_and_split.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Acetic-acid-dissociation-3D-balls.png/1280px-Acetic-acid-dissociation-3D-balls.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/PH_scale_3.jpg/1280px-PH_scale_3.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Universal_indicator_paper.jpg",
        "alt": "pH와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Skala_boja_2.JPG/1280px-Skala_boja_2.JPG",
        "alt": "pH 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Universal_indicator_paper.jpg/1280px-Universal_indicator_paper.jpg",
        "alt": "pH 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "diffusion": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Chemical_surface_diffusion_slow.gif",
      "alt": "확산 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Chemical_surface_diffusion_slow.gif",
        "alt": "확산 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Blausen_0315_Diffusion.png/1280px-Blausen_0315_Diffusion.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Centrotherm_diffusion_furnaces_at_LAAS_0481.jpg/1280px-Centrotherm_diffusion_furnaces_at_LAAS_0481.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4d/DiffusionMicroMacro.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Diffusion_center.gif",
        "alt": "확산와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Diffusion_v2_20101120.ogv/500px-Diffusion_v2_20101120.ogv.jpg",
        "alt": "확산 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Random_motion.webm/500px-Random_motion.webm.jpg",
        "alt": "확산 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/2D_Random_Walk_400x400.ogv/330px-2D_Random_Walk_400x400.ogv.jpg",
        "alt": "확산 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "carbon-cycle": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Carbon_Outgassing_%28Dasgupta_2011%29.png",
      "alt": "탄소 순환 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Carbon_Outgassing_%28Dasgupta_2011%29.png",
        "alt": "탄소 순환 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Carbon_cycle.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Anthropogenic_carbon_flows_1850-2018.png/1280px-Anthropogenic_carbon_flows_1850-2018.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Anthropogenic_changes_in_the_global_carbon_cycle.png/1280px-Anthropogenic_changes_in_the_global_carbon_cycle.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Carbon_cycle.jpg/1280px-Carbon_cycle.jpg",
        "alt": "탄소 순환와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Carbon_stored_in_ecosystems.png/1280px-Carbon_stored_in_ecosystems.png",
        "alt": "탄소 순환 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Carbon_tetrahedral_oxygen.png",
        "alt": "탄소 순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "induction-cooktop": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Induktionskochfeld_Spule.jpg/1280px-Induktionskochfeld_Spule.jpg",
      "alt": "인덕션 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Induktionskochfeld_Spule.jpg/1280px-Induktionskochfeld_Spule.jpg",
        "alt": "인덕션 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Kookplaat_inductie.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/InductionPanThermography.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/InductionsStove_3.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Foil_on_induction_cooktop.jpg/1280px-Foil_on_induction_cooktop.jpg",
        "alt": "인덕션와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/Early_induction_hob_cooker_%28Rankin_Kennedy%2C_Electrical_Installations%2C_Vol_II%2C_1909%29.jpg",
        "alt": "인덕션 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "lever": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/Archimedes_lever_%28Small%29.jpg",
      "alt": "지레와 수평 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/Archimedes_lever_%28Small%29.jpg",
        "alt": "지레와 수평 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Palanca-ejemplo.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Lever_%28PSF%29.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Seesaw1902.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Francisco_de_Goya_-_El_Balanc%C3%ADn_%28Philadelphia_Museum_of_Art%29.jpg",
        "alt": "지레와 수평와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Aceflyer.JPG/1280px-Aceflyer.JPG",
        "alt": "지레와 수평 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://en.wikipedia.org/w/resources/assets/file-type-icons/fileicon-ogg.png",
        "alt": "지레와 수평 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/Fragment_of_an_Attic_red-figure_krater_depicting_two_adolescent_girls_on_a_see-saw.jpg",
        "alt": "지레와 수평 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "moon-phases": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "달의 위상 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "달의 위상 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/FullMoon2010.jpg/1280px-FullMoon2010.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/2013-01-02_00-00-55-Waning-gibbous-moon.jpg/1280px-2013-01-02_00-00-55-Waning-gibbous-moon.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0a/BethinAZ_-_10-13.002_%28by%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/1280px-Earth-moon.jpg",
        "alt": "달의 위상와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Full_moon%2C_March_13%2C_2025._Taken_with_a_Nikon_Z6II_camera_and_Sigma_150-600mm_f_5-6.3_DG_OS_HSM_lens.jpg",
        "alt": "달의 위상 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5f/He1523a.jpg",
        "alt": "달의 위상 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "constellations": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "별자리 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "별자리 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Orion_constellation_-_Prodromus_astronomiae_1690_%285590584%29.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Book_of_the_Fixed_Stars_Auv0333_Orion.jpg/1280px-Book_of_the_Fixed_Stars_Auv0333_Orion.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Babylonian_tablet_recording_Halley%27s_comet.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Celestial_map%2C_signs_of_the_Zodiac_and_lunar_mansions..JPG/1280px-Celestial_map%2C_signs_of_the_Zodiac_and_lunar_mansions..JPG",
        "alt": "별자리와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Coricancha_museum_marker_graphically_explaining_the_Inca_astronomical_system.jpg/1280px-Coricancha_museum_marker_graphically_explaining_the_Inca_astronomical_system.jpg",
        "alt": "별자리 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/1280px-Earth-moon.jpg",
        "alt": "별자리 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "life-cycle-insect": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Annual_report_of_the_Regents_%281891%29_%2814595203290%29.jpg/1280px-Annual_report_of_the_Regents_%281891%29_%2814595203290%29.jpg",
      "alt": "곤충의 한살이 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Annual_report_of_the_Regents_%281891%29_%2814595203290%29.jpg/1280px-Annual_report_of_the_Regents_%281891%29_%2814595203290%29.jpg",
        "alt": "곤충의 한살이 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Emergent_midge._Rhopalomyia_solidaginis.jpg/1280px-Emergent_midge._Rhopalomyia_solidaginis.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Monarch_life-cycle.jpg/1280px-Monarch_life-cycle.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/79/Ontwikkelstadia_wespenpoppen.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/PSM_V48_D269_Insect_eggs.jpg/1280px-PSM_V48_D269_Insect_eggs.jpg",
        "alt": "곤충의 한살이와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Fesoj_-_Papilio_machaon_%28by%29.jpg",
        "alt": "곤충의 한살이 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/53/Alice_05a-1116x1492.jpg",
        "alt": "곤충의 한살이 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/2012-06-27_Aporia_crataegi_eggs_Malus_domestica.JPG/1280px-2012-06-27_Aporia_crataegi_eggs_Malus_domestica.JPG",
        "alt": "곤충의 한살이 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "plant-life-cycle": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Mice_X_Y_chromosomes.jpg",
      "alt": "식물의 한살이 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Mice_X_Y_chromosomes.jpg",
        "alt": "식물의 한살이 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Orchidflower3.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Telekiaflowers.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Monocot_vs_dicot_crop_Pengo.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2-week-old_buckwheat_seedling.jpg/1280px-2-week-old_buckwheat_seedling.jpg",
        "alt": "식물의 한살이와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Dicotyledon_plant-let_showing_roots.jpg/1280px-Dicotyledon_plant-let_showing_roots.jpg",
        "alt": "식물의 한살이 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Nandina_domestica-Clapiers-4050~2015_03_29.JPG/1280px-Nandina_domestica-Clapiers-4050~2015_03_29.JPG",
        "alt": "식물의 한살이 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Quercus_robur_-_sprouting_acorn.jpg/1280px-Quercus_robur_-_sprouting_acorn.jpg",
        "alt": "식물의 한살이 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "electric-circuit": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Batteries.jpg",
      "alt": "전기 회로 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Batteries.jpg",
        "alt": "전기 회로 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/2011-04-04_18-35-26_267.jpg/1280px-2011-04-04_18-35-26_267.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/BATTERY_EXPLOSION_IN_TEST_CELL_-_NARA_-_17443202.jpg/1280px-BATTERY_EXPLOSION_IN_TEST_CELL_-_NARA_-_17443202.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Batteries_comparison_4%2C5_D_C_AA_AAA_AAAA_A23_9V_CR2032_LR44_matchstick-vertical.jpeg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Battery_checker.jpg",
        "alt": "전기 회로와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Dry_cell_%28PSF%29.png/1280px-Dry_cell_%28PSF%29.png",
        "alt": "전기 회로 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Gluehlampe_01_KMJ.png",
        "alt": "전기 회로 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/2200K_Spectrum.jpg/1280px-2200K_Spectrum.jpg",
        "alt": "전기 회로 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "electromagnet": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Electromagnet-with-9V-battery.jpg",
      "alt": "전자석 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Electromagnet-with-9V-battery.jpg",
        "alt": "전자석 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/AGEM5520.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Aust.-Synchrotron%2C-Sextupole-Focusing-Magnet%2C-14.06.2007.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/48/Current_carrying_busbars_at_the_LNCMI.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/DoorBell_001.jpg/1280px-DoorBell_001.jpg",
        "alt": "전자석와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Elecmagnet.png",
        "alt": "전자석 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Electromagnet-with-9V-battery.jpg/1280px-Electromagnet-with-9V-battery.jpg",
        "alt": "전자석 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/60._%D0%9C%D0%B0%D0%B3%D0%BD%D0%B5%D1%82%D0%BD%D0%BE_%D0%BF%D0%BE%D0%BB%D0%B5_%D0%BD%D0%B0_%D1%81%D0%BE%D0%BB%D0%B5%D0%BD%D0%BE%D0%B8%D0%B4.ogg/1280px-60._%D0%9C%D0%B0%D0%B3%D0%BD%D0%B5%D1%82%D0%BD%D0%BE_%D0%BF%D0%BE%D0%BB%D0%B5_%D0%BD%D0%B0_%D1%81%D0%BE%D0%BB%D0%B5%D0%BD%D0%BE%D0%B8%D0%B4.ogg.jpg",
        "alt": "전자석 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "insulation": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Rockwool_4lbs_per_ft3_fibrex4.jpg",
      "alt": "단열 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Rockwool_4lbs_per_ft3_fibrex4.jpg",
        "alt": "단열 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/06_Thermal_insulation_retrofit_works_on_a_department_store_building_with_mineral_wool_and_Aluthermo_aluminium_composite_mat.jpg/1280px-06_Thermal_insulation_retrofit_works_on_a_department_store_building_with_mineral_wool_and_Aluthermo_aluminium_composite_mat.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Aircraft_cabin_insulation_in_a_B747-8.jpg/1280px-Aircraft_cabin_insulation_in_a_B747-8.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Coloured_ceramic_thermal_barrier_coating_on_exhaust_component.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Hallway_insulation.jpg/1280px-Hallway_insulation.jpg",
        "alt": "단열와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Huygens_thermal_multilayer_insulation.jpg/1280px-Huygens_thermal_multilayer_insulation.jpg",
        "alt": "단열 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/MIT_4.401_Introduction_to_Building_Technology%2C_Spring_2006_-_Heat_Transfer_and_Insulation_-_3037536691.jpg",
        "alt": "단열 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Plasma_sprayed_ceramic_coating_applied_onto_a_part_of_an_automotive_exhaust_system_copy.jpg",
        "alt": "단열 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "light-refraction": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Hetch_Hetchy_Releases_%285910591819%29.jpg/1280px-Hetch_Hetchy_Releases_%285910591819%29.jpg",
      "alt": "빛의 굴절 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Hetch_Hetchy_Releases_%285910591819%29.jpg/1280px-Hetch_Hetchy_Releases_%285910591819%29.jpg",
        "alt": "빛의 굴절 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/85/Refraction_photo.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/GGB_reflection_in_raindrops.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/10/66599_%2C_Tupton.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Beach_and_waves_%282784111859%29.jpg/1280px-Beach_and_waves_%282784111859%29.jpg",
        "alt": "빛의 굴절와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/Blackbird-sunset-03.jpg",
        "alt": "빛의 굴절 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/F%C3%A9nyt%C3%B6r%C3%A9s.jpg/1280px-F%C3%A9nyt%C3%B6r%C3%A9s.jpg",
        "alt": "빛의 굴절 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Just_a_refraction.jpg/1280px-Just_a_refraction.jpg",
        "alt": "빛의 굴절 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "mixture-separation": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Cold_Filtration.jpg",
      "alt": "혼합물의 분리 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Cold_Filtration.jpg",
        "alt": "혼합물의 분리 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ea/FilterFunnelApparatus.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Issoria_lathonia.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Colonne_distillazione.jpg/1280px-Colonne_distillazione.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "gas-properties": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Compressibility_Factor_of_Air_75-200_K.png",
      "alt": "기체의 성질 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Compressibility_Factor_of_Air_75-200_K.png",
        "alt": "기체의 성질 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Purplesmoke.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/31/Boyle_air_pump.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/CFD_Shuttle.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Daltons_symbols.gif",
        "alt": "기체의 성질와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Diffusion_animation.gif",
        "alt": "기체의 성질 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/MountRedoubtEruption.jpg",
        "alt": "기체의 성질 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Nitrogen.ogv/250px-Nitrogen.ogv.jpg",
        "alt": "기체의 성질 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "sedimentary-layers": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Banded_Iron_Formation_Barberton.jpg/1280px-Banded_Iron_Formation_Barberton.jpg",
      "alt": "지층과 퇴적 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Banded_Iron_Formation_Barberton.jpg/1280px-Banded_Iron_Formation_Barberton.jpg",
        "alt": "지층과 퇴적 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Channel-StellartonFm-CoalburnPit.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/00065_sand_collage.jpg/1280px-00065_sand_collage.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Blue_lias_cliffs_at_Lyme_Regis.jpg/1280px-Blue_lias_cliffs_at_Lyme_Regis.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Chalus_road_-_ninara_02.jpg/1280px-Chalus_road_-_ninara_02.jpg",
        "alt": "지층과 퇴적와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Channel-StellartonFm-CoalburnPit.JPG/1280px-Channel-StellartonFm-CoalburnPit.JPG",
        "alt": "지층과 퇴적 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Crossbeddingbressay.jpg",
        "alt": "지층과 퇴적 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "bones-muscles": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Vesalius_Fabrica_p163.jpg",
      "alt": "뼈와 근육 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Vesalius_Fabrica_p163.jpg",
        "alt": "뼈와 근육 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/14/Human-Skeleton.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Blausen_0801_SkeletalMuscle.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c6/1006_Sliding_Filament_Model_of_Muscle_Contraction.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/1008_Skeletal_Muscle_Contraction.jpg",
        "alt": "뼈와 근육와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/1016_Muscle_Metabolism.jpg",
        "alt": "뼈와 근육 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/1023_T-tubule.jpg",
        "alt": "뼈와 근육 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "plant-organs": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/29/Plant_nodes_c.jpg",
      "alt": "뿌리·줄기·잎 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/29/Plant_nodes_c.jpg",
        "alt": "뿌리·줄기·잎 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Asparagus_produce-1.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Cucurbita_maxima_Zapallo_Plomo_semiller%C3%ADa_Costanzi_-_vine_detail_decumbent_shoot_and_tendril.jpg/1280px-Cucurbita_maxima_Zapallo_Plomo_semiller%C3%ADa_Costanzi_-_vine_detail_decumbent_shoot_and_tendril.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Dicksonia_antarctica_in_Nunniong%2C_Australia.jpg/1280px-Dicksonia_antarctica_in_Nunniong%2C_Australia.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Illustration_of_various_types_of_plant_stems.png/1280px-Illustration_of_various_types_of_plant_stems.png",
        "alt": "뿌리·줄기·잎와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Labeledstemforposter_copy_new.jpg/1280px-Labeledstemforposter_copy_new.jpg",
        "alt": "뿌리·줄기·잎 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Polygonum_amphibium_%284973671699%29.jpg/1280px-Polygonum_amphibium_%284973671699%29.jpg",
        "alt": "뿌리·줄기·잎 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Lisc_lipy.jpg",
        "alt": "뿌리·줄기·잎 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "solar-system": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "태양계 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "태양계 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/70/Apparent_retrograde_motion_of_Mars_in_2003.gif",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Distant_object_orbits_%2B_Planet_Nine.png/1280px-Distant_object_orbits_%2B_Planet_Nine.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://en.wikipedia.org/w/resources/assets/file-type-icons/fileicon-ogg.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5f/He1523a.jpg",
        "alt": "태양계와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "periodic-table": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Chemical_Element_Place_Names_World_%26_Solar_System_Map.png/1280px-Chemical_Element_Place_Names_World_%26_Solar_System_Map.png",
      "alt": "주기율표 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Chemical_Element_Place_Names_World_%26_Solar_System_Map.png/1280px-Chemical_Element_Place_Names_World_%26_Solar_System_Map.png",
        "alt": "주기율표 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e5/1869-periodic-table.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Arsen_1a.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Atomic-orbital-clouds_spdf_m0.png/1280px-Atomic-orbital-clouds_spdf_m0.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/Diamond_cubic_animation.gif",
        "alt": "주기율표와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/32-column_periodic_table.png/1280px-32-column_periodic_table.png",
        "alt": "주기율표 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/AllotropiCarbonisNaturali.png/1280px-AllotropiCarbonisNaturali.png",
        "alt": "주기율표 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Atomic_orbitals_spdf_m-eigenstates_and_superpositions.png/1280px-Atomic_orbitals_spdf_m-eigenstates_and_superpositions.png",
        "alt": "주기율표 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "newton-laws": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "뉴턴의 운동 법칙 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "뉴턴의 운동 법칙 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Bouncing_ball_strobe_edit.jpg/1280px-Bouncing_ball_strobe_edit.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/Animated-mass-spring.gif",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Binary_system_orbit_q%3D3_e%3D0.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Brownian_motion_large.gif",
        "alt": "뉴턴의 운동 법칙와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Cyclotron_motion.jpg/1280px-Cyclotron_motion.jpg",
        "alt": "뉴턴의 운동 법칙 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "work-energy": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/Baseball_pitching_motion_2004.jpg",
      "alt": "일과 에너지 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/Baseball_pitching_motion_2004.jpg",
        "alt": "일과 에너지 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/59/Campeonato_de_carrinhos_de_rolim%C3%A3_em_Campos_Novos_SC.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/LotusType119B.jpg/1280px-LotusType119B.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Orbital_motion.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Pendulum_animation.gif",
        "alt": "일과 에너지와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Physicsworks.ogv/250px-Physicsworks.ogv.jpg",
        "alt": "일과 에너지 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cc/R_%3D_geo_Re_2012-10-08_1809.png",
        "alt": "일과 에너지 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "genetics-mendel": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Dog_coat_colour_genetics_-_Yorkshire_Terrier_-_third_Mendelian_rule_2.png/1280px-Dog_coat_colour_genetics_-_Yorkshire_Terrier_-_third_Mendelian_rule_2.png",
      "alt": "유전의 기본 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Dog_coat_colour_genetics_-_Yorkshire_Terrier_-_third_Mendelian_rule_2.png/1280px-Dog_coat_colour_genetics_-_Yorkshire_Terrier_-_third_Mendelian_rule_2.png",
        "alt": "유전의 기본 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Dominant-recessive_inheritance_-_flowers_of_pea_plants.png/1280px-Dominant-recessive_inheritance_-_flowers_of_pea_plants.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/83/Dominant-recessive_inheritance_P_-_F1_-_F2.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Intermediate_inheritance_P_-_F1_-_F2.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Issoria_lathonia.jpg",
        "alt": "유전의 기본와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Doperwt_rijserwt_peulen_Pisum_sativum.jpg",
        "alt": "유전의 기본 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "stimulus-response": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Improved_General_Reflex_Diagram.png/1280px-Improved_General_Reflex_Diagram.png",
      "alt": "자극과 반응 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Improved_General_Reflex_Diagram.png/1280px-Improved_General_Reflex_Diagram.png",
        "alt": "자극과 반응 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/Greifreflex.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Pu%C4%89i_%2855026762933%29.jpg/1280px-Pu%C4%89i_%2855026762933%29.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Autonomic_and_Somatic_Nervous_System.png/1280px-Autonomic_and_Somatic_Nervous_System.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/CNS_protection.jpg/1280px-CNS_protection.jpg",
        "alt": "자극과 반응와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/Chemical_synapse_schema_cropped.jpg",
        "alt": "자극과 반응 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Descartes-reflex.JPG",
        "alt": "자극과 반응 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Development_of_the_neural_tube.png",
        "alt": "자극과 반응 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "reaction-stoichiometry": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Combustion_reaction_of_methane.jpg",
      "alt": "화학 반응의 규칙성 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Combustion_reaction_of_methane.jpg",
        "alt": "화학 반응의 규칙성 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://en.wikipedia.org/w/resources/assets/file-type-icons/fileicon-ogg.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Antoine_laurent_lavoisier.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/ThermiteReaction.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Common-salt.jpg/1280px-Common-salt.jpg",
        "alt": "화학 반응의 규칙성와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "ocean-circulation": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Thermohaline_Circulation_2.png",
      "alt": "해수의 순환 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Thermohaline_Circulation_2.png",
        "alt": "해수의 순환 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Corrientes-oceanicas.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/CSIRO_ScienceImage_11128_The_bathymetry_of_the_Kerguelen_Plateau_in_the_Southern_Ocean_governs_the_course_of_the_new_current_part_of_the_global_network_of_ocean_currents.jpg/1280px-thumbnail.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Circulation_of_Ocean_Currents_Around_the_Western_Antarctic_Ice_Shelves.ogv/1280px-Circulation_of_Ocean_Currents_Around_the_Western_Antarctic_Ice_Shelves.ogv.jpg",
        "alt": "해수의 순환와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/Fig_1.4.1_Atmospheric_circulation_cells%2C_dominant_wind_directions.png",
        "alt": "해수의 순환 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Marine_microplankton.jpg/1280px-Marine_microplankton.jpg",
        "alt": "해수의 순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Meddes-20060320-browse.jpg",
        "alt": "해수의 순환 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "star-universe": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "별과 우주 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "별과 우주 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/16/A_Comparison_of_Star_Sizes.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Dibuix_de_Leo.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/1280px-Earth-moon.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/43/ESO-VLT-Laser-phot-33a-07.jpg",
        "alt": "별과 우주와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "heat-equilibrium": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Black_Joseph.jpg",
      "alt": "열평형 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Black_Joseph.jpg",
        "alt": "열평형 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Thermal_equilibrium_in_closed_system.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Glowing_metal.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/34/Clausius-1.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Hot_metalwork.jpg/1280px-Hot_metalwork.jpg",
        "alt": "열평형와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/42/Ice_calorimeter_%28cropped%29.jpg",
        "alt": "열평형 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "electromagnetic-induction": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Current_Clamp.jpg",
      "alt": "전자기 유도 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Current_Clamp.jpg",
        "alt": "전자기 유도 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/Electromagnetic_induction_-_solenoid_to_loop_-_animation.gif",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Induction_experiment.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/DSCN1028.JPG/1280px-DSCN1028.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "energy-conservation": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Daniel_Bernoulli_001.jpg",
      "alt": "역학적 에너지 보존 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Daniel_Bernoulli_001.jpg",
        "alt": "역학적 에너지 보존 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Noether.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Gaspard-Gustave_de_Coriolis.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Joule%27s_Apparatus_%28Harper%27s_Scan%29.png/1280px-Joule%27s_Apparatus_%28Harper%27s_Scan%29.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Orbital_motion.gif",
        "alt": "역학적 에너지 보존와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Pendulum_animation.gif",
        "alt": "역학적 에너지 보존 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "chemical-equilibrium": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Le_Chatelier_principle_illustration.svg/1280px-Le_Chatelier_principle_illustration.svg.png",
      "alt": "화학 평형 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Le_Chatelier_principle_illustration.svg/1280px-Le_Chatelier_principle_illustration.svg.png",
        "alt": "화학 평형 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/NO2-N2O4.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Chemical_equilibrium.svg/1280px-Chemical_equilibrium.svg.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Haber-Bosch-en.svg/1280px-Haber-Bosch-en.svg.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Carbonated_water.jpg/1280px-Carbonated_water.jpg",
        "alt": "화학 평형와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Soda_water.jpg/1280px-Soda_water.jpg",
        "alt": "화학 평형 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Closed_system.svg/1280px-Closed_system.svg.png",
        "alt": "화학 평형 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Dynamic_equilibrium.svg/1280px-Dynamic_equilibrium.svg.png",
        "alt": "화학 평형 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "redox-battery": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/16._%D0%A0%D0%B5%D0%B0%D0%BA%D1%86%D0%B8%D1%98%D0%B0_%D0%BC%D0%B5%D1%93%D1%83_%D1%81%D0%B8%D0%BB%D0%BD%D0%BE_%D0%BE%D0%BA%D1%81%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D0%B8_%D1%80%D0%B5%D0%B4%D1%83%D0%BA%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D1%81%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B2%D0%BE.webm/1280px-16._%D0%A0%D0%B5%D0%B0%D0%BA%D1%86%D0%B8%D1%98%D0%B0_%D0%BC%D0%B5%D1%93%D1%83_%D1%81%D0%B8%D0%BB%D0%BD%D0%BE_%D0%BE%D0%BA%D1%81%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D0%B8_%D1%80%D0%B5%D0%B4%D1%83%D0%BA%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D1%81%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B2%D0%BE.webm.jpg",
      "alt": "산화환원과 전지 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/16._%D0%A0%D0%B5%D0%B0%D0%BA%D1%86%D0%B8%D1%98%D0%B0_%D0%BC%D0%B5%D1%93%D1%83_%D1%81%D0%B8%D0%BB%D0%BD%D0%BE_%D0%BE%D0%BA%D1%81%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D0%B8_%D1%80%D0%B5%D0%B4%D1%83%D0%BA%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D1%81%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B2%D0%BE.webm/1280px-16._%D0%A0%D0%B5%D0%B0%D0%BA%D1%86%D0%B8%D1%98%D0%B0_%D0%BC%D0%B5%D1%93%D1%83_%D1%81%D0%B8%D0%BB%D0%BD%D0%BE_%D0%BE%D0%BA%D1%81%D0%B8%D0%B4%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D0%B8_%D1%80%D0%B5%D0%B4%D1%83%D0%BA%D1%86%D0%B8%D0%BE%D0%BD%D0%BE_%D1%81%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B2%D0%BE.webm.jpg",
        "alt": "산화환원과 전지 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Extremely_overripe_banana.jpg/1280px-Extremely_overripe_banana.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a8/NaF.gif",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/PyOx.JPG/1280px-PyOx.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Batteries.jpg",
        "alt": "산화환원과 전지와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "dna-replication": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "DNA 복제 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "DNA 복제 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/61/1axc_tricolor.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png/1280px-DNA_Structure%2BKey%2BLabelled.pn_NoBB.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/E._coli_replisome.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Epigenetic_consequences_of_nucleosome_reassembly_defects_at_stalled_replication_forks.png/1280px-Epigenetic_consequences_of_nucleosome_reassembly_defects_at_stalled_replication_forks.png",
        "alt": "DNA 복제와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/DNA_Structure%2BKey%2BLabelled.pn_NoBB.png",
        "alt": "DNA 복제 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/DNA-ligand-by-Abalone.png",
        "alt": "DNA 복제 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "big-bang": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "빅뱅과 우주 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "빅뱅과 우주 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/CMB_Timeline300_no_WMAP.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/98/End_of_universe.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/CMB_Timeline300_no_WMAP.jpg/1280px-CMB_Timeline300_no_WMAP.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/7d/2MASS_LSS_chart-NEW_Nasa.jpg",
        "alt": "빅뱅과 우주와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/1280px-Earth-moon.jpg",
        "alt": "빅뱅과 우주 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://en.wikipedia.org/w/resources/assets/file-type-icons/fileicon-ogg.png",
        "alt": "빅뱅과 우주 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "stellar-evolution": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "별의 진화 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "별의 진화 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Triangle_of_everything_-_Stellar_Evolution.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Black_hole_-_Messier_87.jpg/1280px-Black_hole_-_Messier_87.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/CygnusLoopSmall.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Diagram_of_the_life_of_Sun-like_stars.jpg/1280px-Diagram_of_the_life_of_Sun-like_stars.jpg",
        "alt": "별의 진화와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/1280px-Earth-moon.jpg",
        "alt": "별의 진화 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5f/He1523a.jpg",
        "alt": "별의 진화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/NGC6543.jpg/1280px-NGC6543.jpg",
        "alt": "별의 진화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "climate-change": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/18560823_Eunice_Newton_Foote_-_greenhouse_effect.png/1280px-18560823_Eunice_Newton_Foote_-_greenhouse_effect.png",
      "alt": "기후변화 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/18560823_Eunice_Newton_Foote_-_greenhouse_effect.png/1280px-18560823_Eunice_Newton_Foote_-_greenhouse_effect.png",
        "alt": "기후변화 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/1880-_Global_surface_temperature_-_heat_map_animation_-_NASA_SVS.webm/1280px-1880-_Global_surface_temperature_-_heat_map_animation_-_NASA_SVS.webm.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/19120814_Coal_Consumption_Affecting_Climate_-_Rodney_and_Otamatea_Times.jpg/1280px-19120814_Coal_Consumption_Affecting_Climate_-_Rodney_and_Otamatea_Times.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/20080708_Chicago_City_Hall_Green_Roof_Edit1.jpg/1280px-20080708_Chicago_City_Hall_Green_Roof_Edit1.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/2013.02-402-294a_Pearl_millet%2Cbreeding%2Cselfing_ICRISAT%2CPatancheru%28Hyderabad%2CAndhra_Pradesh%29%2CIN_wed20feb2013.jpg/1280px-2013.02-402-294a_Pearl_millet%2Cbreeding%2Cselfing_ICRISAT%2CPatancheru%28Hyderabad%2CAndhra_Pradesh%29%2CIN_wed20feb2013.jpg",
        "alt": "기후변화와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/20200327_Climate_change_deniers_cherry_picking_time_periods.gif",
        "alt": "기후변화 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/191203_Furnaces_of_the_world_-_Popular_Mechanics_-_Global_warming.jpg",
        "alt": "기후변화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "기후변화 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "thermodynamics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Carnot_engine_%28hot_body_-_working_body_-_cold_body%29.jpg",
      "alt": "열역학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Carnot_engine_%28hot_body_-_working_body_-_cold_body%29.jpg",
        "alt": "열역학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/85/Eight_founding_schools.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg/1280px-Kurzzeitfotografie_sektkorken_06-19-s02_2017-09-03_01_hinnerk-ruemenapf_exif.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Heat_engine.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/40/Clausius.jpg",
        "alt": "열역학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Networks_with_different_trophic_coherence.png/1280px-Networks_with_different_trophic_coherence.png",
        "alt": "열역학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "quantum-atom": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Hydrogen_Density_Plots.png",
      "alt": "quantum-atom 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Hydrogen_Density_Plots.png",
        "alt": "quantum-atom 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Atomic-orbital-cloud_n6_l0_m0.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Atomic-orbital-clouds_spdf_m0.png/1280px-Atomic-orbital-clouds_spdf_m0.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Atomic_orbitals_and_periodic_table_construction.ogv/1280px-Atomic_orbitals_and_periodic_table_construction.ogv.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Atomic_orbitals_spdf_m-eigenstates_and_superpositions.png/1280px-Atomic_orbitals_spdf_m-eigenstates_and_superpositions.png",
        "alt": "quantum-atom와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/D3M0.png",
        "alt": "quantum-atom 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/14/D4M0.png",
        "alt": "quantum-atom 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/50/D4x2-y2.png",
        "alt": "quantum-atom 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "special-relativity": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "특수상대성 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "특수상대성 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Accelerated_relativistic_observer_with_horizon.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Earth-moon.jpg/1280px-Earth-moon.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Daily_satellite_time_dilation.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Marine_sandglass_MMM.jpg/1280px-Marine_sandglass_MMM.jpg",
        "alt": "특수상대성와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/Nonsymmetric_velocity_time_dilation.gif",
        "alt": "특수상대성 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "organic-chemistry": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "유기화학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "유기화학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/5-alpha-dihydroprogesterone.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/5alpha-Dihydroprogesterone_3D_ball.png/1280px-5alpha-Dihydroprogesterone_3D_ball.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/5alpha-Dihydroprogesterone_3D_spacefill.png/1280px-5alpha-Dihydroprogesterone_3D_spacefill.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Cafe%C3%AFne.png",
        "alt": "유기화학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Corey_oseltamivir_synthesis.png",
        "alt": "유기화학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Acetal-2D-skeletal.png",
        "alt": "유기화학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Methane-3D-balls.png",
        "alt": "유기화학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "molecular-biology": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "분자생물학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "분자생물학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/01_dna.jpg/1280px-01_dna.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/46/Coomassie_blue_stained_gel.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/DNA_Structure%2BKey%2BLabelled.png/1280px-DNA_Structure%2BKey%2BLabelled.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/DNA_animation.gif",
        "alt": "분자생물학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Issoria_lathonia.jpg",
        "alt": "분자생물학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "fluid-dynamics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Flow_around_a_wing.gif",
      "alt": "유체역학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Flow_around_a_wing.gif",
        "alt": "유체역학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/HD-Rayleigh-Taylor.gif/1280px-HD-Rayleigh-Taylor.gif",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Laminar-turbulent_transition.jpg/1280px-Laminar-turbulent_transition.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/T%C3%BAnel_de_viento%2C_v%C3%B3rtice_de_Von_Karman.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/VenturiFlow.png",
        "alt": "유체역학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Blowing_over_and_under_a_piece_of_paper.jpg/1280px-Blowing_over_and_under_a_piece_of_paper.jpg",
        "alt": "유체역학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Cloud_over_A340_wing.JPG/1280px-Cloud_over_A340_wing.JPG",
        "alt": "유체역학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3f/CoandaEffekt2.jpg",
        "alt": "유체역학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "semiconductor-physics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/Ferdinand_Braun.jpg",
      "alt": "반도체 물리 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/Ferdinand_Braun.jpg",
        "alt": "반도체 물리 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/4-fach-NAND-C10.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Nuvola_apps_ksim.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Silicon.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/PN_band.gif",
        "alt": "반도체 물리와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Pn-junction-equilibrium-graphs.png",
        "alt": "반도체 물리 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "force-equilibrium": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/NewtonCradle_black_background_transparent.png/1280px-NewtonCradle_black_background_transparent.png",
      "alt": "힘의 평형 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/NewtonCradle_black_background_transparent.png/1280px-NewtonCradle_black_background_transparent.png",
        "alt": "힘의 평형 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Balance_scale_MET_DP-14211-023.jpg/1280px-Balance_scale_MET_DP-14211-023.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Lever_%28PSF%29.png/1280px-Lever_%28PSF%29.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Seesaw.jpg/1280px-Seesaw.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Mobile_%28sculpture%29.jpg/1280px-Mobile_%28sculpture%29.jpg",
        "alt": "힘의 평형와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Books_stacked.jpg/1280px-Books_stacked.jpg",
        "alt": "힘의 평형 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Tightrope_walker.jpg/1280px-Tightrope_walker.jpg",
        "alt": "힘의 평형 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "physics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/af/Einstein1921_by_F_Schmutzer_2.jpg",
      "alt": "물리학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/af/Einstein1921_by_F_Schmutzer_2.jpg",
        "alt": "물리학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Acceleration_components.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1c/CMS_Higgs-event.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "electromagnetism": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/cd/James_Clerk_Maxwell_Statue_Equations.jpg",
      "alt": "전자기학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cd/James_Clerk_Maxwell_Statue_Equations.jpg",
        "alt": "전자기학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Plasma_globe_60th.jpg/1280px-Plasma_globe_60th.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/A_Treatise_on_Electricity_and_Magnetism_Volume_2_003.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Cat_demonstrating_static_cling_with_styrofoam_peanuts.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Electromagneticwave3D.gif",
        "alt": "전자기학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/Magnetic_core.jpg",
        "alt": "전자기학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Magnetosphere_rendition.jpg",
        "alt": "전자기학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Nuvola_apps_ksim.png",
        "alt": "전자기학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "classical-mechanics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Lorentz_force_by_QorI_L_en.png",
      "alt": "고전역학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Lorentz_force_by_QorI_L_en.png",
        "alt": "고전역학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Orbital_motion.gif",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Bouncing_ball_strobe_edit.jpg/1280px-Bouncing_ball_strobe_edit.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/Animated-mass-spring.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Binary_system_orbit_q%3D3_e%3D0.gif",
        "alt": "고전역학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "quantum-mechanics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "양자역학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "양자역학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Atomic-orbital-clouds_spd_m0.png/1280px-Atomic-orbital-clouds_spd_m0.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5f/He1523a.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "chemistry-field": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Caffeine_Jmol_Ball_and_Stick_Model.png",
      "alt": "화학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Caffeine_Jmol_Ball_and_Stick_Model.png",
        "alt": "화학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/4-nitroaniline.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Carbon_dioxide_structure.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Chemicals_in_flasks.jpg/1280px-Chemicals_in_flasks.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/C%C3%ADn.png/1280px-C%C3%ADn.png",
        "alt": "화학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/DU640_spectrophotometer.jpg/1280px-DU640_spectrophotometer.jpg",
        "alt": "화학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e5/1869-periodic-table.jpg",
        "alt": "화학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "biology-field": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/42/Charles_Darwin_aged_51.jpg",
      "alt": "생명과학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/42/Charles_Darwin_aged_51.jpg",
        "alt": "생명과학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Arnoglosson.jpg/1280px-Arnoglosson.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Issoria_lathonia.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Anthonie_van_Leeuwenhoek_%281632-1723%29._Natuurkundige_te_Delft_Rijksmuseum_SK-A-957.jpeg/1280px-Anthonie_van_Leeuwenhoek_%281632-1723%29._Natuurkundige_te_Delft_Rijksmuseum_SK-A-957.jpeg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/70/Bufo_boreas.jpg",
        "alt": "생명과학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "생명과학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "earth-science-field": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Earth_Day_Flag.png/1280px-Earth_Day_Flag.png",
      "alt": "지구과학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Earth_Day_Flag.png/1280px-Earth_Day_Flag.png",
        "alt": "지구과학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/DirkvdM_rocks.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/Earth_cutaway.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Layers_of_sedimentary_rock_in_Makhtesh_Ramon_%2850754%29.jpg/1280px-Layers_of_sedimentary_rock_in_Makhtesh_Ramon_%2850754%29.jpg",
        "alt": "지구과학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Magnetosphere_rendition.jpg",
        "alt": "지구과학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Grand_canyon_march_2013.jpg",
        "alt": "지구과학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "astronomy": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
      "alt": "천문학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/1280px-Crab_Nebula.jpg",
        "alt": "천문학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/06/Titan_in_front_of_the_ring_and_Saturn.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/1600_Himmelsscheibe_von_Nebra_sky_disk_anagoria.jpg/1280px-1600_Himmelsscheibe_von_Nebra_sky_disk_anagoria.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Al-_Farg%C4%81n%C4%AB%2C_A%E1%B8%A5mad_ibn_Mu%E1%B8%A5ammad_%E2%80%93_Compilatio_astronomica%2C_1493_%E2%80%93_BEIC_13262685.jpg",
        "alt": "천문학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "mathematics": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Giant_Pufferfish_skin_pattern_detail.jpg",
      "alt": "수학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Giant_Pufferfish_skin_pattern_detail.jpg",
        "alt": "수학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Woman_teaching_geometry.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/FieldsMedalFront.jpg/1280px-FieldsMedalFront.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bakhshali_numerals_2.jpg/1280px-Bakhshali_numerals_2.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/IllustrationCentralTheorem.png/1280px-IllustrationCentralTheorem.png",
        "alt": "수학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Blue_ball.png",
        "alt": "수학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Calabi_yau.jpg/1280px-Calabi_yau.jpg",
        "alt": "수학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "statistics": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Jakob_Bernoulli.jpg/1280px-Jakob_Bernoulli.jpg",
      "alt": "통계학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Jakob_Bernoulli.jpg/1280px-Jakob_Bernoulli.jpg",
        "alt": "통계학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Gretl_screenshot.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/06/De_moivre-laplace.gif",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Pierre-Simon_Laplace.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Daisy_histogram.jpg",
        "alt": "통계학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Example_histogram.png",
        "alt": "통계학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "biochemistry": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/Myoglobin.png",
      "alt": "생화학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/Myoglobin.png",
        "alt": "생화학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/0322_DNA_Nucleotides.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/1GZX_Haemoglobin.png/1280px-1GZX_Haemoglobin.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/16/DNA_orbit_animated.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Glucosidase_enzyme.png",
        "alt": "생화학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/1/19/Autosomal_recessive_inheritance_for_affected_enzyme.png",
        "alt": "생화학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Eduardbuchner.jpg",
        "alt": "생화학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Glucosidase_enzyme.png/1280px-Glucosidase_enzyme.png",
        "alt": "생화학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "oceanography": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Thermohaline_Circulation_2.png",
      "alt": "해양과학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Thermohaline_Circulation_2.png",
        "alt": "해양과학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Antarctic_frontal-system_hg.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Challenger.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/da/Gulf_stream_map.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Helmet_logo_for_Underwater_Diving_portal.png",
        "alt": "해양과학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Land_ocean_ice_cloud_hires.jpg/1280px-Land_ocean_ice_cloud_hires.jpg",
        "alt": "해양과학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Corrientes-oceanicas.png",
        "alt": "해양과학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "mechanical-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/88/Mechanical_Engineering_Lab_at_Lord_Hall%2C_The_Ohio_State_University.jpg",
      "alt": "기계공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/88/Mechanical_Engineering_Lab_at_Lord_Hall%2C_The_Ohio_State_University.jpg",
        "alt": "기계공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Mechanical_components.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/CAD_Designed_Watts_Link_For_CSULA_Baja_SAE_Buggy.jpg/1280px-CAD_Designed_Watts_Link_For_CSULA_Baja_SAE_Buggy.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Cad_crank.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "기계공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/Kohlenstofffasermatte.jpg",
        "alt": "기계공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Mech_2_3D.png",
        "alt": "기계공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/92/Action_arc.jpg",
        "alt": "기계공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "electrical-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Erdfunkstelle_Raisting_2a.jpg/1280px-Erdfunkstelle_Raisting_2a.jpg",
      "alt": "전기전자공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Erdfunkstelle_Raisting_2a.jpg/1280px-Erdfunkstelle_Raisting_2a.jpg",
        "alt": "전기전자공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/92/Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/80486dx2-large.jpg/1280px-80486dx2-large.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/3_Park_Avenue.JPG/1280px-3_Park_Avenue.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Componentes.JPG/1280px-Componentes.JPG",
        "alt": "전기전자공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "전기전자공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4a/F-18E_cockpit_m02006112600499.jpg",
        "alt": "전기전자공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/64/Intel_8742_153056995.jpg",
        "alt": "전기전자공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "chemical-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Continental_Carbon_Company_%2810429000336%29.jpg",
      "alt": "화학공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Continental_Carbon_Company_%2810429000336%29.jpg",
        "alt": "화학공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Colonne_distillazione.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Chemengg.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Colonne_distillazione.jpg/1280px-Colonne_distillazione.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "화학공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/Fuel_cell_NASA_p48600ac.jpg",
        "alt": "화학공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/78/George_E_Davis_2.jpg",
        "alt": "화학공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "civil-engineering": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/1280px-Chichen_Itza_3.jpg",
      "alt": "토목공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/1280px-Chichen_Itza_3.jpg",
        "alt": "토목공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/fe/TVA_engineers_monitoring_Tellico_Dam_model.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Airmen_conduct_civil_engineering_action_120229-F-XF291-010.jpg/1280px-Airmen_conduct_civil_engineering_action_120229-F-XF291-010.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Akashi-kaikyo_bridge3.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/47/Bureau_of_Land_Management_Cadastral_Survey_Marker_Arizona.jpg",
        "alt": "토목공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/CBQreview.jpeg/1280px-CBQreview.jpeg",
        "alt": "토목공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "토목공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "materials-science": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Google_Ngram_Viewer_diagram_on_complex_matter_terminology.png/1280px-Google_Ngram_Viewer_diagram_on_complex_matter_terminology.png",
      "alt": "신소재공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Google_Ngram_Viewer_diagram_on_complex_matter_terminology.png/1280px-Google_Ngram_Viewer_diagram_on_complex_matter_terminology.png",
        "alt": "신소재공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Diamond_cuboctahedron.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Buckminsterfullerene-perspective-3D-balls.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/9/9b/CNTSEM.JPG",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/Cfaser_haarrp.jpg",
        "alt": "신소재공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Drink_containers.png",
        "alt": "신소재공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Expanded_polystyrene_foam_dunnage.jpg/1280px-Expanded_polystyrene_foam_dunnage.jpg",
        "alt": "신소재공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Sodium-chloride-3D-ionic.png",
        "alt": "신소재공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "computer-science": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/1u04-argonaute.png",
      "alt": "컴퓨터공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/1u04-argonaute.png",
        "alt": "컴퓨터공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d8/5-cell.gif",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Ackley.gif",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Ada_lovelace.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d7/AutonomicSystemModel.png",
        "alt": "컴퓨터공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/Babbage40.png",
        "alt": "컴퓨터공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Bachlut1.png",
        "alt": "컴퓨터공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Diagram_for_the_computation_of_Bernoulli_numbers.jpg/1280px-Diagram_for_the_computation_of_Bernoulli_numbers.jpg",
        "alt": "컴퓨터공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "industrial-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Industrial_Engineer_Working.jpg",
      "alt": "산업공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Industrial_Engineer_Working.jpg",
        "alt": "산업공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/A321_final_assembly_%289351765668%29.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/A-line1913.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/A321_final_assembly_%289351765668%29.jpg/1280px-A321_final_assembly_%289351765668%29.jpg",
        "alt": "산업공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Assembly_line.webm/1280px-Assembly_line.webm.jpg",
        "alt": "산업공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/20/Bridgewater_foundary.gif",
        "alt": "산업공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Final_assembly_3.jpg/1280px-Final_assembly_3.jpg",
        "alt": "산업공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "aerospace-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Apollo_13_Mailbox_at_Mission_Control.jpg",
      "alt": "항공우주공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Apollo_13_Mailbox_at_Mission_Control.jpg",
        "alt": "항공우주공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/First_flight2.jpg/1280px-First_flight2.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Apollo_13_Mailbox_at_Mission_Control.jpg/1280px-Apollo_13_Mailbox_at_Mission_Control.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Expedition_42_Soyuz_TMA-14M_Landing_%28201503120102HQ%29.jpg/1280px-Expedition_42_Soyuz_TMA-14M_Landing_%28201503120102HQ%29.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "항공우주공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/F-18F_after_launch_from_USS_Abraham_Lincoln_%28CVN-72%29.jpg/1280px-F-18F_after_launch_from_USS_Abraham_Lincoln_%28CVN-72%29.jpg",
        "alt": "항공우주공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/F100_F-15_engine.JPG",
        "alt": "항공우주공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/20140308-Jet_engine_airflow_during_take-off.jpg/1280px-20140308-Jet_engine_airflow_during_take-off.jpg",
        "alt": "항공우주공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "naval-architecture": {
    "cover": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Naval_Architect_at_Work.JPG/1280px-Naval_Architect_at_Work.JPG",
      "alt": "조선해양공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Naval_Architect_at_Work.JPG/1280px-Naval_Architect_at_Work.JPG",
        "alt": "조선해양공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/59/Scot8000_Querschnitt.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Diagram_of_US_Navy_WWII_destroyer_escort.png/1280px-Diagram_of_US_Navy_WWII_destroyer_escort.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/HMS_resolution_model.jpg/1280px-HMS_resolution_model.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Able-seaman-scaling-winch.JPG/1280px-Able-seaman-scaling-winch.JPG",
        "alt": "조선해양공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "architectural-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d2/20071123_Ratner_Center.jpg",
      "alt": "건축공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d2/20071123_Ratner_Center.jpg",
        "alt": "건축공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/20071123_Ratner_Center.jpg/1280px-20071123_Ratner_Center.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Air_handling_unit.JPG",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/MEP_Room_Virginia_Tech.JPG/1280px-MEP_Room_Virginia_Tech.JPG",
        "alt": "건축공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Philae_temple_at_night.jpg",
        "alt": "건축공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/15_Strada_Arthur_Verona%2C_Bucharest_%2813%29.jpg/1280px-15_Strada_Arthur_Verona%2C_Bucharest_%2813%29.jpg",
        "alt": "건축공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/2017_0423_Ravenna_%28132%29.jpg/1280px-2017_0423_Ravenna_%28132%29.jpg",
        "alt": "건축공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "environmental-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg",
      "alt": "환경공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg",
        "alt": "환경공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/37/Illustration_of_a_typical_drinking_water_treatment_process.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "nuclear-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Elektrownia_Ignalina.jpg",
      "alt": "원자력공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Elektrownia_Ignalina.jpg",
        "alt": "원자력공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Computational_engineering_icon_2.png/1280px-Computational_engineering_icon_2.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/CANDU_at_Qinshan.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/ChicagoPileTeam.png/1280px-ChicagoPileTeam.png",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Diablo_canyon_nuclear_power_plant.jpg/1280px-Diablo_canyon_nuclear_power_plant.jpg",
        "alt": "원자력공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Nagasakibomb.jpg/1280px-Nagasakibomb.jpg",
        "alt": "원자력공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/Bucky1.gif",
        "alt": "원자력공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Hahn_and_Meitner_in_1912.jpg/1280px-Hahn_and_Meitner_in_1912.jpg",
        "alt": "원자력공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "energy-resources": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Basic_Open_System_Model.gif",
      "alt": "에너지자원공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Basic_Open_System_Model.gif",
        "alt": "에너지자원공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/61/World_energy_consumption_2022.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/BarnettShaleDrilling-9323.jpg/1280px-BarnettShaleDrilling-9323.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Compact-Fluorescent-Bulb.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Petroleum_sample.jpg",
        "alt": "에너지자원공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Abspannportal.jpg/1280px-Abspannportal.jpg",
        "alt": "에너지자원공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Aegopodium_podagraria1_ies.jpg",
        "alt": "에너지자원공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "biomedical-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_%28%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C%29_01.JPG",
      "alt": "바이오메디컬공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_%28%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C%29_01.JPG",
        "alt": "바이오메디컬공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Alcian_stain_micromass.jpg",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Army_prosthetic.jpg/1280px-Army_prosthetic.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Brain_chrischan.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Hemodialysismachine.jpg/1280px-Hemodialysismachine.jpg",
        "alt": "바이오메디컬공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Hip_replacement_Image_3684-PH.jpg/1280px-Hip_replacement_Image_3684-PH.jpg",
        "alt": "바이오메디컬공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/CT_Scan_General_Illustration.jpg",
        "alt": "바이오메디컬공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_04.jpg/1280px-A_nuclear_medicine_machine_is_used_for_medical_imaging_in_a_hospital_in_North_Carolina_04.jpg",
        "alt": "바이오메디컬공학 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "semiconductor-engineering": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/How_ST_designs_and_manufactures_semiconductor_devices_-_screenshot_1.png",
      "alt": "반도체공학 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/How_ST_designs_and_manufactures_semiconductor_devices_-_screenshot_1.png",
        "alt": "반도체공학 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d5/4-fach-NAND-C10.JPG",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Semiconductor_photomask.jpg/1280px-Semiconductor_photomask.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/EPROM_Microchip_SuperMacro.jpg",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/80486DX2_200x.png",
        "alt": "반도체공학와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/AD570JD.jpg/1280px-AD570JD.jpg",
        "alt": "반도체공학 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      }
    ]
  },
  "artificial-intelligence": {
    "cover": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Decision_Tree.jpg",
      "alt": "인공지능 소개 장면",
      "credit": "Wikipedia / Wikimedia Commons"
    },
    "slides": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Decision_Tree.jpg",
        "alt": "인공지능 소개 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/AI_Overviews_result_for_What_is_Wikipedia%2C_2_March_2026.png/1280px-AI_Overviews_result_for_What_is_Wikipedia%2C_2_March_2026.png",
        "alt": "쉬운 설명·개념 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/8/87/Capek_play.jpg",
        "alt": "원리 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/EM_Clustering_of_Old_Faithful_data.gif",
        "alt": "심화 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Cmac.jpg",
        "alt": "인공지능와 이어지는 일상",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://en.wikipedia.org/w/resources/assets/file-type-icons/fileicon-ogg.png",
        "alt": "인공지능 이해 확인 장면",
        "credit": "Wikipedia / Wikimedia Commons"
      },
      {
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Complex-adaptive-system.jpg/1280px-Complex-adaptive-system.jpg",
        "alt": "인공지능 관련 추천 탐험",
        "credit": "Wikipedia / Wikimedia Commons"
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
