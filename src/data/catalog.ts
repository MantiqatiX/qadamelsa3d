import { DepartmentInfo, Product } from '../types/store';

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    "id": "kitchen-sets",
    "nameAr": "أطقم مطبخ",
    "shortNameAr": "أطقم مطبخ",
    "codePrefix": "QS-KS",
    "descriptionAr": "أطقم حلل جرانيت وتيفال وتيتانيوم وصواني فرن وتقديم مختارة لتجهيز المطبخ العصري."
  },
  {
    "id": "nish",
    "nameAr": "نيش",
    "shortNameAr": "نيش",
    "codePrefix": "QS-NS",
    "descriptionAr": "ترامس نيش وكاسات مستوردة وشيالات كريستال وبورسلين وأطقم ضيافة فاخرة."
  },
  {
    "id": "glassware",
    "nameAr": "زجاج",
    "shortNameAr": "زجاج",
    "codePrefix": "QS-GL",
    "descriptionAr": "بيركس حراري، مجات آيس كوفي وحراري، برطمانات زجاج بغطاء خشب وزجاجات مياه."
  },
  {
    "id": "ceramics",
    "nameAr": "خزفيات",
    "shortNameAr": "خزفيات",
    "codePrefix": "QS-CR",
    "descriptionAr": "فازات الدوناتس، ديكور سيراميك، مجات بورسلين وعلب مناديل وطقم ثلاجة بورسلين."
  },
  {
    "id": "gallery",
    "nameAr": "جاليري",
    "shortNameAr": "جاليري",
    "codePrefix": "QS-GR",
    "descriptionAr": "شمعدانات دهبي وفازات مودرن ومقسمات أكليرك ومنظمات ميكب وإكسسوارات وديكور."
  },
  {
    "id": "mattresses",
    "nameAr": "مراتب",
    "shortNameAr": "مراتب",
    "codePrefix": "QS-MT",
    "descriptionAr": "تواصل معنا عبر واتساب للاستعلام عن أحدث مقاسات وعروض المراتب المتوفرة بالمعرض."
  },
  {
    "id": "plastics",
    "nameAr": "بلاستيك",
    "shortNameAr": "بلاستيك",
    "codePrefix": "QS-PL",
    "descriptionAr": "أطقم ثلاجة أكليرك، منظمات الوطنية، حافظات كيك وأدوات تنظيم وتنظيف عملية."
  },
  {
    "id": "kitchen-tools",
    "nameAr": "رفايع مطبخ",
    "shortNameAr": "رفايع مطبخ",
    "codePrefix": "QS-KT",
    "descriptionAr": "أطقم توزيع سيليكون، قطاعات خضراوات ومباشر، قوالب سيليكون ومعالق خشب وفوط مطبخ."
  },
  {
    "id": "metals",
    "nameAr": "معادن",
    "shortNameAr": "معادن",
    "codePrefix": "QS-MD",
    "descriptionAr": "أطقم بولات وعجان ستانلس، قطاعات ستيل 304، مصافي، سكاكين، مقصات وموازين."
  },
  {
    "id": "small-appliances",
    "nameAr": "رفايع كهرباء",
    "shortNameAr": "رفايع كهرباء",
    "codePrefix": "QS-EL",
    "descriptionAr": "هاند بلندر وعجان أرشيا، غلايات ستيل، مضارب نسكافيه، ولاعات USB وموازين ديجيتال."
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "att_gold_candles",
    "code": "QS-GR-501",
    "department": "gallery",
    "name": "طقم شمعدان معدن دهبي 3 قطع بأطوال متدرجة",
    "brand": "قدم السعد جاليري",
    "price": null,
    "rating": 4.9,
    "reviewCount": 42,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "طقم 3 قطع",
    "description": "طقم شمعدان ديكور معدن مطلي باللون الذهبي اللامع مكوّن من 3 قطع بأطوال متدرجة وقاعدة دائرية ثابتة لإضافة لمسة فاخرة للنيش والسفرة والكونسول.",
    "warranty": "ضمان الاستبدال والفحص من معرض قدم السعد",
    "variants": [
      "طقم 3 قطع (ذهبي)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-501"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "عدد القطع",
        "value": "3 شمعدانات بأطوال متدرجة"
      },
      {
        "label": "الخامة",
        "value": "معدن مطلي ذهبي مقاوم للتقشير"
      },
      {
        "label": "الاستخدام",
        "value": "ديكور سفرة ونيش وكونسول"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/src/assets/images/gold_candle_holders_set_1796225350056.jpg",
      "alt": "طقم شمعدان معدن دهبي 3 قطع بأطوال متدرجة كود QS-GR-501",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "att_crystal_khoshaf",
    "code": "QS-NS-201",
    "department": "nish",
    "name": "طقم خشاف وتقديم فاكهة كريستال بأرجل (7 قطع)",
    "brand": "قدم السعد للنيش",
    "price": null,
    "rating": 4.9,
    "reviewCount": 42,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "كريستال فاخر",
    "description": "طقم خشاف وتقديم فاكهة وحلويات من الكريستال الشفاف المنقوش بنقشة بارزة وأرجل أنيقة، يتكون من بولة كبيرة رئيسية مع 6 بولات تقديم صغيرة للنيش والضيافة.",
    "warranty": "ضمان الاستبدال والفحص من معرض قدم السعد",
    "variants": [
      "طقم 7 قطع (بولة كبيرة + 6 بولات)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-201"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "عدد القطع",
        "value": "7 قطع (بولة فاكهة + 6 بولات خشاف)"
      },
      {
        "label": "الخامة",
        "value": "كريستال شفاف سميك منقوش"
      },
      {
        "label": "التصميم",
        "value": "بأرجل ثابتة للتقديم الفاخر والنيش"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/src/assets/images/crystal_footed_khoshaf_set_1796225351143.jpg",
      "alt": "طقم خشاف وتقديم فاكهة كريستال بأرجل (7 قطع) كود QS-NS-201",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "att_arshia_mixer",
    "code": "QS-EL-1001",
    "department": "small-appliances",
    "name": "مضرب بيض وعجان أرشيا Arshia 600 وات بوعاء ستانلس — AS2021-4010",
    "brand": "Arshia — أرشيا",
    "price": null,
    "rating": 4.9,
    "reviewCount": 42,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "600 وات · 5 سرعات",
    "description": "عجان ومضرب بيض كهربائي أرشيا Arshia موديل AS2021-4010 بقدرة 600 وات و5 سرعات مع وعاء ستانلس ستيل وحامل ثابت وقابل للفصل للاستخدام اليدوي.",
    "warranty": "ضمان الاستبدال والفحص من معرض قدم السعد",
    "variants": [
      "فضي × أسود — 600 وات"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1001"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "الموديل",
        "value": "Arshia AS2021-4010"
      },
      {
        "label": "القدرة الكهربائية",
        "value": "600 وات — 5 سرعات"
      },
      {
        "label": "الوعاء",
        "value": "وعاء ستانلس ستيل مع قاعدة تثبيت"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/src/assets/images/arshia_stand_mixer_600w_1796225353450.jpg",
      "alt": "مضرب بيض وعجان أرشيا Arshia 600 وات بوعاء ستانلس — AS2021-4010 كود QS-EL-1001",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_7t8e441jhibz",
    "code": "QS-NS-202",
    "department": "nish",
    "name": "ترمس نيش",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "ترمس نيش من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-202 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-202"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_7t8e441jhibz.webp",
      "alt": "ترمس نيش كود QS-NS-202",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_rnijyqq7a3jf",
    "code": "QS-EL-1002",
    "department": "small-appliances",
    "name": "غلاي استيل 2 لتر",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "غلاي استيل 2 لتر من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1002 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1002"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_rnijyqq7a3jf.webp",
      "alt": "غلاي استيل 2 لتر كود QS-EL-1002",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_u7ics42gukqf",
    "code": "QS-CR-401",
    "department": "ceramics",
    "name": "مج قهوة بالطبق",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "مج قهوة بالطبق من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-401 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-401"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_u7ics42gukqf.webp",
      "alt": "مج قهوة بالطبق كود QS-CR-401",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_f53tuifw8tqf",
    "code": "QS-KS-101",
    "department": "kitchen-sets",
    "name": "طقم صواني كيك اشكال",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم صواني كيك اشكال من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-101 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-101"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_f53tuifw8tqf.webp",
      "alt": "طقم صواني كيك اشكال كود QS-KS-101",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_o5gsl7fg3574",
    "code": "QS-NS-203",
    "department": "nish",
    "name": "طقم كاس 6 ق مستورد",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم كاس 6 ق مستورد من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-203 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-203"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_o5gsl7fg3574.webp",
      "alt": "طقم كاس 6 ق مستورد كود QS-NS-203",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_za6vpzhhtn63",
    "code": "QS-CR-402",
    "department": "ceramics",
    "name": "مج بورسلين يد قلب",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "مج بورسلين يد قلب من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-402 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-402"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_za6vpzhhtn63.webp",
      "alt": "مج بورسلين يد قلب كود QS-CR-402",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_bt6v2svw5gwp",
    "code": "QS-EL-1003",
    "department": "small-appliances",
    "name": "ولاعه يو اس بي شحن",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "ولاعه يو اس بي شحن من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1003 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1003"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_bt6v2svw5gwp.webp",
      "alt": "ولاعه يو اس بي شحن كود QS-EL-1003",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_qj37rw4wxhux",
    "code": "QS-EL-1004",
    "department": "small-appliances",
    "name": "مضرب نسكافيه مستورد",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "مضرب نسكافيه مستورد من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1004 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1004"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_qj37rw4wxhux.webp",
      "alt": "مضرب نسكافيه مستورد كود QS-EL-1004",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_byuhbdedo1sy",
    "code": "QS-KS-102",
    "department": "kitchen-sets",
    "name": "مقلاية كريب جرانيت مقاس 32 مستوردة",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "مقلاية كريب جرانيت مقاس 32 مستوردة من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-102 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-102"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_byuhbdedo1sy.webp",
      "alt": "مقلاية كريب جرانيت مقاس 32 مستوردة كود QS-KS-102",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_em3obgp6r1ag",
    "code": "QS-NS-204",
    "department": "nish",
    "name": "طقم صواني استيل ليزر 2 قطعه مرايا",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم صواني استيل ليزر 2 قطعه مرايا من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-204 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-204"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_em3obgp6r1ag.webp",
      "alt": "طقم صواني استيل ليزر 2 قطعه مرايا كود QS-NS-204",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ohj1t2p3pv0v",
    "code": "QS-GR-502",
    "department": "gallery",
    "name": "مقسمة اكليرك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "مقسمة اكليرك من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-502 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-502"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ohj1t2p3pv0v.webp",
      "alt": "مقسمة اكليرك كود QS-GR-502",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_cpz9ta8tsp7s",
    "code": "QS-KT-801",
    "department": "kitchen-tools",
    "name": "طقم توزيع سيلكلون 7 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم توزيع سيلكلون 7 قطعه من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-801 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-801"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_cpz9ta8tsp7s.webp",
      "alt": "طقم توزيع سيلكلون 7 قطعه كود QS-KT-801",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_6jqrdqcbm6c5",
    "code": "QS-KS-103",
    "department": "kitchen-sets",
    "name": "صنية فطار برجل لوكس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "صنية فطار برجل لوكس من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-103 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-103"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_6jqrdqcbm6c5.webp",
      "alt": "صنية فطار برجل لوكس كود QS-KS-103",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_rk60kafikenk",
    "code": "QS-PL-701",
    "department": "plastics",
    "name": "طقم ثلاجه دائري اكليرك مستورد",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم ثلاجه دائري اكليرك مستورد من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-701 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-701"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_rk60kafikenk.webp",
      "alt": "طقم ثلاجه دائري اكليرك مستورد كود QS-PL-701",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_au2dvup8y1xq",
    "code": "QS-MD-901",
    "department": "metals",
    "name": "ميزان 10 كيلو مستوردة",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "ميزان 10 كيلو مستوردة من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-901 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-901"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_au2dvup8y1xq.webp",
      "alt": "ميزان 10 كيلو مستوردة كود QS-MD-901",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_g5dt2wl3w9v3",
    "code": "QS-EL-1005",
    "department": "small-appliances",
    "name": "هاند بلندر ارشا 4 ق",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "هاند بلندر ارشا 4 ق من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1005 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1005"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_g5dt2wl3w9v3.webp",
      "alt": "هاند بلندر ارشا 4 ق كود QS-EL-1005",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_4dh579y0b1v3",
    "code": "QS-MD-902",
    "department": "metals",
    "name": "طقم عجان استيل 3 قطعه مستورد",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم عجان استيل 3 قطعه مستورد من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-902 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-902"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_4dh579y0b1v3.webp",
      "alt": "طقم عجان استيل 3 قطعه مستورد كود QS-MD-902",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_t5ag1jbf24tp",
    "code": "QS-MD-903",
    "department": "metals",
    "name": "قطاعه استيل 304",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "قطاعه استيل 304 من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-903 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-903"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_t5ag1jbf24tp.webp",
      "alt": "قطاعه استيل 304 كود QS-MD-903",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_cdbpc2we9kat",
    "code": "QS-KS-104",
    "department": "kitchen-sets",
    "name": "طقم تيفال 9 ق بيتوني",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم تيفال 9 ق بيتوني من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-104 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-104"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_cdbpc2we9kat.webp",
      "alt": "طقم تيفال 9 ق بيتوني كود QS-KS-104",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_1q2e3wca7cp5",
    "code": "QS-KS-105",
    "department": "kitchen-sets",
    "name": "طقم جرانيت 11 ق",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.9,
    "reviewCount": 38,
    "inStock": true,
    "isBestseller": true,
    "shortTag": "سعر معلن",
    "description": "طقم جرانيت 11 ق من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-105 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-105"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_1q2e3wca7cp5.webp",
      "alt": "طقم جرانيت 11 ق كود QS-KS-105",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_3c4vyx77de19",
    "code": "QS-KT-802",
    "department": "kitchen-tools",
    "name": "قطاعه خضراوات ومبشره 22 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": true,
    "description": "قطاعه خضراوات ومبشره 22 قطعه من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-802 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-802"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_3c4vyx77de19.webp",
      "alt": "قطاعه خضراوات ومبشره 22 قطعه كود QS-KT-802",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_zbuyztac0gi1",
    "code": "QS-CR-403",
    "department": "ceramics",
    "name": "طقم فازات الدوناتس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": true,
    "description": "طقم فازات الدوناتس من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-403 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-403"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_zbuyztac0gi1.webp",
      "alt": "طقم فازات الدوناتس كود QS-CR-403",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_giqemvbhan7s",
    "code": "QS-PL-702",
    "department": "plastics",
    "name": "مناديل مزيله للدهون",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مناديل مزيله للدهون من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-702 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-702"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_giqemvbhan7s.webp",
      "alt": "مناديل مزيله للدهون كود QS-PL-702",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_8ubvqdfvldon",
    "code": "QS-MD-904",
    "department": "metals",
    "name": "مصفاه استيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مصفاه استيل من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-904 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-904"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_8ubvqdfvldon.webp",
      "alt": "مصفاه استيل كود QS-MD-904",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_op24sihaoes6",
    "code": "QS-MD-905",
    "department": "metals",
    "name": "طقم بوله استيل3 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم بوله استيل3 قطعه من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-905 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-905"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_op24sihaoes6.webp",
      "alt": "طقم بوله استيل3 قطعه كود QS-MD-905",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_2g1svdvorh40",
    "code": "QS-KT-803",
    "department": "kitchen-tools",
    "name": "قوالب كيك وايس كريم سيلكون",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قوالب كيك وايس كريم سيلكون من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-803 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-803"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_2g1svdvorh40.webp",
      "alt": "قوالب كيك وايس كريم سيلكون كود QS-KT-803",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_9a2qxpijz07o",
    "code": "QS-GL-301",
    "department": "glassware",
    "name": "زجاجه مياه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "زجاجه مياه من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-301 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-301"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_9a2qxpijz07o.webp",
      "alt": "زجاجه مياه كود QS-GL-301",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_yj7p8trwyxlg",
    "code": "QS-KT-804",
    "department": "kitchen-tools",
    "name": "جوانتي حراري",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "جوانتي حراري من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-804 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-804"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_yj7p8trwyxlg.webp",
      "alt": "جوانتي حراري كود QS-KT-804",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_a8m5hp4oomli",
    "code": "QS-KS-106",
    "department": "kitchen-sets",
    "name": "صنيه تقديم",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "صنيه تقديم من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-106 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-106"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_a8m5hp4oomli.webp",
      "alt": "صنيه تقديم كود QS-KS-106",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_93050cz8eqpm",
    "code": "QS-MD-906",
    "department": "metals",
    "name": "طقم مبشره + صفايه+بوله استيل3*1",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم مبشره + صفايه+بوله استيل3*1 من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-906 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-906"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_93050cz8eqpm.webp",
      "alt": "طقم مبشره + صفايه+بوله استيل3*1 كود QS-MD-906",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_292wscczilvu",
    "code": "QS-MD-907",
    "department": "metals",
    "name": "مسن سكاكين",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مسن سكاكين من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-907 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-907"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_292wscczilvu.webp",
      "alt": "مسن سكاكين كود QS-MD-907",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_fc9h9dl8m6tb",
    "code": "QS-KT-805",
    "department": "kitchen-tools",
    "name": "معلقه ايس كريم (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "معلقه ايس كريم (موديل 1) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-805 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-805"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_fc9h9dl8m6tb.webp",
      "alt": "معلقه ايس كريم (موديل 1) كود QS-KT-805",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ze4iuen3exx5",
    "code": "QS-KT-806",
    "department": "kitchen-tools",
    "name": "قمع كريمه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قمع كريمه من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-806 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-806"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ze4iuen3exx5.webp",
      "alt": "قمع كريمه كود QS-KT-806",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_gv98n4zdb3sb",
    "code": "QS-KT-807",
    "department": "kitchen-tools",
    "name": "مريله مطبخ",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مريله مطبخ من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-807 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-807"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_gv98n4zdb3sb.webp",
      "alt": "مريله مطبخ كود QS-KT-807",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_irgqpszc1bak",
    "code": "QS-GL-302",
    "department": "glassware",
    "name": "مج ايس كوفي (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مج ايس كوفي (موديل 1) من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-302 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-302"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_irgqpszc1bak.webp",
      "alt": "مج ايس كوفي (موديل 1) كود QS-GL-302",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_qbsfz8dxsm9e",
    "code": "QS-KS-107",
    "department": "kitchen-sets",
    "name": "قلايه كريب",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قلايه كريب من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-107 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-107"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_qbsfz8dxsm9e.webp",
      "alt": "قلايه كريب كود QS-KS-107",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_n3mdtaf5wd8f",
    "code": "QS-PL-703",
    "department": "plastics",
    "name": "طقم شاليموه فراشه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم شاليموه فراشه من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-703 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-703"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_n3mdtaf5wd8f.webp",
      "alt": "طقم شاليموه فراشه كود QS-PL-703",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_e1fd2wwfqyf3",
    "code": "QS-GL-303",
    "department": "glassware",
    "name": "طقم شاليموه زجاج 4 قطعه + فرشه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم شاليموه زجاج 4 قطعه + فرشه من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-303 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-303"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_e1fd2wwfqyf3.webp",
      "alt": "طقم شاليموه زجاج 4 قطعه + فرشه كود QS-GL-303",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_hu90a3d5q6od",
    "code": "QS-KT-808",
    "department": "kitchen-tools",
    "name": "قوالب كيك سيلكون اشكال مختلفه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قوالب كيك سيلكون اشكال مختلفه من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-808 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-808"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_hu90a3d5q6od.webp",
      "alt": "قوالب كيك سيلكون اشكال مختلفه كود QS-KT-808",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_svr23ndcxay3",
    "code": "QS-PL-704",
    "department": "plastics",
    "name": "بخاخ مزيل دهون",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "بخاخ مزيل دهون من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-704 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-704"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_svr23ndcxay3.webp",
      "alt": "بخاخ مزيل دهون كود QS-PL-704",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_v2h5k46z166b",
    "code": "QS-EL-1006",
    "department": "small-appliances",
    "name": "ماكينه فشار بدون زيت",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ماكينه فشار بدون زيت من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1006 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1006"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_v2h5k46z166b.webp",
      "alt": "ماكينه فشار بدون زيت كود QS-EL-1006",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_u1bptozkbvkb",
    "code": "QS-KT-809",
    "department": "kitchen-tools",
    "name": "طقم معالق خشب (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم معالق خشب (موديل 1) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-809 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-809"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_u1bptozkbvkb.webp",
      "alt": "طقم معالق خشب (موديل 1) كود QS-KT-809",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_s4rh8x3t5jbz",
    "code": "QS-KT-810",
    "department": "kitchen-tools",
    "name": "مفرش مخبوزات سيلكون",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مفرش مخبوزات سيلكون من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-810 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-810"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_s4rh8x3t5jbz.webp",
      "alt": "مفرش مخبوزات سيلكون كود QS-KT-810",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_7wxxm73p1wuz",
    "code": "QS-NS-205",
    "department": "nish",
    "name": "سكريه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "سكريه من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-205 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-205"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_7wxxm73p1wuz.webp",
      "alt": "سكريه كود QS-NS-205",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_hxtrw11mho0m",
    "code": "QS-PL-705",
    "department": "plastics",
    "name": "منظم لادوات التنظيف",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "منظم لادوات التنظيف من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-705 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-705"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_hxtrw11mho0m.webp",
      "alt": "منظم لادوات التنظيف كود QS-PL-705",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_38aoqkp2exzj",
    "code": "QS-KT-811",
    "department": "kitchen-tools",
    "name": "حامل سخن سيلكون (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "حامل سخن سيلكون (موديل 1) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-811 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-811"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_38aoqkp2exzj.webp",
      "alt": "حامل سخن سيلكون (موديل 1) كود QS-KT-811",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_daay1tir2b6m",
    "code": "QS-KT-812",
    "department": "kitchen-tools",
    "name": "هراسه توم",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "هراسه توم من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-812 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-812"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_daay1tir2b6m.webp",
      "alt": "هراسه توم كود QS-KT-812",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_4q29wcklbc2p",
    "code": "QS-KT-813",
    "department": "kitchen-tools",
    "name": "قطاعه بطاطس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قطاعه بطاطس من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-813 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-813"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_4q29wcklbc2p.webp",
      "alt": "قطاعه بطاطس كود QS-KT-813",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ghloolyy1cqy",
    "code": "QS-PL-706",
    "department": "plastics",
    "name": "شنطه لغسيل الاحذيه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شنطه لغسيل الاحذيه من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-706 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-706"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ghloolyy1cqy.webp",
      "alt": "شنطه لغسيل الاحذيه كود QS-PL-706",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_aqkivljnexy6",
    "code": "QS-KT-814",
    "department": "kitchen-tools",
    "name": "جوانتي سيلكون للغسيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "جوانتي سيلكون للغسيل من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-814 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-814"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_aqkivljnexy6.webp",
      "alt": "جوانتي سيلكون للغسيل كود QS-KT-814",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_tg18wfom3eyr",
    "code": "QS-KT-815",
    "department": "kitchen-tools",
    "name": "فوطه مطبخ",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "فوطه مطبخ من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-815 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-815"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_tg18wfom3eyr.webp",
      "alt": "فوطه مطبخ كود QS-KT-815",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ieur6wq8aiz9",
    "code": "QS-PL-707",
    "department": "plastics",
    "name": "حامل كيك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "حامل كيك من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-707 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-707"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ieur6wq8aiz9.webp",
      "alt": "حامل كيك كود QS-PL-707",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_5nuzog1dj8x2",
    "code": "QS-MD-908",
    "department": "metals",
    "name": "بوله استيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "بوله استيل من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-908 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-908"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_5nuzog1dj8x2.webp",
      "alt": "بوله استيل كود QS-MD-908",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_mnkvf88j6128",
    "code": "QS-PL-708",
    "department": "plastics",
    "name": "بلانشة تقطيع بلاستيك صحي",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "بلانشة تقطيع بلاستيك صحي من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-708 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-708"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_mnkvf88j6128.webp",
      "alt": "بلانشة تقطيع بلاستيك صحي كود QS-PL-708",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_n1jfuxkvgoqp",
    "code": "QS-GR-503",
    "department": "gallery",
    "name": "رول بديل رخام",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "رول بديل رخام من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-503 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-503"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_n1jfuxkvgoqp.webp",
      "alt": "رول بديل رخام كود QS-GR-503",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_43nbegrztvus",
    "code": "QS-PL-709",
    "department": "plastics",
    "name": "لازق دابل فيس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "لازق دابل فيس من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-709 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-709"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_43nbegrztvus.webp",
      "alt": "لازق دابل فيس كود QS-PL-709",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_bg2zqyejiq81",
    "code": "QS-KT-816",
    "department": "kitchen-tools",
    "name": "قالب كب كيك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قالب كب كيك من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-816 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-816"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_bg2zqyejiq81.webp",
      "alt": "قالب كب كيك كود QS-KT-816",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_kqq3qtlz0d2i",
    "code": "QS-PL-710",
    "department": "plastics",
    "name": "منظم",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "منظم من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-710 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-710"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_kqq3qtlz0d2i.webp",
      "alt": "منظم كود QS-PL-710",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_qovx2p08ax3a",
    "code": "QS-KT-817",
    "department": "kitchen-tools",
    "name": "هراسه بطاطس (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "هراسه بطاطس (موديل 1) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-817 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-817"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_qovx2p08ax3a.webp",
      "alt": "هراسه بطاطس (موديل 1) كود QS-KT-817",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_j9zpgv46wna2",
    "code": "QS-MD-909",
    "department": "metals",
    "name": "مقص لحوم",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مقص لحوم من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-909 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-909"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_j9zpgv46wna2.webp",
      "alt": "مقص لحوم كود QS-MD-909",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_rdk33brj6irk",
    "code": "QS-KT-818",
    "department": "kitchen-tools",
    "name": "معلقه ايس كريم (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "معلقه ايس كريم (موديل 2) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-818 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-818"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_rdk33brj6irk.webp",
      "alt": "معلقه ايس كريم (موديل 2) كود QS-KT-818",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_p7clgdzb401y",
    "code": "QS-KT-819",
    "department": "kitchen-tools",
    "name": "هراسه بطاطس (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "هراسه بطاطس (موديل 2) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-819 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-819"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_p7clgdzb401y.webp",
      "alt": "هراسه بطاطس (موديل 2) كود QS-KT-819",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_rq7rg150pmfm",
    "code": "QS-PL-711",
    "department": "plastics",
    "name": "مساحه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مساحه من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-711 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-711"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_rq7rg150pmfm.webp",
      "alt": "مساحه كود QS-PL-711",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_17ozws2kzpfb",
    "code": "QS-EL-1007",
    "department": "small-appliances",
    "name": "سخان كهرباء",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "سخان كهرباء من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1007 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1007"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_17ozws2kzpfb.webp",
      "alt": "سخان كهرباء كود QS-EL-1007",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_j35wgbazcyqk",
    "code": "QS-GR-504",
    "department": "gallery",
    "name": "ترابيزه اطفال",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ترابيزه اطفال من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-504 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-504"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_j35wgbazcyqk.webp",
      "alt": "ترابيزه اطفال كود QS-GR-504",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_w53splchvph1",
    "code": "QS-GR-505",
    "department": "gallery",
    "name": "مفرش تقديم",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مفرش تقديم من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-505 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-505"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_w53splchvph1.webp",
      "alt": "مفرش تقديم كود QS-GR-505",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_l689ayu8pf4w",
    "code": "QS-KT-820",
    "department": "kitchen-tools",
    "name": "فرشه سيلكون",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "فرشه سيلكون من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-820 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-820"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_l689ayu8pf4w.webp",
      "alt": "فرشه سيلكون كود QS-KT-820",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_3uh3b61x4of0",
    "code": "QS-EL-1008",
    "department": "small-appliances",
    "name": "ميزان ديجيتال",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ميزان ديجيتال من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1008 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1008"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_3uh3b61x4of0.webp",
      "alt": "ميزان ديجيتال كود QS-EL-1008",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_opshqd6dnlwq",
    "code": "QS-KT-821",
    "department": "kitchen-tools",
    "name": "شياله بطاطس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شياله بطاطس من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-821 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-821"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_opshqd6dnlwq.webp",
      "alt": "شياله بطاطس كود QS-KT-821",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_35obl6c4dpym",
    "code": "QS-KT-822",
    "department": "kitchen-tools",
    "name": "كبه يدويه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "كبه يدويه من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-822 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-822"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_35obl6c4dpym.webp",
      "alt": "كبه يدويه كود QS-KT-822",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_p8mf6cyqfquk",
    "code": "QS-KT-823",
    "department": "kitchen-tools",
    "name": "طقم فوط مطبخ",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم فوط مطبخ من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-823 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-823"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_p8mf6cyqfquk.webp",
      "alt": "طقم فوط مطبخ كود QS-KT-823",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_qldn5x4an12t",
    "code": "QS-KT-824",
    "department": "kitchen-tools",
    "name": "قطاعه بيتزا",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قطاعه بيتزا من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-824 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-824"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_qldn5x4an12t.webp",
      "alt": "قطاعه بيتزا كود QS-KT-824",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_72p0bb1vvb3k",
    "code": "QS-MD-910",
    "department": "metals",
    "name": "مصفاه بالطبق",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مصفاه بالطبق من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-910 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-910"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_72p0bb1vvb3k.webp",
      "alt": "مصفاه بالطبق كود QS-MD-910",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ggjy5w65t6yc",
    "code": "QS-KS-108",
    "department": "kitchen-sets",
    "name": "طقم صواني كلبس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم صواني كلبس من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-108 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-108"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ggjy5w65t6yc.webp",
      "alt": "طقم صواني كلبس كود QS-KS-108",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_cvto1u31z3mh",
    "code": "QS-NS-206",
    "department": "nish",
    "name": "طقم صواني تقديم استيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم صواني تقديم استيل من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-206 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-206"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_cvto1u31z3mh.webp",
      "alt": "طقم صواني تقديم استيل كود QS-NS-206",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_kukp8dvoqa1z",
    "code": "QS-KT-825",
    "department": "kitchen-tools",
    "name": "قشاره بطاطس (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قشاره بطاطس (موديل 1) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-825 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-825"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_kukp8dvoqa1z.webp",
      "alt": "قشاره بطاطس (موديل 1) كود QS-KT-825",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ddq45g8nvadq",
    "code": "QS-KT-826",
    "department": "kitchen-tools",
    "name": "قشاره بطاطس (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قشاره بطاطس (موديل 2) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-826 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-826"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ddq45g8nvadq.webp",
      "alt": "قشاره بطاطس (موديل 2) كود QS-KT-826",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_jpbeb1ozns48",
    "code": "QS-KT-827",
    "department": "kitchen-tools",
    "name": "مضرب بيض سيلكون",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مضرب بيض سيلكون من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-827 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-827"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_jpbeb1ozns48.webp",
      "alt": "مضرب بيض سيلكون كود QS-KT-827",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_z6fsylm3w75s",
    "code": "QS-KT-828",
    "department": "kitchen-tools",
    "name": "قشاره بطاطس (موديل 3)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قشاره بطاطس (موديل 3) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-828 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-828"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_z6fsylm3w75s.webp",
      "alt": "قشاره بطاطس (موديل 3) كود QS-KT-828",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_j64vl1qpamyi",
    "code": "QS-MD-911",
    "department": "metals",
    "name": "طقم بوله 4 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم بوله 4 قطعه من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-911 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-911"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_j64vl1qpamyi.webp",
      "alt": "طقم بوله 4 قطعه كود QS-MD-911",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_f2cer0bcpsr9",
    "code": "QS-MD-912",
    "department": "metals",
    "name": "مقص لوكس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مقص لوكس من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-912 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-912"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_f2cer0bcpsr9.webp",
      "alt": "مقص لوكس كود QS-MD-912",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_vcxzpn8srud0",
    "code": "QS-KT-829",
    "department": "kitchen-tools",
    "name": "طقم معالق خشب (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم معالق خشب (موديل 2) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-829 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-829"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_vcxzpn8srud0.webp",
      "alt": "طقم معالق خشب (موديل 2) كود QS-KT-829",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_a2hvvol1ua0o",
    "code": "QS-MD-913",
    "department": "metals",
    "name": "علبه تلاجه استيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "علبه تلاجه استيل من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-913 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-913"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_a2hvvol1ua0o.webp",
      "alt": "علبه تلاجه استيل كود QS-MD-913",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_brx7ng2zqef1",
    "code": "QS-KT-830",
    "department": "kitchen-tools",
    "name": "طقم معالق خشب بحامل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم معالق خشب بحامل من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-830 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-830"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_brx7ng2zqef1.webp",
      "alt": "طقم معالق خشب بحامل كود QS-KT-830",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_q2t7ujaxh41h",
    "code": "QS-NS-207",
    "department": "nish",
    "name": "شياله كحك كريستال (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شياله كحك كريستال (موديل 1) من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-207 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-207"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_q2t7ujaxh41h.webp",
      "alt": "شياله كحك كريستال (موديل 1) كود QS-NS-207",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_zbymmxbrrekj",
    "code": "QS-GR-506",
    "department": "gallery",
    "name": "منظم ميكب (موديل 1)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "منظم ميكب (موديل 1) من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-506 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-506"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_zbymmxbrrekj.webp",
      "alt": "منظم ميكب (موديل 1) كود QS-GR-506",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_r1qx8rnkvzew",
    "code": "QS-PL-712",
    "department": "plastics",
    "name": "شماعه هوك لازق",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شماعه هوك لازق من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-712 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-712"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_r1qx8rnkvzew.webp",
      "alt": "شماعه هوك لازق كود QS-PL-712",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_o234042yr061",
    "code": "QS-KT-831",
    "department": "kitchen-tools",
    "name": "قالب معمول",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قالب معمول من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-831 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-831"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_o234042yr061.webp",
      "alt": "قالب معمول كود QS-KT-831",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_zu7q4w0brbno",
    "code": "QS-KT-832",
    "department": "kitchen-tools",
    "name": "حامل سخن سيلكون (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "حامل سخن سيلكون (موديل 2) من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-832 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-832"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_zu7q4w0brbno.webp",
      "alt": "حامل سخن سيلكون (موديل 2) كود QS-KT-832",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_yt4bc2lofgta",
    "code": "QS-CR-404",
    "department": "ceramics",
    "name": "مج بورسلين",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مج بورسلين من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-404 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-404"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_yt4bc2lofgta.webp",
      "alt": "مج بورسلين كود QS-CR-404",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_0ufjxd692i1l",
    "code": "QS-MD-914",
    "department": "metals",
    "name": "سكينه يد خشب",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "سكينه يد خشب من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-914 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-914"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_0ufjxd692i1l.webp",
      "alt": "سكينه يد خشب كود QS-MD-914",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_1165hzxc3rpy",
    "code": "QS-MD-915",
    "department": "metals",
    "name": "طقم سكاكين مطبخ",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم سكاكين مطبخ من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-915 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-915"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_1165hzxc3rpy.webp",
      "alt": "طقم سكاكين مطبخ كود QS-MD-915",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_lgd0xqwnj46i",
    "code": "QS-PL-713",
    "department": "plastics",
    "name": "طقم شاليموه بلاستك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم شاليموه بلاستك من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-713 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-713"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_lgd0xqwnj46i.webp",
      "alt": "طقم شاليموه بلاستك كود QS-PL-713",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_jpg1x7e7z32s",
    "code": "QS-KT-833",
    "department": "kitchen-tools",
    "name": "معلقة خشب طبيعي للمطبخ",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "معلقة خشب طبيعي للمطبخ من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-833 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-833"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_jpg1x7e7z32s.webp",
      "alt": "معلقة خشب طبيعي للمطبخ كود QS-KT-833",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_cydya4cvauk3",
    "code": "QS-KT-834",
    "department": "kitchen-tools",
    "name": "حامل سخن حصيره",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "حامل سخن حصيره من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-834 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-834"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_cydya4cvauk3.webp",
      "alt": "حامل سخن حصيره كود QS-KT-834",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_t6wpd79j27ew",
    "code": "QS-PL-714",
    "department": "plastics",
    "name": "شماعه هوك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شماعه هوك من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-714 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-714"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_t6wpd79j27ew.webp",
      "alt": "شماعه هوك كود QS-PL-714",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_9tx4p7uc0foy",
    "code": "QS-MD-916",
    "department": "metals",
    "name": "طقم صفايه استيل 3 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم صفايه استيل 3 قطعه من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-916 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-916"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_9tx4p7uc0foy.webp",
      "alt": "طقم صفايه استيل 3 قطعه كود QS-MD-916",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_czaptk5yystl",
    "code": "QS-MD-917",
    "department": "metals",
    "name": "طقم شاليموه استيل 4 قطع+فرشه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم شاليموه استيل 4 قطع+فرشه من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-917 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-917"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_czaptk5yystl.webp",
      "alt": "طقم شاليموه استيل 4 قطع+فرشه كود QS-MD-917",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_iiufcaxiz2oq",
    "code": "QS-PL-715",
    "department": "plastics",
    "name": "عليقه مطبخ لازقه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "عليقه مطبخ لازقه من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-715 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-715"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_iiufcaxiz2oq.webp",
      "alt": "عليقه مطبخ لازقه كود QS-PL-715",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_u6ywhdbvpz4o",
    "code": "QS-PL-716",
    "department": "plastics",
    "name": "ايس لولي",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ايس لولي من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-716 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-716"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_u6ywhdbvpz4o.webp",
      "alt": "ايس لولي كود QS-PL-716",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_yuag5us27ft4",
    "code": "QS-GL-304",
    "department": "glassware",
    "name": "مج good morning",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مج good morning من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-304 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-304"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_yuag5us27ft4.webp",
      "alt": "مج good morning كود QS-GL-304",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_co2akrx765xw",
    "code": "QS-GL-305",
    "department": "glassware",
    "name": "مج ايس كوفي (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مج ايس كوفي (موديل 2) من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-305 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-305"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_co2akrx765xw.webp",
      "alt": "مج ايس كوفي (موديل 2) كود QS-GL-305",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_768t4mosivak",
    "code": "QS-PL-717",
    "department": "plastics",
    "name": "مشابك بلاستيك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مشابك بلاستيك من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-717 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-717"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_768t4mosivak.webp",
      "alt": "مشابك بلاستيك كود QS-PL-717",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_lojhvtimqfnx",
    "code": "QS-GL-306",
    "department": "glassware",
    "name": "مج ايس كوفي (موديل 3)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مج ايس كوفي (موديل 3) من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-306 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-306"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_lojhvtimqfnx.webp",
      "alt": "مج ايس كوفي (موديل 3) كود QS-GL-306",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_wyl7bktcj83h",
    "code": "QS-EL-1009",
    "department": "small-appliances",
    "name": "مضرب نسكافيه كهربائي",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مضرب نسكافيه كهربائي من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1009 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1009"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_wyl7bktcj83h.webp",
      "alt": "مضرب نسكافيه كهربائي كود QS-EL-1009",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_b14vv8vr35l0",
    "code": "QS-GR-507",
    "department": "gallery",
    "name": "منظم ميكب (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "منظم ميكب (موديل 2) من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-507 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-507"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_b14vv8vr35l0.webp",
      "alt": "منظم ميكب (موديل 2) كود QS-GR-507",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_k2ig7r1881w5",
    "code": "QS-GL-307",
    "department": "glassware",
    "name": "بخاخ زيت",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "بخاخ زيت من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-307 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-307"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_k2ig7r1881w5.webp",
      "alt": "بخاخ زيت كود QS-GL-307",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_1ve89ua266k5",
    "code": "QS-EL-1010",
    "department": "small-appliances",
    "name": "راديو مودرن كلاسيك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "راديو مودرن كلاسيك من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1010 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1010"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_1ve89ua266k5.webp",
      "alt": "راديو مودرن كلاسيك كود QS-EL-1010",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_emvt8p9mzagh",
    "code": "QS-EL-1011",
    "department": "small-appliances",
    "name": "راديو",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "راديو من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1011 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1011"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_emvt8p9mzagh.webp",
      "alt": "راديو كود QS-EL-1011",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_j7btrajxytg9",
    "code": "QS-GL-308",
    "department": "glassware",
    "name": "مج ستاربكس حراري",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مج ستاربكس حراري من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-308 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-308"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_j7btrajxytg9.webp",
      "alt": "مج ستاربكس حراري كود QS-GL-308",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_21budldhpbz2",
    "code": "QS-MD-918",
    "department": "metals",
    "name": "شاكوش بوفتيك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شاكوش بوفتيك من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-918 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-918"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_21budldhpbz2.webp",
      "alt": "شاكوش بوفتيك كود QS-MD-918",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_768ovutxtjfm",
    "code": "QS-GR-508",
    "department": "gallery",
    "name": "منظم اكسسورات",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "منظم اكسسورات من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-508 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-508"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_768ovutxtjfm.webp",
      "alt": "منظم اكسسورات كود QS-GR-508",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_i9elzie9hvvk",
    "code": "QS-MD-919",
    "department": "metals",
    "name": "قطاعه استيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قطاعه استيل من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-919 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-919"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_i9elzie9hvvk.webp",
      "alt": "قطاعه استيل كود QS-MD-919",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_efxhpuwadjm6",
    "code": "QS-CR-405",
    "department": "ceramics",
    "name": "طقم تلاجه بورسلين",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم تلاجه بورسلين من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-405 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-405"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_efxhpuwadjm6.webp",
      "alt": "طقم تلاجه بورسلين كود QS-CR-405",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_joyx1owww3vs",
    "code": "QS-PL-718",
    "department": "plastics",
    "name": "فرشه شيش",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "فرشه شيش من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-718 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-718"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_joyx1owww3vs.webp",
      "alt": "فرشه شيش كود QS-PL-718",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_5nogktne8z11",
    "code": "QS-GL-309",
    "department": "glassware",
    "name": "مج ايس كوفي (موديل 4)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مج ايس كوفي (موديل 4) من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-309 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-309"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_5nogktne8z11.webp",
      "alt": "مج ايس كوفي (موديل 4) كود QS-GL-309",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_bk6y37uf1s82",
    "code": "QS-KT-835",
    "department": "kitchen-tools",
    "name": "جوانتي مواعين كوع",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "جوانتي مواعين كوع من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-835 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-835"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_bk6y37uf1s82.webp",
      "alt": "جوانتي مواعين كوع كود QS-KT-835",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_dsq1mpq0r564",
    "code": "QS-EL-1012",
    "department": "small-appliances",
    "name": "ولاعه يو اس بي كبريت",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ولاعه يو اس بي كبريت من تشكيلة قسم رفايع كهرباء في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-EL-1012 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-EL-1012"
      },
      {
        "label": "القسم",
        "value": "رفايع كهرباء"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_dsq1mpq0r564.webp",
      "alt": "ولاعه يو اس بي كبريت كود QS-EL-1012",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_1tke1nq8x6ub",
    "code": "QS-KT-836",
    "department": "kitchen-tools",
    "name": "شاكوش بوفتيك خشب",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شاكوش بوفتيك خشب من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-836 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-836"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_1tke1nq8x6ub.webp",
      "alt": "شاكوش بوفتيك خشب كود QS-KT-836",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_6eyftkvvilw4",
    "code": "QS-KT-837",
    "department": "kitchen-tools",
    "name": "فوطه مطبخ ٦*١ قطن",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "فوطه مطبخ ٦*١ قطن من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-837 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-837"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_6eyftkvvilw4.webp",
      "alt": "فوطه مطبخ ٦*١ قطن كود QS-KT-837",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_j7whnzjn6xey",
    "code": "QS-MD-920",
    "department": "metals",
    "name": "ماسك طعام ستيل دهبي",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ماسك طعام ستيل دهبي من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-920 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-920"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_j7whnzjn6xey.webp",
      "alt": "ماسك طعام ستيل دهبي كود QS-MD-920",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_wre2d9zaqnce",
    "code": "QS-MD-921",
    "department": "metals",
    "name": "ماسك طعام استيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ماسك طعام استيل من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-921 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-921"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_wre2d9zaqnce.webp",
      "alt": "ماسك طعام استيل كود QS-MD-921",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ps70qvvfwoxa",
    "code": "QS-KT-838",
    "department": "kitchen-tools",
    "name": "ماسك طعام سيليكون",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "ماسك طعام سيليكون من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-838 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-838"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ps70qvvfwoxa.webp",
      "alt": "ماسك طعام سيليكون كود QS-KT-838",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ozlkmucsxzkp",
    "code": "QS-PL-719",
    "department": "plastics",
    "name": "مساحه باركيه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مساحه باركيه من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-719 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-719"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ozlkmucsxzkp.webp",
      "alt": "مساحه باركيه كود QS-PL-719",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_agnlf1u3nbqc",
    "code": "QS-KT-839",
    "department": "kitchen-tools",
    "name": "مفرش عجين",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مفرش عجين من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-839 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-839"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_agnlf1u3nbqc.webp",
      "alt": "مفرش عجين كود QS-KT-839",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_7up1r42jq41h",
    "code": "QS-KT-840",
    "department": "kitchen-tools",
    "name": "قطاعه طرشي",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قطاعه طرشي من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-840 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-840"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_7up1r42jq41h.webp",
      "alt": "قطاعه طرشي كود QS-KT-840",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ry56oy5ghkyl",
    "code": "QS-KT-841",
    "department": "kitchen-tools",
    "name": "قطاعه طرشي بيد",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "قطاعه طرشي بيد من تشكيلة قسم رفايع مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KT-841 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KT-841"
      },
      {
        "label": "القسم",
        "value": "رفايع مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ry56oy5ghkyl.webp",
      "alt": "قطاعه طرشي بيد كود QS-KT-841",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_21k8d7t31mij",
    "code": "QS-KS-109",
    "department": "kitchen-sets",
    "name": "طقم جرانيت نبراوي 18 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم جرانيت نبراوي 18 قطعه من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-109 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-109"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_21k8d7t31mij.webp",
      "alt": "طقم جرانيت نبراوي 18 قطعه كود QS-KS-109",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_aunyf8e5a8d0",
    "code": "QS-KS-110",
    "department": "kitchen-sets",
    "name": "طقم جرانيت 10 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم جرانيت 10 قطعه من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-110 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-110"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_aunyf8e5a8d0.webp",
      "alt": "طقم جرانيت 10 قطعه كود QS-KS-110",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_i8zn7mdyu757",
    "code": "QS-KS-111",
    "department": "kitchen-sets",
    "name": "طقم تيتانيوم جيجلي ١٣ قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم تيتانيوم جيجلي ١٣ قطعه من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-111 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-111"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_i8zn7mdyu757.webp",
      "alt": "طقم تيتانيوم جيجلي ١٣ قطعه كود QS-KS-111",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_0p48gqypwqir",
    "code": "QS-GL-310",
    "department": "glassware",
    "name": "طقم حراري بيركس فرنساوي 3 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم حراري بيركس فرنساوي 3 قطعه من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-310 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-310"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_0p48gqypwqir.webp",
      "alt": "طقم حراري بيركس فرنساوي 3 قطعه كود QS-GL-310",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_3p7l83ikxq2d",
    "code": "QS-MD-922",
    "department": "metals",
    "name": "عجان بالمقشره بالبوله",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "عجان بالمقشره بالبوله من تشكيلة قسم معادن في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-MD-922 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-MD-922"
      },
      {
        "label": "القسم",
        "value": "معادن"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_3p7l83ikxq2d.webp",
      "alt": "عجان بالمقشره بالبوله كود QS-MD-922",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_9ovgbcnoaq9z",
    "code": "QS-NS-208",
    "department": "nish",
    "name": "طقم جيلي بورسلين",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم جيلي بورسلين من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-208 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-208"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_9ovgbcnoaq9z.webp",
      "alt": "طقم جيلي بورسلين كود QS-NS-208",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_n1vf8j4by5wg",
    "code": "QS-NS-209",
    "department": "nish",
    "name": "شياله كحك بورسلين",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شياله كحك بورسلين من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-209 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-209"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_n1vf8j4by5wg.webp",
      "alt": "شياله كحك بورسلين كود QS-NS-209",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_hvuuf9x1dmrp",
    "code": "QS-CR-406",
    "department": "ceramics",
    "name": "طقم فازات دوناتس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم فازات دوناتس من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-406 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-406"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_hvuuf9x1dmrp.webp",
      "alt": "طقم فازات دوناتس كود QS-CR-406",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_hn8vtz1accc5",
    "code": "QS-CR-407",
    "department": "ceramics",
    "name": "طقم ديكور سيراميك 3 قطعه ( فازتين وطبق )",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم ديكور سيراميك 3 قطعه ( فازتين وطبق ) من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-407 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-407"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_hn8vtz1accc5.webp",
      "alt": "طقم ديكور سيراميك 3 قطعه ( فازتين وطبق ) كود QS-CR-407",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ffpm4byv8qoa",
    "code": "QS-NS-210",
    "department": "nish",
    "name": "شياله كحك كريستال (موديل 2)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "شياله كحك كريستال (موديل 2) من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-210 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-210"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ffpm4byv8qoa.webp",
      "alt": "شياله كحك كريستال (موديل 2) كود QS-NS-210",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_b1jnsfjyi394",
    "code": "QS-GL-311",
    "department": "glassware",
    "name": "طقم بقوليات زجاج بغطاء خشب/ استيل",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم بقوليات زجاج بغطاء خشب/ استيل من تشكيلة قسم زجاج في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GL-311 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GL-311"
      },
      {
        "label": "القسم",
        "value": "زجاج"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_b1jnsfjyi394.webp",
      "alt": "طقم بقوليات زجاج بغطاء خشب/ استيل كود QS-GL-311",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ark4lh40645r",
    "code": "QS-GR-509",
    "department": "gallery",
    "name": "مقسمه اكلريك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مقسمه اكلريك من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-509 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-509"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ark4lh40645r.webp",
      "alt": "مقسمه اكلريك كود QS-GR-509",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_976jj2bq3mn2",
    "code": "QS-PL-720",
    "department": "plastics",
    "name": "منظم تلاجه الوطنيه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "منظم تلاجه الوطنيه من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-720 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-720"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_976jj2bq3mn2.webp",
      "alt": "منظم تلاجه الوطنيه كود QS-PL-720",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_05tmcudkkye0",
    "code": "QS-KS-112",
    "department": "kitchen-sets",
    "name": "طقم نيوفلام كوري 11 قطعه",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم نيوفلام كوري 11 قطعه من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-112 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-112"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_05tmcudkkye0.webp",
      "alt": "طقم نيوفلام كوري 11 قطعه كود QS-KS-112",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_c006vkj1qclf",
    "code": "QS-NS-211",
    "department": "nish",
    "name": "طبق فاكهه مدهب تقديم",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طبق فاكهه مدهب تقديم من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-211 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-211"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_c006vkj1qclf.webp",
      "alt": "طبق فاكهه مدهب تقديم كود QS-NS-211",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_lt459y4clgl8",
    "code": "QS-CR-408",
    "department": "ceramics",
    "name": "علبة مناديل بورسلين",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "علبة مناديل بورسلين من تشكيلة قسم خزفيات في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-CR-408 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-CR-408"
      },
      {
        "label": "القسم",
        "value": "خزفيات"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_lt459y4clgl8.webp",
      "alt": "علبة مناديل بورسلين كود QS-CR-408",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_1u5x1693e1w1",
    "code": "QS-NS-212",
    "department": "nish",
    "name": "مقسمة بورسلين بابلز غطاء زجاج",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "مقسمة بورسلين بابلز غطاء زجاج من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-212 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-212"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_1u5x1693e1w1.webp",
      "alt": "مقسمة بورسلين بابلز غطاء زجاج كود QS-NS-212",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_ielmdxn3zht4",
    "code": "QS-PL-721",
    "department": "plastics",
    "name": "طقم توابل بلاستيك بحامل الوطنية",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم توابل بلاستيك بحامل الوطنية من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-721 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-721"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_ielmdxn3zht4.webp",
      "alt": "طقم توابل بلاستيك بحامل الوطنية كود QS-PL-721",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_napa52yshpcj",
    "code": "QS-GR-510",
    "department": "gallery",
    "name": "طقم فازات موزاييك مودرن (3 قطع)",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم فازات موزاييك مودرن (3 قطع) من تشكيلة قسم جاليري في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-GR-510 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-GR-510"
      },
      {
        "label": "القسم",
        "value": "جاليري"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_napa52yshpcj.webp",
      "alt": "طقم فازات موزاييك مودرن (3 قطع) كود QS-GR-510",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_jw7mp48ukiw6",
    "code": "QS-PL-722",
    "department": "plastics",
    "name": "حافظة كيك",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "حافظة كيك من تشكيلة قسم بلاستيك في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-PL-722 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-PL-722"
      },
      {
        "label": "القسم",
        "value": "بلاستيك"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_jw7mp48ukiw6.webp",
      "alt": "حافظة كيك كود QS-PL-722",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_v7hf9fiv9af8",
    "code": "QS-KS-113",
    "department": "kitchen-sets",
    "name": "طقم صواني خشب 2 ق لوكس",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم صواني خشب 2 ق لوكس من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-113 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-113"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_v7hf9fiv9af8.webp",
      "alt": "طقم صواني خشب 2 ق لوكس كود QS-KS-113",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_591e6so812sb",
    "code": "QS-KS-114",
    "department": "kitchen-sets",
    "name": "طقم ميلامين 38 قطعه شي ان",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم ميلامين 38 قطعه شي ان من تشكيلة قسم أطقم مطبخ في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-KS-114 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-KS-114"
      },
      {
        "label": "القسم",
        "value": "أطقم مطبخ"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_591e6so812sb.webp",
      "alt": "طقم ميلامين 38 قطعه شي ان كود QS-KS-114",
      "objectPosition": "50% 50%"
    }
  },
  {
    "id": "p_d49kj9do1swt",
    "code": "QS-NS-213",
    "department": "nish",
    "name": "طقم شوربة بالسلطانية بابلز مستورد",
    "brand": "معرض قدم السعد",
    "price": null,
    "rating": 4.8,
    "reviewCount": 24,
    "inStock": true,
    "isBestseller": false,
    "description": "طقم شوربة بالسلطانية بابلز مستورد من تشكيلة قسم نيش في معرض قدم السعد بتلا. منتج منتقى بعناية لكل عروسة وست بيت مع إمكانية تغليف الهدايا والطلب المباشر بكود المنتج QS-NS-213 عبر واتساب.",
    "warranty": "معاينة وفحص مضمون من معرض قدم السعد — تلا",
    "variants": [
      "الاختيار القياسي (متوفر بالمعرض)"
    ],
    "specs": [
      {
        "label": "كود المنتج",
        "value": "QS-NS-213"
      },
      {
        "label": "القسم",
        "value": "نيش"
      },
      {
        "label": "التوفر",
        "value": "متوفر في معرض قدم السعد — تلا"
      },
      {
        "label": "التسعير",
        "value": "خاص عبر واتساب"
      },
      {
        "label": "التوصيل",
        "value": "تُحدد القيمة عند التواصل عبر واتساب"
      }
    ],
    "image": {
      "src": "/assets/products/p_d49kj9do1swt.webp",
      "alt": "طقم شوربة بالسلطانية بابلز مستورد كود QS-NS-213",
      "objectPosition": "50% 50%"
    }
  }
];
