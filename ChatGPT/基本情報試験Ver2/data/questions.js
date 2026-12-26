window.FE_V2_QUESTIONS = [
  {
    "id": "r6-q23",
    "year": 2024,
    "yearLabel": "令和6年度",
    "number": 23,
    "category": "ネットワーク",
    "title": "通信速度と送信時間",
    "summary": "10Mビット/秒の回線で100Mバイトを送る。伝送効率75％のとき何秒必要か。",
    "questionText": "10Mビット/秒の回線を用いて100Mバイトのファイルを送信するとき、伝送におよそ何秒掛かるか。回線の伝送効率は75％とし、1Mビット＝10⁶ビットとする。",
    "originalImage": "./assets/questions/r6/q23-original.webp",
    "comicImage": "./assets/comics/r6/q23-comic.png",
    "choices": [
      {
        "id": "ア",
        "text": "13秒"
      },
      {
        "id": "イ",
        "text": "60秒"
      },
      {
        "id": "ウ",
        "text": "80秒"
      },
      {
        "id": "エ",
        "text": "107秒"
      }
    ],
    "correctId": "エ",
    "explanation": [
      "1バイト＝8ビット。100Mバイト × 8 = 800Mビット。",
      "回線の実効速度＝10Mビット/秒 × 75％＝7.5Mビット/秒。",
      "時間＝データ量 ÷ 実効速度＝800 ÷ 7.5＝約106.7秒 → 107秒。"
    ]
  }
];
