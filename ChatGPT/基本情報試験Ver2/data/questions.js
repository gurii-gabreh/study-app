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
  },
  {
    "id": "r6-q24",
    "year": 2024,
    "yearLabel": "令和6年度",
    "number": 24,
    "category": "ネットワーク",
    "title": "LAN間接続装置",
    "summary": "リピータ・ブリッジ・ルータ・ゲートウェイの役割を区別する。",
    "questionText": "LAN間接続装置に関する記述のうち、適切なものはどれか。",
    "originalImage": "./assets/questions/r6/q24-original.webp",
    "originalAfterAnswer": true,
    "comicImage": "./assets/comics/r6/q24-comic.png",
    "choices": [
      {
        "id": "ア",
        "text": "ゲートウェイは、OSI基本参照モデルにおける第1～3層だけのプロトコルを変換する。"
      },
      {
        "id": "イ",
        "text": "ブリッジは、IPアドレスを基にしてフレームを中継する。"
      },
      {
        "id": "ウ",
        "text": "リピータは、同種のセグメント間で信号を増幅することによって伝送距離を延長する。"
      },
      {
        "id": "エ",
        "text": "ルータは、MACアドレスを基にしてフレームを中継する。"
      }
    ],
    "correctId": "ウ",
    "explanation": [
      "ウ：正解。リピータ（第1層）は弱くなった信号を再生・中継して伝送距離を延長する。",
      "ア：誤り。ゲートウェイは上位層も含む異なるプロトコル間の変換を行う。第1～3層だけではない。",
      "イ：誤り。ブリッジ（第2層）はMACアドレスを基にフレームを中継する。",
      "エ：誤り。ルータ（第3層）はIPアドレスを基にパケットを中継する。",
      "覚え方：リピータ＝信号、ブリッジ＝MAC、ルータ＝IP、ゲートウェイ＝通信ルールの変換。",
      "ServiceNowのMIDサーバーとの通信障害でも、物理信号・IPアドレス・経路などの切り分けに役立つ。"
    ]
  }
];
