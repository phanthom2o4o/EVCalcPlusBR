// Catálogo dos carros 100% elétricos vendidos no Brasil.
// Gerado a partir da Tabela PBEV 2026 do Inmetro (atualização de 09/12/2026):
// autonomia (km) e consumo (MJ/km) oficiais para todas as versões.
// Bateria e potências de recarga: fichas técnicas e imprensa especializada.
// Campos listados em "est" são estimados (não confirmados em fonte):
//   battery – valor de referência (fichas de outros mercados) ou, sem referência,
//             autonomia × consumo PBEV ÷ 3,6 × 1.27
//   ac / dc – potência de referência para o modelo ou valor típico
//   range   – autonomia não informada na tabela PBEV
// 33 marcas, 92 modelos, 138 versões.
const carDatabase = {
  "audi": {
    "name": "Audi",
    "models": {
      "a6-avant-e-tron": {
        "name": "A6 Avant e-tron",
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
  "avatr-caoa-changan": {
    "name": "Avatr (Caoa Changan)",
    "models": {
      "avatr-11": {
        "name": "Avatr 11",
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
      }
    }
  },
  "baic-arcfox": {
    "name": "BAIC (Arcfox)",
    "models": {
      "arcfox-t1": {
        "name": "Arcfox T1",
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
      "i5": {
        "name": "i5",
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
      }
    }
  },
  "byd": {
    "name": "BYD",
    "models": {
      "dolphin": {
        "name": "Dolphin",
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
      "seal": {
        "name": "Seal",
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
      "tan": {
        "name": "Tan",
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
  "chevrolet": {
    "name": "Chevrolet",
    "models": {
      "blazer-ev": {
        "name": "Blazer EV",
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
      "d9-ev": {
        "name": "D9 EV",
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
  "fiat": {
    "name": "Fiat",
    "models": {
      "500e": {
        "name": "500e",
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
      "hyptec-ht": {
        "name": "Hyptec HT",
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
      }
    }
  },
  "gwm": {
    "name": "GWM",
    "models": {
      "ora-03": {
        "name": "Ora 03",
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
      }
    }
  },
  "hyundai": {
    "name": "Hyundai",
    "models": {
      "ioniq-5": {
        "name": "Ioniq 5",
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
      }
    }
  },
  "kia": {
    "name": "Kia",
    "models": {
      "ev5": {
        "name": "EV5",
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
  "leapmotor": {
    "name": "Leapmotor",
    "models": {
      "b10-eletrico": {
        "name": "B10 (elétrico)",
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
      "rz": {
        "name": "RZ",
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
  "mercedes-benz": {
    "name": "Mercedes-Benz",
    "models": {
      "eqb-250plus": {
        "name": "EQB 250+",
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
  "omoda": {
    "name": "Omoda",
    "models": {
      "e5": {
        "name": "E5",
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
      "cayenne-electric": {
        "name": "Cayenne Electric",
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
      "taycan": {
        "name": "Taycan",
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
      }
    }
  },
  "zeekr": {
    "name": "Zeekr",
    "models": {
      "001": {
        "name": "001",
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
