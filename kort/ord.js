const wordThemes = [
  {
    "da": "Frugt",
    "es": "La fruta",
    "words": [
      [
        "la naranja",
        "appelsin"
      ],
      [
        "la manzana",
        "æble"
      ],
      [
        "la pera",
        "pære"
      ],
      [
        "el plátano",
        "banan"
      ],
      [
        "la fresa",
        "jordbær"
      ],
      [
        "las uvas",
        "vindruer"
      ],
      [
        "el limón",
        "citron"
      ],
      [
        "la sandía",
        "vandmelon"
      ],
      [
        "las cerezas",
        "kirsebær"
      ],
      [
        "la piña",
        "ananas"
      ]
    ]
  },
  {
    "da": "Mad og drikke",
    "es": "La comida y la bebida",
    "words": [
      [
        "el pan",
        "brød"
      ],
      [
        "la leche",
        "mælk"
      ],
      [
        "el queso",
        "ost"
      ],
      [
        "el huevo",
        "æg"
      ],
      [
        "la zanahoria",
        "gulerod"
      ],
      [
        "el tomate",
        "tomat"
      ],
      [
        "la patata",
        "kartoffel"
      ],
      [
        "la ensalada",
        "salat"
      ],
      [
        "el arroz",
        "ris"
      ],
      [
        "el helado",
        "is"
      ]
    ]
  },
  {
    "da": "Tøj",
    "es": "La ropa",
    "words": [
      [
        "la camiseta",
        "t-shirt"
      ],
      [
        "los pantalones",
        "bukser"
      ],
      [
        "el vestido",
        "kjole"
      ],
      [
        "el abrigo",
        "frakke"
      ],
      [
        "la bufanda",
        "halstørklæde"
      ],
      [
        "los guantes",
        "handsker"
      ],
      [
        "los calcetines",
        "sokker"
      ],
      [
        "el zapato",
        "sko"
      ],
      [
        "la gorra",
        "kasket"
      ],
      [
        "el sombrero",
        "hat"
      ]
    ]
  },
  {
    "da": "Kroppen",
    "es": "El cuerpo",
    "words": [
      [
        "la mano",
        "hånd"
      ],
      [
        "el pie",
        "fod"
      ],
      [
        "la pierna",
        "ben"
      ],
      [
        "el brazo",
        "arm"
      ],
      [
        "la oreja",
        "øre"
      ],
      [
        "la nariz",
        "næse"
      ],
      [
        "el ojo",
        "øje"
      ],
      [
        "la boca",
        "mund"
      ],
      [
        "el diente",
        "tand"
      ],
      [
        "la lengua",
        "tunge"
      ]
    ]
  },
  {
    "da": "Dyrene",
    "es": "Los animales",
    "words": [
      [
        "el gato",
        "kat"
      ],
      [
        "el perro",
        "hund"
      ],
      [
        "el conejo",
        "kanin"
      ],
      [
        "el caballo",
        "hest"
      ],
      [
        "la vaca",
        "ko"
      ],
      [
        "el cerdo",
        "gris"
      ],
      [
        "la oveja",
        "får"
      ],
      [
        "el gallo",
        "hane"
      ],
      [
        "el pato",
        "and"
      ],
      [
        "el pez",
        "fisk"
      ]
    ]
  },
  {
    "da": "Hjemme",
    "es": "En casa",
    "words": [
      [
        "la casa",
        "hus"
      ],
      [
        "la puerta",
        "dør"
      ],
      [
        "la ventana",
        "vindue"
      ],
      [
        "la cama",
        "seng"
      ],
      [
        "la silla",
        "stol"
      ],
      [
        "el sofá",
        "sofa"
      ],
      [
        "el espejo",
        "spejl"
      ],
      [
        "la llave",
        "nøgle"
      ],
      [
        "la bañera",
        "badekar"
      ],
      [
        "la ducha",
        "bruser"
      ]
    ]
  },
  {
    "da": "Leg og legetøj",
    "es": "Los juguetes",
    "words": [
      [
        "la pelota",
        "bold"
      ],
      [
        "el oso de peluche",
        "bamse"
      ],
      [
        "la cometa",
        "drage"
      ],
      [
        "el globo",
        "ballon"
      ],
      [
        "el puzle",
        "puslespil"
      ],
      [
        "el yoyó",
        "yoyo"
      ],
      [
        "el patín",
        "rulleskøjte"
      ],
      [
        "el monopatín",
        "skateboard"
      ],
      [
        "el trineo",
        "kælk"
      ],
      [
        "el dado",
        "terning"
      ]
    ]
  },
  {
    "da": "Ude i naturen",
    "es": "La naturaleza",
    "words": [
      [
        "la flor",
        "blomst"
      ],
      [
        "el árbol",
        "træ"
      ],
      [
        "la hoja",
        "blad"
      ],
      [
        "la piedra",
        "sten"
      ],
      [
        "la montaña",
        "bjerg"
      ],
      [
        "la ola",
        "bølge"
      ],
      [
        "la seta",
        "svamp"
      ],
      [
        "el cactus",
        "kaktus"
      ],
      [
        "la palmera",
        "palme"
      ],
      [
        "la isla",
        "ø"
      ]
    ]
  },
  {
    "da": "Vejr og himmel",
    "es": "El tiempo y el cielo",
    "words": [
      [
        "el sol",
        "sol"
      ],
      [
        "la luna",
        "måne"
      ],
      [
        "la estrella",
        "stjerne"
      ],
      [
        "la nube",
        "sky"
      ],
      [
        "la lluvia",
        "regn"
      ],
      [
        "el arcoíris",
        "regnbue"
      ],
      [
        "el copo de nieve",
        "snefnug"
      ],
      [
        "el rayo",
        "lyn"
      ],
      [
        "la niebla",
        "tåge"
      ],
      [
        "el viento",
        "vind"
      ]
    ]
  },
  {
    "da": "På farten",
    "es": "Los transportes",
    "words": [
      [
        "el coche",
        "bil"
      ],
      [
        "el autobús",
        "bus"
      ],
      [
        "el tren",
        "tog"
      ],
      [
        "la bicicleta",
        "cykel"
      ],
      [
        "el patinete",
        "løbehjul"
      ],
      [
        "el tractor",
        "traktor"
      ],
      [
        "el avión",
        "fly"
      ],
      [
        "el helicóptero",
        "helikopter"
      ],
      [
        "el velero",
        "sejlbåd"
      ],
      [
        "la canoa",
        "kano"
      ]
    ]
  },
  {
    "da": "Farver",
    "es": "Los colores",
    "words": [
      [
        "rojo",
        "rød"
      ],
      [
        "azul",
        "blå"
      ],
      [
        "verde",
        "grøn"
      ],
      [
        "amarillo",
        "gul"
      ],
      [
        "naranja",
        "orange"
      ],
      [
        "morado",
        "lilla"
      ],
      [
        "rosa",
        "lyserød"
      ],
      [
        "marrón",
        "brun"
      ],
      [
        "negro",
        "sort"
      ],
      [
        "blanco",
        "hvid"
      ]
    ]
  },
  {
    "da": "Tal fra 1 til 10",
    "es": "Los números",
    "words": [
      [
        "uno",
        "en"
      ],
      [
        "dos",
        "to"
      ],
      [
        "tres",
        "tre"
      ],
      [
        "cuatro",
        "fire"
      ],
      [
        "cinco",
        "fem"
      ],
      [
        "seis",
        "seks"
      ],
      [
        "siete",
        "syv"
      ],
      [
        "ocho",
        "otte"
      ],
      [
        "nueve",
        "ni"
      ],
      [
        "diez",
        "ti"
      ]
    ]
  }
];
