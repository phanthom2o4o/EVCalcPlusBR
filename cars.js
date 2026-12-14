// Catálogo dos carros 100% elétricos (type "bev") e híbridos plug-in (type "phev") vendidos no Brasil.
// Gerado a partir da Tabela PBEV 2026 do Inmetro (atualização de 09/12/2026):
// autonomia (km) e consumo (MJ/km) oficiais para todas as versões.
// Bateria e potências de recarga: fichas técnicas e imprensa especializada.
// Campos listados em "est" são estimados (não confirmados em fonte):
//   battery – valor de referência (fichas de outros mercados) ou, sem referência,
//             autonomia × consumo PBEV ÷ 3,6 × 1.27
//   ac / dc – potência de referência para o modelo ou valor típico
//   range   – autonomia não informada na tabela PBEV
// Híbridos plug-in: range = autonomia elétrica PBEV; kmlGas/kmlEth = consumo combinado no modo híbrido (Inmetro);
//   consumption = consumo elétrico (kWh/100 km) a partir do km/l equivalente do modo elétrico (PBEV) × 1.27;
//   dcMax 0 = não aceita recarga DC; consumption em "est" = sem dado elétrico na tabela.
// 39 marcas, 135 modelos, 204 versões.
const carDatabase = {
  "audi": {
    "name": "Audi",
    "models": {
      "a6-avant-e-tron": {
        "name": "A6 Avant e-tron",
        "type": "bev",
        "versions": {
          "s-line": {
            "name": "S Line",
            "battery": 94.9,
            "range": 474,
            "mjkm": 0.6,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "a6-sportback-e-tron": {
        "name": "A6 Sportback e-tron",
        "type": "bev",
        "versions": {
          "s-line": {
            "name": "S Line",
            "battery": 94.9,
            "range": 443,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "performance-black": {
            "name": "Performance Black",
            "battery": 94.9,
            "range": 445,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "q6-e-tron-tracao-traseira": {
        "name": "Q6 e-tron (tração traseira)",
        "type": "bev",
        "versions": {
          "performance": {
            "name": "Performance",
            "battery": 94.9,
            "range": 411,
            "mjkm": 0.64,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "q6-e-tron-quattro": {
        "name": "Q6 e-tron quattro",
        "type": "bev",
        "versions": {
          "performance-performance-black": {
            "name": "Performance / Performance Black",
            "battery": 94.9,
            "range": 411,
            "mjkm": 0.64,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "dynamic-s-line": {
            "name": "Dynamic / S Line",
            "battery": 94.9,
            "range": 424,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "q6-sportback-e-tron-quattro": {
        "name": "Q6 Sportback e-tron quattro",
        "type": "bev",
        "versions": {
          "performance-black": {
            "name": "Performance Black",
            "battery": 94.9,
            "range": 427,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "s-line": {
            "name": "S Line",
            "battery": 94.9,
            "range": 432,
            "mjkm": 0.6,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "rs-e-tron-gt": {
        "name": "RS e-tron GT",
        "type": "bev",
        "versions": {
          "performance": {
            "name": "Performance",
            "battery": 97,
            "range": 348,
            "mjkm": 0.8,
            "acMax": 11,
            "dcMax": 320,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "sq6-sportback-e-tron": {
        "name": "SQ6 Sportback e-tron",
        "type": "bev",
        "versions": {
          "quattro": {
            "name": "quattro",
            "battery": 94.9,
            "range": 431,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "baic-arcfox": {
    "name": "BAIC (Arcfox)",
    "models": {
      "arcfox-t1": {
        "name": "Arcfox T1",
        "type": "bev",
        "versions": {
          "max-pro": {
            "name": "Max / Pro",
            "battery": 42.3,
            "range": 283,
            "mjkm": 0.44,
            "acMax": 6.6,
            "dcMax": 60,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "arcfox-t5": {
        "name": "Arcfox T5",
        "type": "bev",
        "versions": {
          "max-pro": {
            "name": "Max / Pro",
            "battery": 64.8,
            "range": 362,
            "mjkm": 0.52,
            "acMax": 11,
            "dcMax": 80,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "bmw": {
    "name": "BMW",
    "models": {
      "330e": {
        "name": "330e",
        "type": "phev",
        "versions": {
          "m-sport": {
            "name": "M Sport",
            "battery": 19.5,
            "range": 61,
            "mjkm": 0.92,
            "acMax": 7.4,
            "dcMax": 0,
            "consumption": 28.8,
            "kmlGas": 9.9,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "530e": {
        "name": "530e",
        "type": "phev",
        "versions": {
          "m-sport": {
            "name": "M Sport",
            "battery": 22.1,
            "range": 70,
            "mjkm": 0.77,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 27.0,
            "kmlGas": 11.5,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "i5": {
        "name": "i5",
        "type": "bev",
        "versions": {
          "m60": {
            "name": "M60",
            "battery": 81.2,
            "range": 393,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 205,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "i7": {
        "name": "i7",
        "type": "bev",
        "versions": {
          "xdrive60": {
            "name": "xDrive60",
            "battery": 101.7,
            "range": 467,
            "mjkm": 0.65,
            "acMax": 11,
            "dcMax": 195,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ix": {
        "name": "iX",
        "type": "bev",
        "versions": {
          "xdrive50": {
            "name": "xDrive50",
            "battery": 105.2,
            "range": 498,
            "mjkm": 0.64,
            "acMax": 11,
            "dcMax": 195,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ix1": {
        "name": "iX1",
        "type": "bev",
        "versions": {
          "xdrive30": {
            "name": "xDrive30",
            "battery": 64.7,
            "range": 324,
            "mjkm": 0.6,
            "acMax": 11,
            "dcMax": 130,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "edrive20": {
            "name": "eDrive20",
            "battery": 64.7,
            "range": 345,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 130,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ix2": {
        "name": "iX2",
        "type": "bev",
        "versions": {
          "xdrive30-m-sport": {
            "name": "xDrive30 M Sport",
            "battery": 64.8,
            "range": 327,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 130,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ix3": {
        "name": "iX3",
        "type": "bev",
        "versions": {
          "50-xdrive-m-sport": {
            "name": "50 xDrive M Sport",
            "battery": 108.7,
            "range": 570,
            "mjkm": 0.54,
            "acMax": 11,
            "dcMax": 400,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "x5-xdrive50e": {
        "name": "X5 xDrive50e",
        "type": "phev",
        "versions": {
          "m-sport-xline": {
            "name": "M Sport / xLine",
            "battery": 29.5,
            "range": 76,
            "mjkm": 0.88,
            "acMax": 7.4,
            "dcMax": 0,
            "consumption": 31.0,
            "kmlGas": 9.5,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "byd": {
    "name": "BYD",
    "models": {
      "atto-2-dm-i": {
        "name": "Atto 2 DM-i",
        "type": "phev",
        "versions": {
          "gl-flex": {
            "name": "GL Flex",
            "battery": 7.85,
            "range": 33,
            "mjkm": 0.57,
            "acMax": 3.3,
            "dcMax": 0,
            "consumption": 20.2,
            "kmlGas": 14.7,
            "kmlEth": 11.1
          },
          "gs-flex": {
            "name": "GS Flex",
            "battery": 18.03,
            "range": 75,
            "mjkm": 0.52,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 18.3,
            "kmlGas": 14.8,
            "kmlEth": 11.3
          }
        }
      },
      "atto-8": {
        "name": "Atto 8",
        "type": "phev",
        "versions": {
          "gs": {
            "name": "GS",
            "battery": 35.6,
            "range": 111,
            "mjkm": 0.71,
            "acMax": 6.6,
            "dcMax": 72,
            "consumption": 25.0,
            "kmlGas": 11.1
          }
        }
      },
      "dolphin": {
        "name": "Dolphin",
        "type": "bev",
        "versions": {
          "gs": {
            "name": "GS",
            "battery": 44.9,
            "range": 291,
            "mjkm": 0.42,
            "acMax": 6.6,
            "dcMax": 60
          },
          "special-edition": {
            "name": "Special Edition",
            "battery": 45.12,
            "range": 272,
            "mjkm": 0.49,
            "acMax": 6.6,
            "dcMax": 80
          },
          "plus": {
            "name": "Plus",
            "battery": 60.48,
            "range": 330,
            "mjkm": 0.51,
            "acMax": 11,
            "dcMax": 80
          }
        }
      },
      "dolphin-mini": {
        "name": "Dolphin Mini",
        "type": "bev",
        "versions": {
          "gl": {
            "name": "GL",
            "battery": 30.08,
            "range": 224,
            "mjkm": 0.39,
            "acMax": 6.6,
            "dcMax": 30
          },
          "gs": {
            "name": "GS",
            "battery": 38.88,
            "range": 280,
            "mjkm": 0.41,
            "acMax": 6.6,
            "dcMax": 40
          },
          "gs-2-lugares": {
            "name": "GS (2 lugares)",
            "battery": 38.88,
            "range": 281,
            "mjkm": 0.41,
            "acMax": 6.6,
            "dcMax": 40
          }
        }
      },
      "et3-furgao": {
        "name": "eT3 (furgão)",
        "type": "bev",
        "versions": {
          "furgao": {
            "name": "Furgão",
            "battery": 50.3,
            "range": 170,
            "mjkm": 0.71,
            "acMax": 6.6,
            "dcMax": 40,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "han": {
        "name": "Han",
        "type": "bev",
        "versions": {
          "awd": {
            "name": "AWD",
            "battery": 85.4,
            "range": 349,
            "mjkm": 0.69,
            "acMax": 6.6,
            "dcMax": 120
          }
        }
      },
      "king-dm-i": {
        "name": "King DM-i",
        "type": "phev",
        "versions": {
          "gl": {
            "name": "GL",
            "battery": 8.3,
            "range": 35,
            "mjkm": 0.53,
            "acMax": 3.3,
            "dcMax": 0,
            "consumption": 18.8,
            "kmlGas": 15.3
          },
          "gs": {
            "name": "GS",
            "battery": 18.3,
            "range": 78,
            "mjkm": 0.49,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 17.3,
            "kmlGas": 14.6
          }
        }
      },
      "seal": {
        "name": "Seal",
        "type": "bev",
        "versions": {
          "awd": {
            "name": "AWD",
            "battery": 82.56,
            "range": 372,
            "mjkm": 0.62,
            "acMax": 6.6,
            "dcMax": 150
          }
        }
      },
      "sealion-7": {
        "name": "Sealion 7",
        "type": "bev",
        "versions": {
          "awd": {
            "name": "AWD",
            "battery": 82.5,
            "range": 360,
            "mjkm": 0.66,
            "acMax": 11,
            "dcMax": 150
          }
        }
      },
      "shark-picape": {
        "name": "Shark (picape)",
        "type": "phev",
        "versions": {
          "gs-gl": {
            "name": "GS / GL",
            "battery": 29.6,
            "range": 68,
            "mjkm": 0.91,
            "acMax": 6.6,
            "dcMax": 55,
            "consumption": 32.1,
            "kmlGas": 8.6,
            "commercial": true
          }
        }
      },
      "song-plus-dm-i-song-premium": {
        "name": "Song Plus DM-i / Song Premium",
        "type": "phev",
        "versions": {
          "song-plus-gs": {
            "name": "Song Plus GS",
            "battery": 18.3,
            "range": 63,
            "mjkm": 0.59,
            "acMax": 6.6,
            "dcMax": 18,
            "consumption": 20.6,
            "kmlGas": 13.0,
            "est": [
              "dc"
            ]
          },
          "song-premium-2027": {
            "name": "Song Premium (2027)",
            "battery": 26.6,
            "range": 83,
            "mjkm": 0.72,
            "acMax": 6.6,
            "dcMax": 18,
            "consumption": 25.3,
            "kmlGas": 11.3
          },
          "song-premium": {
            "name": "Song Premium",
            "battery": 26.6,
            "range": 87,
            "mjkm": 0.67,
            "acMax": 6.6,
            "dcMax": 18,
            "consumption": 23.5,
            "kmlGas": 11.2
          }
        }
      },
      "song-pro-dm-i": {
        "name": "Song Pro DM-i",
        "type": "phev",
        "versions": {
          "gl": {
            "name": "GL",
            "battery": 12.96,
            "range": 49,
            "mjkm": 0.58,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 20.4,
            "kmlGas": 12.8
          },
          "gl-flex": {
            "name": "GL Flex",
            "battery": 12.96,
            "range": 57,
            "mjkm": 0.52,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 18.4,
            "kmlGas": 15.0,
            "kmlEth": 11.4,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "gs": {
            "name": "GS",
            "battery": 18.3,
            "range": 62,
            "mjkm": 0.6,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 21.0,
            "kmlGas": 13.4
          },
          "gs-flex": {
            "name": "GS Flex",
            "battery": 18.3,
            "range": 72,
            "mjkm": 0.58,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 20.3,
            "kmlGas": 14.7,
            "kmlEth": 11.1,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "tan": {
        "name": "Tan",
        "type": "bev",
        "versions": {
          "awd-7-lugares": {
            "name": "AWD 7 lugares",
            "battery": 108.8,
            "range": 430,
            "mjkm": 0.73,
            "acMax": 11,
            "dcMax": 170
          }
        }
      },
      "yuan-plus": {
        "name": "Yuan Plus",
        "type": "bev",
        "versions": {
          "gl-gs": {
            "name": "GL / GS",
            "battery": 60.48,
            "range": 294,
            "mjkm": 0.56,
            "acMax": 7,
            "dcMax": 88,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "awd": {
            "name": "AWD",
            "battery": 74.88,
            "range": 378,
            "mjkm": 0.58,
            "acMax": 11,
            "dcMax": 205
          }
        }
      },
      "yuan-pro": {
        "name": "Yuan Pro",
        "type": "bev",
        "versions": {
          "gs": {
            "name": "GS",
            "battery": 45.12,
            "range": 250,
            "mjkm": 0.51,
            "acMax": 6.6,
            "dcMax": 65
          }
        }
      }
    }
  },
  "caoa-changan-avatr": {
    "name": "Caoa Changan (Avatr)",
    "models": {
      "avatr-11": {
        "name": "Avatr 11",
        "type": "bev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 116,
            "range": 497,
            "mjkm": 0.6,
            "acMax": 11,
            "dcMax": 240,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "cs55-plus-phev": {
        "name": "CS55 Plus PHEV",
        "type": "phev",
        "versions": {
          "flex": {
            "name": "Flex",
            "battery": 18.4,
            "range": 76,
            "mjkm": 0.54,
            "acMax": 6.6,
            "dcMax": 30,
            "consumption": 19.1,
            "kmlGas": 14.3,
            "kmlEth": 10.9,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "caoa-chery": {
    "name": "Caoa Chery",
    "models": {
      "tiggo-7-phev": {
        "name": "Tiggo 7 PHEV",
        "type": "phev",
        "versions": {
          "super-hybrid-2027": {
            "name": "Super Hybrid (2027)",
            "battery": 18.4,
            "range": 68,
            "mjkm": 0.59,
            "acMax": 6.6,
            "dcMax": 50,
            "consumption": 20.8,
            "kmlGas": 14.4,
            "est": [
              "ac"
            ]
          },
          "phev-ate-2026": {
            "name": "PHEV (até 2026)",
            "battery": 19.27,
            "range": 60,
            "mjkm": 0.62,
            "acMax": 6.6,
            "dcMax": 40,
            "consumption": 22.0,
            "kmlGas": 12.1,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "tiggo-8-phev": {
        "name": "Tiggo 8 PHEV",
        "type": "phev",
        "versions": {
          "super-hybrid-2027": {
            "name": "Super Hybrid (2027)",
            "battery": 18.4,
            "range": 70,
            "mjkm": 0.62,
            "acMax": 6.6,
            "dcMax": 50,
            "consumption": 21.8,
            "kmlGas": 13.6,
            "est": [
              "ac"
            ]
          },
          "phev-ate-2026": {
            "name": "PHEV (até 2026)",
            "battery": 19.27,
            "range": 56,
            "mjkm": 0.66,
            "acMax": 6.6,
            "dcMax": 40,
            "consumption": 23.4,
            "kmlGas": 11.6,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "tiggo-9-phev": {
        "name": "Tiggo 9 PHEV",
        "type": "phev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 34.5,
            "range": 122,
            "mjkm": 2.34,
            "acMax": 6.6,
            "dcMax": 70,
            "consumption": 22.0,
            "kmlGas": 9.4,
            "est": [
              "ac",
              "battery",
              "consumption",
              "dc",
              "range"
            ]
          }
        }
      }
    }
  },
  "chevrolet": {
    "name": "Chevrolet",
    "models": {
      "blazer-ev": {
        "name": "Blazer EV",
        "type": "bev",
        "versions": {
          "rs": {
            "name": "RS",
            "battery": 102,
            "range": 481,
            "mjkm": 0.63,
            "acMax": 11.5,
            "dcMax": 190,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "captiva-ev": {
        "name": "Captiva EV",
        "type": "bev",
        "versions": {
          "premier": {
            "name": "Premier",
            "battery": 60,
            "range": 304,
            "mjkm": 0.62,
            "acMax": 6.6,
            "dcMax": 120
          }
        }
      },
      "equinox-ev": {
        "name": "Equinox EV",
        "type": "bev",
        "versions": {
          "rs": {
            "name": "RS",
            "battery": 85,
            "range": 443,
            "mjkm": 0.56,
            "acMax": 11.5,
            "dcMax": 150,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "spark-euv": {
        "name": "Spark EUV",
        "type": "bev",
        "versions": {
          "activ": {
            "name": "Activ",
            "battery": 42,
            "range": 258,
            "mjkm": 0.5,
            "acMax": 7.4,
            "dcMax": 50,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      }
    }
  },
  "citroen": {
    "name": "Citroën",
    "models": {
      "e-jumpy-furgao": {
        "name": "ë-Jumpy (furgão)",
        "type": "bev",
        "versions": {
          "cargo": {
            "name": "Cargo",
            "battery": 75,
            "range": 258,
            "mjkm": 0.75,
            "acMax": 11,
            "dcMax": 100,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "denza": {
    "name": "Denza",
    "models": {
      "b5": {
        "name": "B5",
        "type": "phev",
        "versions": {
          "gs": {
            "name": "GS",
            "battery": 31.8,
            "range": 74,
            "mjkm": 0.93,
            "acMax": 6.6,
            "dcMax": 110,
            "consumption": 32.9,
            "kmlGas": 8.2,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "d9-ev": {
        "name": "D9 EV",
        "type": "bev",
        "versions": {
          "gs": {
            "name": "GS",
            "battery": 103,
            "range": 421,
            "mjkm": 0.81,
            "acMax": 11,
            "dcMax": 166,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "farizon": {
    "name": "Farizon",
    "models": {
      "f3e-caminhao-leve": {
        "name": "F3E (caminhão leve)",
        "type": "bev",
        "versions": {
          "f3e": {
            "name": "F3E",
            "battery": 73.5,
            "range": 251,
            "mjkm": 0.83,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "supervan-furgao": {
        "name": "SuperVan (furgão)",
        "type": "bev",
        "versions": {
          "air-11-m-air-pro-11-m-lux-11-m-lux-pro-1": {
            "name": "Air 11 m³ / Air Pro 11 m³ / Lux 11 m³ / Lux Pro 11 m³",
            "battery": 77.6,
            "range": 239,
            "mjkm": 0.92,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "air-8-m-air-pro-8-m-lux-8-m-lux-pro-8-m": {
            "name": "Air 8 m³ / Air Pro 8 m³ / Lux 8 m³ / Lux Pro 8 m³",
            "battery": 77.6,
            "range": 262,
            "mjkm": 0.84,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "v6e-furgao": {
        "name": "V6E (furgão)",
        "type": "bev",
        "versions": {
          "v6e": {
            "name": "V6E",
            "battery": 39.6,
            "range": 156,
            "mjkm": 0.72,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "ferrari": {
    "name": "Ferrari",
    "models": {
      "296": {
        "name": "296",
        "type": "phev",
        "versions": {
          "gtb": {
            "name": "GTB",
            "battery": 7.45,
            "range": 10,
            "mjkm": 2.02,
            "acMax": 7.4,
            "dcMax": 0,
            "consumption": 67.0,
            "kmlGas": 7.1,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "gts": {
            "name": "GTS",
            "battery": 7.45,
            "range": 11,
            "mjkm": 1.97,
            "acMax": 7.4,
            "dcMax": 0,
            "consumption": 61.0,
            "kmlGas": 6.8,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "fiat": {
    "name": "Fiat",
    "models": {
      "500e": {
        "name": "500e",
        "type": "bev",
        "versions": {
          "icon": {
            "name": "Icon",
            "battery": 37.3,
            "range": 227,
            "mjkm": 0.46,
            "acMax": 11,
            "dcMax": 85,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "ford": {
    "name": "Ford",
    "models": {
      "e-transit-furgao-chassi": {
        "name": "E-Transit (furgão/chassi)",
        "type": "bev",
        "versions": {
          "furgao-chassi": {
            "name": "Furgão / Chassi",
            "battery": 68,
            "range": 203,
            "mjkm": 1.02,
            "acMax": 11.3,
            "dcMax": 115,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "foton": {
    "name": "Foton",
    "models": {
      "etoano-furgao": {
        "name": "eToano (furgão)",
        "type": "bev",
        "versions": {
          "pro-h": {
            "name": "Pro H",
            "battery": 66.3,
            "range": 179,
            "mjkm": 1.05,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "pro-m": {
            "name": "Pro M",
            "battery": 69.8,
            "range": 198,
            "mjkm": 1.0,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "eview-furgao": {
        "name": "eView (furgão)",
        "type": "bev",
        "versions": {
          "grand-5-3-m": {
            "name": "Grand 5,3 m³",
            "battery": 46.9,
            "range": 162,
            "mjkm": 0.82,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "grand-7-7-m": {
            "name": "Grand 7,7 m³",
            "battery": 66.0,
            "range": 187,
            "mjkm": 1.0,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "eview-connect-furgao": {
        "name": "eView Connect (furgão)",
        "type": "bev",
        "versions": {
          "50s": {
            "name": "50S",
            "battery": 49.2,
            "range": 202,
            "mjkm": 0.69,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ewonder-chassi": {
        "name": "eWonder (chassi)",
        "type": "bev",
        "versions": {
          "chassi": {
            "name": "Chassi",
            "battery": 38.7,
            "range": 189,
            "mjkm": 0.58,
            "acMax": 7,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "gac": {
    "name": "GAC",
    "models": {
      "aion-es": {
        "name": "Aion ES",
        "type": "bev",
        "versions": {
          "plus": {
            "name": "Plus",
            "battery": 55.2,
            "range": 314,
            "mjkm": 0.45,
            "acMax": 6.6,
            "dcMax": 60,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "aion-ut": {
        "name": "Aion UT",
        "type": "bev",
        "versions": {
          "premium": {
            "name": "Premium",
            "battery": 44.1,
            "range": 253,
            "mjkm": 0.51,
            "acMax": 6.6,
            "dcMax": 80,
            "est": [
              "ac",
              "dc"
            ]
          },
          "elite": {
            "name": "Elite",
            "battery": 60,
            "range": 310,
            "mjkm": 0.57,
            "acMax": 6.6,
            "dcMax": 100,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "aion-v": {
        "name": "Aion V",
        "type": "bev",
        "versions": {
          "premium": {
            "name": "Premium",
            "battery": 63.1,
            "range": 325,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "elite": {
            "name": "Elite",
            "battery": 75.3,
            "range": 389,
            "mjkm": 0.54,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "aion-y": {
        "name": "Aion Y",
        "type": "bev",
        "versions": {
          "premium-elite": {
            "name": "Premium / Elite",
            "battery": 63.2,
            "range": 318,
            "mjkm": 0.57,
            "acMax": 6.6,
            "dcMax": 75,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "gs9-phev": {
        "name": "GS9 PHEV",
        "type": "phev",
        "versions": {
          "ultra": {
            "name": "Ultra",
            "battery": 38.4,
            "range": 114,
            "mjkm": 0.74,
            "acMax": 6.6,
            "dcMax": 60,
            "consumption": 26.2,
            "kmlGas": 10.5,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "hyptec-ht": {
        "name": "Hyptec HT",
        "type": "bev",
        "versions": {
          "elite-ultra": {
            "name": "Elite / Ultra",
            "battery": 83,
            "range": 431,
            "mjkm": 0.53,
            "acMax": 11,
            "dcMax": 280,
            "est": [
              "ac"
            ]
          }
        }
      }
    }
  },
  "geely": {
    "name": "Geely",
    "models": {
      "ex2": {
        "name": "EX2",
        "type": "bev",
        "versions": {
          "max-pro": {
            "name": "Max / Pro",
            "battery": 39.4,
            "range": 289,
            "mjkm": 0.39,
            "acMax": 6.6,
            "dcMax": 70,
            "est": [
              "ac"
            ]
          }
        }
      },
      "ex5": {
        "name": "EX5",
        "type": "bev",
        "versions": {
          "max": {
            "name": "Max",
            "battery": 60.22,
            "range": 349,
            "mjkm": 0.51,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "dc"
            ]
          },
          "pro": {
            "name": "Pro",
            "battery": 60.22,
            "range": 413,
            "mjkm": 0.42,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "ex5-em-i": {
        "name": "EX5 EM-i",
        "type": "phev",
        "versions": {
          "max-pro": {
            "name": "Max / Pro",
            "battery": 18.4,
            "range": 65,
            "mjkm": 0.55,
            "acMax": 6.6,
            "dcMax": 30,
            "consumption": 19.6,
            "kmlGas": 14.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "ultra": {
            "name": "Ultra",
            "battery": 29.8,
            "range": 112,
            "mjkm": 0.59,
            "acMax": 6.6,
            "dcMax": 30,
            "consumption": 20.8,
            "kmlGas": 14.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "gwm": {
    "name": "GWM",
    "models": {
      "haval-h6-phev": {
        "name": "Haval H6 PHEV",
        "type": "phev",
        "versions": {
          "phev19": {
            "name": "PHEV19",
            "battery": 19,
            "range": 73,
            "mjkm": 0.64,
            "acMax": 6.6,
            "dcMax": 33,
            "consumption": 22.6,
            "kmlGas": 12.7,
            "est": [
              "ac"
            ]
          },
          "phev19-flex": {
            "name": "PHEV19 Flex",
            "battery": 19,
            "range": 77,
            "mjkm": 0.59,
            "acMax": 6.6,
            "dcMax": 33,
            "consumption": 21.0,
            "kmlGas": 13.8,
            "kmlEth": 9.5,
            "est": [
              "ac"
            ]
          },
          "phev35": {
            "name": "PHEV35",
            "battery": 35,
            "range": 119,
            "mjkm": 0.74,
            "acMax": 6.6,
            "dcMax": 48,
            "consumption": 26.2,
            "kmlGas": 11.5,
            "est": [
              "ac",
              "dc"
            ]
          },
          "gt": {
            "name": "GT",
            "battery": 35,
            "range": 119,
            "mjkm": 0.74,
            "acMax": 6.6,
            "dcMax": 48,
            "consumption": 26.0,
            "kmlGas": 11.6,
            "est": [
              "ac",
              "dc"
            ]
          },
          "phev35-flex-gt-flex": {
            "name": "PHEV35 Flex / GT Flex",
            "battery": 35,
            "range": 126,
            "mjkm": 0.71,
            "acMax": 6.6,
            "dcMax": 48,
            "consumption": 25.0,
            "kmlGas": 11.6,
            "kmlEth": 8.3,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "haval-h7-phev": {
        "name": "Haval H7 PHEV",
        "type": "phev",
        "versions": {
          "flex": {
            "name": "Flex",
            "battery": 30.2,
            "range": 92,
            "mjkm": 0.72,
            "acMax": 6.6,
            "dcMax": 48,
            "consumption": 25.6,
            "kmlGas": 11.0,
            "kmlEth": 7.3,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ora-03": {
        "name": "Ora 03",
        "type": "bev",
        "versions": {
          "skin-bev48": {
            "name": "Skin BEV48",
            "battery": 48,
            "range": 232,
            "mjkm": 0.52,
            "acMax": 6.6,
            "dcMax": 64,
            "est": [
              "ac",
              "dc"
            ]
          },
          "bev58-c-bev58": {
            "name": "BEV58 C / BEV58",
            "battery": 58,
            "range": 315,
            "mjkm": 0.51,
            "acMax": 6.6,
            "dcMax": 80,
            "est": [
              "ac",
              "dc"
            ]
          },
          "gt-bev63": {
            "name": "GT BEV63",
            "battery": 63,
            "range": 295,
            "mjkm": 0.54,
            "acMax": 6.6,
            "dcMax": 80,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "ora-5": {
        "name": "Ora 5",
        "type": "bev",
        "versions": {
          "bev58": {
            "name": "BEV58",
            "battery": 58,
            "range": 349,
            "mjkm": 0.49,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "tank-300-phev": {
        "name": "Tank 300 PHEV",
        "type": "phev",
        "versions": {
          "flex-flex-t": {
            "name": "Flex / Flex T",
            "battery": 37.1,
            "range": 74,
            "mjkm": 1.1,
            "acMax": 6.6,
            "dcMax": 50,
            "consumption": 38.7,
            "kmlGas": 7.5,
            "kmlEth": 5.5,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "gasolina": {
            "name": "Gasolina",
            "battery": 37.1,
            "range": 75,
            "mjkm": 1.1,
            "acMax": 6.6,
            "dcMax": 50,
            "consumption": 38.6,
            "kmlGas": 7.6,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "tank-400-phev": {
        "name": "Tank 400 PHEV",
        "type": "phev",
        "versions": {
          "flex": {
            "name": "Flex",
            "battery": 37.1,
            "range": 71,
            "mjkm": 1.23,
            "acMax": 6.6,
            "dcMax": 50,
            "consumption": 43.4,
            "kmlGas": 7.2,
            "kmlEth": 5.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "wey-07": {
        "name": "Wey 07",
        "type": "phev",
        "versions": {
          "07-07-dark-edition": {
            "name": "07 / 07 Dark Edition",
            "battery": 48.2,
            "range": 128,
            "mjkm": 0.83,
            "acMax": 6.6,
            "dcMax": 50,
            "consumption": 29.3,
            "kmlGas": 10.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "hyundai": {
    "name": "Hyundai",
    "models": {
      "ioniq-5": {
        "name": "Ioniq 5",
        "type": "bev",
        "versions": {
          "platinum-ultimate-signature": {
            "name": "Platinum / Ultimate / Signature",
            "battery": 84,
            "range": 374,
            "mjkm": 0.66,
            "acMax": 11,
            "dcMax": 235,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "jac": {
    "name": "JAC",
    "models": {
      "e-j7": {
        "name": "E-J7",
        "type": "bev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 50,
            "range": 263,
            "mjkm": 0.5,
            "acMax": 6.6,
            "dcMax": 50,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "e-js1": {
        "name": "E-JS1",
        "type": "bev",
        "versions": {
          "e-js1-e-js1-ext": {
            "name": "E-JS1 / E-JS1 EXT",
            "battery": 31.4,
            "range": 181,
            "mjkm": 0.5,
            "acMax": 6.6,
            "dcMax": 30,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "e-js4": {
        "name": "E-JS4",
        "type": "bev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 55,
            "range": 307,
            "mjkm": 0.47,
            "acMax": 6.6,
            "dcMax": 50,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "e-jv5-5-furgao": {
        "name": "E-JV5.5 (furgão)",
        "type": "bev",
        "versions": {
          "cargo": {
            "name": "Cargo",
            "battery": 50.23,
            "range": 260,
            "mjkm": 0.63,
            "acMax": 6.6,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "iev330p-picape": {
        "name": "iEV330P (picape)",
        "type": "bev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 65.3,
            "range": 226,
            "mjkm": 0.75,
            "acMax": 6.6,
            "dcMax": 60,
            "commercial": true,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      }
    }
  },
  "jaecoo": {
    "name": "Jaecoo",
    "models": {
      "5-ev": {
        "name": "5 EV",
        "type": "bev",
        "versions": {
          "prestige": {
            "name": "Prestige",
            "battery": 61,
            "range": 309,
            "mjkm": 0.56,
            "acMax": 11,
            "dcMax": 80,
            "est": [
              "ac",
              "battery",
              "dc",
              "range"
            ]
          }
        }
      },
      "7-phev": {
        "name": "7 PHEV",
        "type": "phev",
        "versions": {
          "prestige-luxury-limited-elite-comfort": {
            "name": "Prestige / Luxury / Limited / Elite / Comfort",
            "battery": 18.3,
            "range": 79,
            "mjkm": 0.6,
            "acMax": 6.6,
            "dcMax": 40,
            "consumption": 20.8,
            "kmlGas": 14.3,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "jetour": {
    "name": "Jetour",
    "models": {
      "s06-dm": {
        "name": "S06 DM",
        "type": "phev",
        "versions": {
          "advance-premium": {
            "name": "Advance / Premium",
            "battery": 19.8,
            "range": 70,
            "mjkm": 0.62,
            "acMax": 6.6,
            "dcMax": 60,
            "consumption": 22.0,
            "kmlGas": 13.4,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "t1-i-dm": {
        "name": "T1 i-DM",
        "type": "phev",
        "versions": {
          "advance-premium": {
            "name": "Advance / Premium",
            "battery": 26.4,
            "range": 88,
            "mjkm": 0.66,
            "acMax": 6.6,
            "dcMax": 60,
            "consumption": 23.4,
            "kmlGas": 13.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "t2-i-dm": {
        "name": "T2 i-DM",
        "type": "phev",
        "versions": {
          "advance-premium": {
            "name": "Advance / Premium",
            "battery": 27.0,
            "range": 75,
            "mjkm": 0.79,
            "acMax": 6.6,
            "dcMax": 60,
            "consumption": 28.0,
            "kmlGas": 11.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "premium-4x4": {
            "name": "Premium 4x4",
            "battery": 40.3,
            "range": 106,
            "mjkm": 0.84,
            "acMax": 6.6,
            "dcMax": 60,
            "consumption": 29.7,
            "kmlGas": 9.9,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "kia": {
    "name": "Kia",
    "models": {
      "ev5": {
        "name": "EV5",
        "type": "bev",
        "versions": {
          "air-2wd-land-2wd": {
            "name": "Air 2WD / Land 2WD",
            "battery": 88.16,
            "range": 402,
            "mjkm": 0.6,
            "acMax": 11,
            "dcMax": 140,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      }
    }
  },
  "land-rover": {
    "name": "Land Rover",
    "models": {
      "range-rover-phev": {
        "name": "Range Rover PHEV",
        "type": "phev",
        "versions": {
          "sv-se-hse-autobiography": {
            "name": "SV / SE / HSE / Autobiography",
            "battery": 38.2,
            "range": 71,
            "mjkm": 1.12,
            "acMax": 7,
            "dcMax": 50,
            "consumption": 39.5,
            "kmlGas": 7.9,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "range-rover-sport-phev": {
        "name": "Range Rover Sport PHEV",
        "type": "phev",
        "versions": {
          "s-se-se-dynamic-hse-dynamic-autobiograph": {
            "name": "S / SE / SE Dynamic / HSE Dynamic / Autobiography / Dynamic",
            "battery": 38.2,
            "range": 71,
            "mjkm": 1.12,
            "acMax": 7,
            "dcMax": 50,
            "consumption": 39.5,
            "kmlGas": 7.9,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "range-rover-velar-phev": {
        "name": "Range Rover Velar PHEV",
        "type": "phev",
        "versions": {
          "autobiography": {
            "name": "Autobiography",
            "battery": 19.2,
            "range": 40,
            "mjkm": 0.92,
            "acMax": 7,
            "dcMax": 32,
            "consumption": 32.5,
            "kmlGas": 8.7,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "leapmotor": {
    "name": "Leapmotor",
    "models": {
      "b10-eletrico": {
        "name": "B10 (elétrico)",
        "type": "bev",
        "versions": {
          "life": {
            "name": "Life",
            "battery": 56.2,
            "range": 288,
            "mjkm": 0.55,
            "acMax": 6.6,
            "dcMax": 120,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "c10-eletrico": {
        "name": "C10 (elétrico)",
        "type": "bev",
        "versions": {
          "design": {
            "name": "Design",
            "battery": 69.9,
            "range": 338,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 84
          }
        }
      }
    }
  },
  "lexus": {
    "name": "Lexus",
    "models": {
      "nx-450hplus": {
        "name": "NX 450h+",
        "type": "phev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 18.1,
            "range": 56,
            "mjkm": 0.61,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 21.5,
            "kmlGas": 13.8,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "rx-450hplus": {
        "name": "RX 450h+",
        "type": "phev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 18.1,
            "range": 54,
            "mjkm": 0.64,
            "acMax": 6.6,
            "dcMax": 0,
            "consumption": 22.6,
            "kmlGas": 13.4,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "rz": {
        "name": "RZ",
        "type": "bev",
        "versions": {
          "500e": {
            "name": "500e",
            "battery": 77,
            "range": 357,
            "mjkm": 0.57,
            "acMax": 11,
            "dcMax": 150,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "lotus": {
    "name": "Lotus",
    "models": {
      "eletre": {
        "name": "Eletre",
        "type": "bev",
        "versions": {
          "900": {
            "name": "900",
            "battery": 109,
            "range": 343,
            "mjkm": 0.9,
            "acMax": 22,
            "dcMax": 350,
            "est": [
              "ac",
              "battery",
              "dc",
              "range"
            ]
          },
          "600": {
            "name": "600",
            "battery": 109,
            "range": 381,
            "mjkm": 0.81,
            "acMax": 22,
            "dcMax": 350,
            "est": [
              "ac",
              "battery",
              "dc",
              "range"
            ]
          }
        }
      }
    }
  },
  "mclaren": {
    "name": "McLaren",
    "models": {
      "artura": {
        "name": "Artura",
        "type": "phev",
        "versions": {
          "spider-coupe": {
            "name": "Spider / Coupé",
            "battery": 7.4,
            "range": 23,
            "mjkm": 1.45,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 29.0,
            "kmlGas": 7.3,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "mercedes-benz": {
    "name": "Mercedes-Benz",
    "models": {
      "amg-c-63-s-e-performance": {
        "name": "AMG C 63 S E Performance",
        "type": "phev",
        "versions": {
          "f1-edition": {
            "name": "F1 Edition",
            "battery": 6.1,
            "range": 9,
            "mjkm": 1.81,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 61.0,
            "kmlGas": 7.6,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "amg-glc-63-s-e-performance": {
        "name": "AMG GLC 63 S E Performance",
        "type": "phev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 6.1,
            "range": 18,
            "mjkm": 2.97,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 30.5,
            "kmlGas": 7.4,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "amg-gt-63-s-e-performance": {
        "name": "AMG GT 63 S E Performance",
        "type": "phev",
        "versions": {
          "coupe-2-portas": {
            "name": "Coupé 2 portas",
            "battery": 6.1,
            "range": 9,
            "mjkm": 1.77,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 61.0,
            "kmlGas": 6.9,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "4-portas": {
            "name": "4 portas",
            "battery": 6.1,
            "range": 9,
            "mjkm": 1.96,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 61.0,
            "kmlGas": 6.8,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "amg-s-63-e-performance": {
        "name": "AMG S 63 E Performance",
        "type": "phev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 13.1,
            "range": 25,
            "mjkm": 1.18,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 41.8,
            "kmlGas": 7.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "amg-sl-63-s-e-performance": {
        "name": "AMG SL 63 S E Performance",
        "type": "phev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 6.1,
            "range": 9,
            "mjkm": 2.28,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 61.0,
            "kmlGas": 6.7,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "eqb-250plus": {
        "name": "EQB 250+",
        "type": "bev",
        "versions": {
          "unica": {
            "name": "Única",
            "battery": 70.5,
            "range": 376,
            "mjkm": 0.53,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "esprinter-320": {
        "name": "eSprinter 320",
        "type": "bev",
        "versions": {
          "furgao-chassi": {
            "name": "Furgão / Chassi",
            "battery": 81,
            "range": 206,
            "mjkm": 1.09,
            "acMax": 11,
            "dcMax": 115,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "glb-250-eletrico": {
        "name": "GLB 250 elétrico",
        "type": "bev",
        "versions": {
          "250plus-amg-line": {
            "name": "250+ AMG Line",
            "battery": 85,
            "range": 427,
            "mjkm": 0.57,
            "acMax": 11,
            "dcMax": 320,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "mg": {
    "name": "MG",
    "models": {
      "cyberster": {
        "name": "Cyberster",
        "type": "bev",
        "versions": {
          "awd-77-kwh": {
            "name": "AWD 77 kWh",
            "battery": 77,
            "range": 342,
            "mjkm": 0.56,
            "acMax": 11,
            "dcMax": 144,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "im6": {
        "name": "IM6",
        "type": "bev",
        "versions": {
          "signature-75-kwh": {
            "name": "Signature 75 kWh",
            "battery": 75,
            "range": 348,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 180,
            "est": [
              "ac",
              "dc"
            ]
          },
          "performance-signature-100-kwh": {
            "name": "Performance Signature 100 kWh",
            "battery": 100,
            "range": 400,
            "mjkm": 0.74,
            "acMax": 11,
            "dcMax": 250,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "mg4": {
        "name": "MG4",
        "type": "bev",
        "versions": {
          "urban-comfort-43-kwh-urban-luxury-43-kwh": {
            "name": "Urban Comfort 43 kWh / Urban Luxury 43 kWh",
            "battery": 43,
            "range": 299,
            "mjkm": 0.4,
            "acMax": 11,
            "dcMax": 82
          },
          "urban-comfort-54-kwh-urban-luxury-54-kwh": {
            "name": "Urban Comfort 54 kWh / Urban Luxury 54 kWh",
            "battery": 54,
            "range": 358,
            "mjkm": 0.42,
            "acMax": 11,
            "dcMax": 87,
            "est": [
              "ac"
            ]
          },
          "xpower-awd-64-kwh": {
            "name": "XPower AWD 64 kWh",
            "battery": 64,
            "range": 279,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 140,
            "est": [
              "ac",
              "dc"
            ]
          },
          "comfort-64-kwh-luxury-64-kwh": {
            "name": "Comfort 64 kWh / Luxury 64 kWh",
            "battery": 64,
            "range": 364,
            "mjkm": 0.5,
            "acMax": 11,
            "dcMax": 140,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      },
      "s5-ev": {
        "name": "S5 EV",
        "type": "bev",
        "versions": {
          "luxury-62-kwh-comfort-62-kwh": {
            "name": "Luxury 62 kWh / Comfort 62 kWh",
            "battery": 62,
            "range": 351,
            "mjkm": 0.51,
            "acMax": 11,
            "dcMax": 140,
            "est": [
              "ac",
              "dc"
            ]
          }
        }
      }
    }
  },
  "mini": {
    "name": "Mini",
    "models": {
      "aceman": {
        "name": "Aceman",
        "type": "bev",
        "versions": {
          "e": {
            "name": "E",
            "battery": 38.5,
            "range": 253,
            "mjkm": 0.46,
            "acMax": 11,
            "dcMax": 75,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "se": {
            "name": "SE",
            "battery": 49.2,
            "range": 270,
            "mjkm": 0.52,
            "acMax": 11,
            "dcMax": 95,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "cooper": {
        "name": "Cooper",
        "type": "bev",
        "versions": {
          "e": {
            "name": "E",
            "battery": 36.6,
            "range": 239,
            "mjkm": 0.46,
            "acMax": 11,
            "dcMax": 75,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "se": {
            "name": "SE",
            "battery": 49.2,
            "range": 312,
            "mjkm": 0.48,
            "acMax": 11,
            "dcMax": 95,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "countryman": {
        "name": "Countryman",
        "type": "bev",
        "versions": {
          "se-exclusive-se-top": {
            "name": "SE Exclusive / SE Top",
            "battery": 64.6,
            "range": 320,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 130,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "john-cooper-works-e": {
        "name": "John Cooper Works E",
        "type": "bev",
        "versions": {
          "hatch-3-portas": {
            "name": "Hatch 3 portas",
            "battery": 49.2,
            "range": 306,
            "mjkm": 0.48,
            "acMax": 11,
            "dcMax": 95,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "aceman": {
            "name": "Aceman",
            "battery": 49.2,
            "range": 312,
            "mjkm": 0.5,
            "acMax": 11,
            "dcMax": 95,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "mitsubishi": {
    "name": "Mitsubishi",
    "models": {
      "outlander-phev": {
        "name": "Outlander PHEV",
        "type": "phev",
        "versions": {
          "hpe-s-signature": {
            "name": "HPE-S / Signature",
            "battery": 20,
            "range": 58,
            "mjkm": 0.77,
            "acMax": 3.7,
            "dcMax": 50,
            "consumption": 27.0,
            "kmlGas": 11.1,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "omoda": {
    "name": "Omoda",
    "models": {
      "7-phev": {
        "name": "7 PHEV",
        "type": "phev",
        "versions": {
          "luxury-prestige": {
            "name": "Luxury / Prestige",
            "battery": 18.3,
            "range": 60,
            "mjkm": 0.66,
            "acMax": 6.6,
            "dcMax": 40,
            "consumption": 23.1,
            "kmlGas": 13.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "e5": {
        "name": "E5",
        "type": "bev",
        "versions": {
          "elite": {
            "name": "Elite",
            "battery": 52.0,
            "range": 278,
            "mjkm": 0.53,
            "acMax": 11,
            "dcMax": 80,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "prestige-2027": {
            "name": "Prestige (2027)",
            "battery": 61.0,
            "range": 320,
            "mjkm": 0.54,
            "acMax": 11,
            "dcMax": 80,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "unica-prestige-luxury-comfort": {
            "name": "Única / Prestige / Luxury / Comfort",
            "battery": 62.1,
            "range": 345,
            "mjkm": 0.51,
            "acMax": 11,
            "dcMax": 80,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "peugeot": {
    "name": "Peugeot",
    "models": {
      "e-2008": {
        "name": "e-2008",
        "type": "bev",
        "versions": {
          "gt": {
            "name": "GT",
            "battery": 46.3,
            "range": 261,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "e-208": {
        "name": "e-208",
        "type": "bev",
        "versions": {
          "gt": {
            "name": "GT",
            "battery": 46.3,
            "range": 220,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 100,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "e-expert-furgao": {
        "name": "e-Expert (furgão)",
        "type": "bev",
        "versions": {
          "cargo": {
            "name": "Cargo",
            "battery": 75,
            "range": 258,
            "mjkm": 0.75,
            "acMax": 11,
            "dcMax": 100,
            "commercial": true,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "porsche": {
    "name": "Porsche",
    "models": {
      "cayenne-e-hybrid": {
        "name": "Cayenne E-Hybrid",
        "type": "phev",
        "versions": {
          "e-hybrid-e-hybrid-coupe-e-hybrid-coupe-b": {
            "name": "E-Hybrid / E-Hybrid Coupé / E-Hybrid Coupé Black Edition / E-Hybrid Black Edition",
            "battery": 25.9,
            "range": 52,
            "mjkm": 1.04,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 36.7,
            "kmlGas": 7.9,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "turbo-e-hybrid-turbo-e-hybrid-coupe": {
            "name": "Turbo E-Hybrid / Turbo E-Hybrid Coupé",
            "battery": 25.9,
            "range": 57,
            "mjkm": 1.01,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 35.8,
            "kmlGas": 7.7,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "s-e-hybrid-s-e-hybrid-coupe-s-e-hybrid-c": {
            "name": "S E-Hybrid / S E-Hybrid Coupé / S E-Hybrid Coupé Black Edition / S E-Hybrid Black Edition",
            "battery": 25.9,
            "range": 57,
            "mjkm": 0.97,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 34.4,
            "kmlGas": 8.0,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "cayenne-electric": {
        "name": "Cayenne Electric",
        "type": "bev",
        "versions": {
          "turbo-electric-turbo-electric-coupe-turb": {
            "name": "Turbo Electric / Turbo Electric Coupé / Turbo Electric (pacote off-road) / Turbo Electric Coupé (pacote off-road)",
            "battery": 108,
            "range": 481,
            "mjkm": 0.64,
            "acMax": 11,
            "dcMax": 390,
            "est": [
              "battery"
            ]
          },
          "s-electric-coupe-s-electric": {
            "name": "S Electric Coupé / S Electric",
            "battery": 108,
            "range": 489,
            "mjkm": 0.62,
            "acMax": 11,
            "dcMax": 390,
            "est": [
              "battery"
            ]
          },
          "electric-electric-pacote-off-road-electr": {
            "name": "Electric / Electric (pacote off-road) / Electric Coupé / Electric Coupé (pacote off-road)",
            "battery": 108,
            "range": 493,
            "mjkm": 0.63,
            "acMax": 11,
            "dcMax": 390,
            "est": [
              "battery"
            ]
          }
        }
      },
      "macan-electric": {
        "name": "Macan Electric",
        "type": "bev",
        "versions": {
          "turbo": {
            "name": "Turbo",
            "battery": 95,
            "range": 435,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 270
          },
          "4s": {
            "name": "4S",
            "battery": 95,
            "range": 438,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 270
          },
          "gts": {
            "name": "GTS",
            "battery": 95,
            "range": 441,
            "mjkm": 0.61,
            "acMax": 11,
            "dcMax": 270
          },
          "4": {
            "name": "4",
            "battery": 95,
            "range": 443,
            "mjkm": 0.6,
            "acMax": 11,
            "dcMax": 270
          }
        }
      },
      "panamera-e-hybrid": {
        "name": "Panamera E-Hybrid",
        "type": "phev",
        "versions": {
          "turbo-s-e-hybrid": {
            "name": "Turbo S E-Hybrid",
            "battery": 25.9,
            "range": 60,
            "mjkm": 0.97,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 34.1,
            "kmlGas": 7.6,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "turbo-e-hybrid": {
            "name": "Turbo E-Hybrid",
            "battery": 25.9,
            "range": 61,
            "mjkm": 0.96,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 33.9,
            "kmlGas": 7.7,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "4-e-hybrid": {
            "name": "4 E-Hybrid",
            "battery": 25.9,
            "range": 63,
            "mjkm": 0.9,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 31.7,
            "kmlGas": 8.5,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "4s-e-hybrid": {
            "name": "4S E-Hybrid",
            "battery": 25.9,
            "range": 63,
            "mjkm": 0.93,
            "acMax": 11,
            "dcMax": 0,
            "consumption": 32.7,
            "kmlGas": 8.6,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "taycan": {
        "name": "Taycan",
        "type": "bev",
        "versions": {
          "4s-4s-bateria-estendida-4s-cross-turismo": {
            "name": "4S / 4S (bateria estendida) / 4S Cross Turismo",
            "battery": 89,
            "range": 415,
            "mjkm": 0.69,
            "acMax": 11,
            "dcMax": 270,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "turbo-cross-turismo-4-cross-turismo": {
            "name": "Turbo Cross Turismo / 4 Cross Turismo",
            "battery": 97,
            "range": 415,
            "mjkm": 0.69,
            "acMax": 11,
            "dcMax": 320,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "turbo-s": {
            "name": "Turbo S",
            "battery": 97,
            "range": 425,
            "mjkm": 0.67,
            "acMax": 11,
            "dcMax": 320,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "turbo-gt": {
            "name": "Turbo GT",
            "battery": 97,
            "range": 442,
            "mjkm": 0.64,
            "acMax": 11,
            "dcMax": 320,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "renault": {
    "name": "Renault",
    "models": {
      "kangoo-e-tech": {
        "name": "Kangoo E-Tech",
        "type": "bev",
        "versions": {
          "e-tech-l2": {
            "name": "E-Tech L2",
            "battery": 45,
            "range": 210,
            "mjkm": 0.6,
            "acMax": 22,
            "dcMax": 80,
            "commercial": true
          }
        }
      },
      "kwid-e-tech": {
        "name": "Kwid E-Tech",
        "type": "bev",
        "versions": {
          "intense-cargo": {
            "name": "Intense / Cargo",
            "battery": 26.8,
            "range": 185,
            "mjkm": 0.44,
            "acMax": 7,
            "dcMax": 30
          }
        }
      },
      "megane-e-tech": {
        "name": "Mégane E-Tech",
        "type": "bev",
        "versions": {
          "e-tech": {
            "name": "E-Tech",
            "battery": 60,
            "range": 337,
            "mjkm": 0.51,
            "acMax": 22,
            "dcMax": 130
          }
        }
      }
    }
  },
  "suzuki": {
    "name": "Suzuki",
    "models": {
      "e-vitara": {
        "name": "e-Vitara",
        "type": "bev",
        "versions": {
          "4style-allgrip-4wd": {
            "name": "4Style AllGrip 4WD",
            "battery": 61,
            "range": 293,
            "mjkm": 0.58,
            "acMax": 11,
            "dcMax": 70,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "4style-2wd": {
            "name": "4Style 2WD",
            "battery": 61,
            "range": 317,
            "mjkm": 0.54,
            "acMax": 11,
            "dcMax": 70,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "volkswagen": {
    "name": "Volkswagen",
    "models": {
      "id-4": {
        "name": "ID.4",
        "type": "bev",
        "versions": {
          "pro-performance": {
            "name": "Pro Performance",
            "battery": 77,
            "range": 389,
            "mjkm": 0.57,
            "acMax": 11,
            "dcMax": 185,
            "est": [
              "battery"
            ]
          }
        }
      }
    }
  },
  "volvo": {
    "name": "Volvo",
    "models": {
      "ec40": {
        "name": "EC40",
        "type": "bev",
        "versions": {
          "6-core-6-plus-6-ultra": {
            "name": "6 Core / 6 Plus / 6 Ultra",
            "battery": 69,
            "range": 385,
            "mjkm": 0.51,
            "acMax": 11,
            "dcMax": 135,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "8-core-8-plus-8-ultra-perf-black-perf-ul": {
            "name": "8 Core / 8 Plus / 8 Ultra / Perf Black / Perf Ultra",
            "battery": 82,
            "range": 404,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 200,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "es90": {
        "name": "ES90",
        "type": "bev",
        "versions": {
          "ultra-twin-motor-performance": {
            "name": "Ultra Twin Motor Performance",
            "battery": 102,
            "range": 524,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 350,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ex30": {
        "name": "EX30",
        "type": "bev",
        "versions": {
          "core-51-kwh-plus-51-kwh": {
            "name": "Core (51 kWh) / Plus (51 kWh)",
            "battery": 51,
            "range": 250,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 134,
            "est": [
              "ac",
              "dc"
            ]
          },
          "ultra-twin-motor-performance": {
            "name": "Ultra Twin Motor Performance",
            "battery": 69,
            "range": 316,
            "mjkm": 0.62,
            "acMax": 11,
            "dcMax": 153
          },
          "ultra-twin-motor-240": {
            "name": "Ultra Twin Motor (240)",
            "battery": 69,
            "range": 327,
            "mjkm": 0.6,
            "acMax": 11,
            "dcMax": 153
          },
          "cross-country": {
            "name": "Cross Country",
            "battery": 69,
            "range": 327,
            "mjkm": 0.57,
            "acMax": 11,
            "dcMax": 153
          },
          "cross-country-plus": {
            "name": "Cross Country Plus",
            "battery": 69,
            "range": 333,
            "mjkm": 0.58,
            "acMax": 11,
            "dcMax": 153
          },
          "ultra-69-kwh-plus-69-kwh-core-69-kwh": {
            "name": "Ultra (69 kWh) / Plus (69 kWh) / Core (69 kWh)",
            "battery": 69,
            "range": 338,
            "mjkm": 0.52,
            "acMax": 11,
            "dcMax": 153
          },
          "cross-country-240": {
            "name": "Cross Country (240)",
            "battery": 69,
            "range": 354,
            "mjkm": 0.54,
            "acMax": 11,
            "dcMax": 153
          }
        }
      },
      "ex40": {
        "name": "EX40",
        "type": "bev",
        "versions": {
          "6-core-6-plus-6-ultra": {
            "name": "6 Core / 6 Plus / 6 Ultra",
            "battery": 69,
            "range": 364,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 135,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "8-core-8-plus-8-ultra-perf-black-perf-ul": {
            "name": "8 Core / 8 Plus / 8 Ultra / Perf Black / Perf Ultra",
            "battery": 82,
            "range": 393,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 200,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "ex90": {
        "name": "EX90",
        "type": "bev",
        "versions": {
          "ultra-twin-motor-plus-twin-motor-ultra-t": {
            "name": "Ultra Twin Motor / Plus Twin Motor / Ultra Twin Motor Performance",
            "battery": 107,
            "range": 459,
            "mjkm": 0.68,
            "acMax": 11,
            "dcMax": 250,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "xc60-t8-recharge": {
        "name": "XC60 T8 Recharge",
        "type": "phev",
        "versions": {
          "inscription-express-core-inscription-mom": {
            "name": "Inscription Express / Core / Inscription / Momentum / Plus / Polestar Engineered / R-Design / Ultimate Dark / Ultimate / Ultra",
            "battery": 18.8,
            "range": 48,
            "mjkm": 0.86,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 30.5,
            "kmlGas": 9.4,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "xc90-t8-recharge": {
        "name": "XC90 T8 Recharge",
        "type": "phev",
        "versions": {
          "inscription-express-core-excellence-insc": {
            "name": "Inscription Express / Core / Excellence / Inscription / Momentum / Plus / Polestar Engineered / R-Design / Ultimate Dark / Ultimate / Ultra / Plus AWD / Ultimate AWD / Ultimate Dark AWD / Ultra Black AWD",
            "battery": 18.8,
            "range": 47,
            "mjkm": 0.88,
            "acMax": 3.7,
            "dcMax": 0,
            "consumption": 31.1,
            "kmlGas": 9.4,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  },
  "zeekr": {
    "name": "Zeekr",
    "models": {
      "001": {
        "name": "001",
        "type": "bev",
        "versions": {
          "flagship-premium": {
            "name": "Flagship / Premium",
            "battery": 100,
            "range": 426,
            "mjkm": 0.63,
            "acMax": 11,
            "dcMax": 200,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "7x": {
        "name": "7X",
        "type": "bev",
        "versions": {
          "flagship-awd": {
            "name": "Flagship AWD",
            "battery": 100,
            "range": 423,
            "mjkm": 0.64,
            "acMax": 11,
            "dcMax": 300,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "premium-rwd": {
            "name": "Premium RWD",
            "battery": 100,
            "range": 491,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 300,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      },
      "x": {
        "name": "X",
        "type": "bev",
        "versions": {
          "flagship": {
            "name": "Flagship",
            "battery": 66,
            "range": 304,
            "mjkm": 0.59,
            "acMax": 11,
            "dcMax": 150,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          },
          "premium": {
            "name": "Premium",
            "battery": 66,
            "range": 332,
            "mjkm": 0.55,
            "acMax": 11,
            "dcMax": 150,
            "est": [
              "ac",
              "battery",
              "dc"
            ]
          }
        }
      }
    }
  }
};
