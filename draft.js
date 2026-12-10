window.DRAFT = {
  "id": "epsilon-delta-intro",
  "version": "0.3.0",
  "title": "高校数学からのε-δ入門",
  "blocks": [
    {
      "id": "title",
      "type": "title",
      "text": "高校数学からのε-δ入門"
    },
    {
      "id": "preface",
      "type": "heading",
      "text": "はじめに"
    },
    {
      "id": "preface-01",
      "text": "本書は，高等学校の数学を学んだ読者を対象として，ε-δ論法を導入し，それによっていかなる数学的議論が可能となるかを明らかにすることを目的とする．"
    },
    {
      "id": "preface-02",
      "text": "本書の第I部では，高等学校の数学において学んだ諸定理を既知のものとして認め，それらを利用しながら理論を展開する．第II部では，ε-δ論法を用いて，第I部で認めた諸定理を改めて証明する．"
    },
    {
      "id": "part1",
      "type": "heading",
      "text": "第I部　ε-δ論法による理論の展開"
    },
    {
      "id": "real-heading",
      "type": "heading",
      "text": "実数の基本性質"
    },
    {
      "id": "real-01",
      "text": "中学校・高等学校で学んだように，実数には次のような性質がある．以下，a，b，c は任意の実数とする．",
      "mathRanges": [
        {
          "start": 34,
          "end": 35
        },
        {
          "start": 36,
          "end": 37
        },
        {
          "start": 38,
          "end": 39
        }
      ]
    },
    {
      "id": "real-add",
      "text": "（1）加法に関する性質\n　a + b = b + a\n　(a + b) + c = a + (b + c)\n　a + 0 = a\n　a + (−a) = 0",
      "mathRanges": [
        {
          "start": 13,
          "end": 14
        },
        {
          "start": 17,
          "end": 18
        },
        {
          "start": 21,
          "end": 22
        },
        {
          "start": 25,
          "end": 26
        },
        {
          "start": 29,
          "end": 30
        },
        {
          "start": 33,
          "end": 34
        },
        {
          "start": 38,
          "end": 39
        },
        {
          "start": 42,
          "end": 43
        },
        {
          "start": 47,
          "end": 48
        },
        {
          "start": 51,
          "end": 52
        },
        {
          "start": 55,
          "end": 56
        },
        {
          "start": 63,
          "end": 64
        },
        {
          "start": 66,
          "end": 67
        },
        {
          "start": 72,
          "end": 73
        }
      ]
    },
    {
      "id": "real-mul",
      "text": "（2）乗法に関する性質\n　ab = ba\n　(ab)c = a(bc)\n　a · 1 = a\n　a ≠ 0 ならば a · (1/a) = 1\n0 ≠ 1 である．",
      "mathRanges": [
        {
          "start": 13,
          "end": 14
        },
        {
          "start": 14,
          "end": 15
        },
        {
          "start": 18,
          "end": 19
        },
        {
          "start": 19,
          "end": 20
        },
        {
          "start": 23,
          "end": 24
        },
        {
          "start": 24,
          "end": 25
        },
        {
          "start": 26,
          "end": 27
        },
        {
          "start": 30,
          "end": 31
        },
        {
          "start": 32,
          "end": 33
        },
        {
          "start": 33,
          "end": 34
        },
        {
          "start": 37,
          "end": 38
        },
        {
          "start": 45,
          "end": 46
        },
        {
          "start": 48,
          "end": 49
        },
        {
          "start": 58,
          "end": 59
        },
        {
          "start": 65,
          "end": 66
        }
      ]
    },
    {
      "id": "real-dist",
      "text": "（3）加法と乗法に関する性質\n　a(b + c) = ab + ac",
      "mathRanges": [
        {
          "start": 16,
          "end": 17
        },
        {
          "start": 18,
          "end": 19
        },
        {
          "start": 22,
          "end": 23
        },
        {
          "start": 27,
          "end": 28
        },
        {
          "start": 28,
          "end": 29
        },
        {
          "start": 32,
          "end": 33
        },
        {
          "start": 33,
          "end": 34
        }
      ]
    },
    {
      "id": "real-order",
      "text": "（4）大小関係に関する性質\n　a < b，a = b，a > b のうち，ちょうど一つが成り立つ．\n　a < b かつ b < c ならば a < c である．\n　a < b ならば a + c < b + c である．\n　a < b かつ c > 0 ならば ac < bc である．",
      "mathRanges": [
        {
          "start": 15,
          "end": 16
        },
        {
          "start": 19,
          "end": 20
        },
        {
          "start": 21,
          "end": 22
        },
        {
          "start": 25,
          "end": 26
        },
        {
          "start": 27,
          "end": 28
        },
        {
          "start": 31,
          "end": 32
        },
        {
          "start": 51,
          "end": 52
        },
        {
          "start": 55,
          "end": 56
        },
        {
          "start": 60,
          "end": 61
        },
        {
          "start": 64,
          "end": 65
        },
        {
          "start": 70,
          "end": 71
        },
        {
          "start": 74,
          "end": 75
        },
        {
          "start": 82,
          "end": 83
        },
        {
          "start": 86,
          "end": 87
        },
        {
          "start": 92,
          "end": 93
        },
        {
          "start": 96,
          "end": 97
        },
        {
          "start": 100,
          "end": 101
        },
        {
          "start": 104,
          "end": 105
        },
        {
          "start": 112,
          "end": 113
        },
        {
          "start": 116,
          "end": 117
        },
        {
          "start": 121,
          "end": 122
        },
        {
          "start": 131,
          "end": 132
        },
        {
          "start": 132,
          "end": 133
        },
        {
          "start": 136,
          "end": 137
        },
        {
          "start": 137,
          "end": 138
        }
      ]
    },
    {
      "id": "real-intro-mono",
      "text": "以上の性質に加えて，実数には次の重要な性質がある．"
    },
    {
      "id": "mono-axiom",
      "type": "theorem",
      "text": "単調収束定理\n実数からなる数列 {aₙ} に対し，以下の i)，ii) が成り立つならば，{aₙ} は収束する．\ni) {aₙ} は単調増加である（つまり，n ≤ m ならば aₙ ≤ aₘ である）．\nii) ある実数 M が存在し，任意の自然数 n に対して，aₙ ≤ M が成り立つ．",
      "mathRanges": [
        {
          "start": 17,
          "end": 19
        },
        {
          "start": 46,
          "end": 48
        },
        {
          "start": 61,
          "end": 63
        },
        {
          "start": 78,
          "end": 79
        },
        {
          "start": 82,
          "end": 83
        },
        {
          "start": 88,
          "end": 90
        },
        {
          "start": 93,
          "end": 95
        },
        {
          "start": 111,
          "end": 112
        },
        {
          "start": 125,
          "end": 126
        },
        {
          "start": 132,
          "end": 134
        },
        {
          "start": 137,
          "end": 138
        }
      ]
    },
    {
      "id": "mono-bounded-def",
      "text": "実数からなる数列 {aₙ} に対し，この命題の条件 ii) が成り立つとき，{aₙ} は上に有界であるという．",
      "mathRanges": [
        {
          "start": 10,
          "end": 12
        },
        {
          "start": 39,
          "end": 41
        }
      ]
    },
    {
      "id": "mono-purpose",
      "text": "この命題は，高等学校の数学において明示的に述べられることは少ないかもしれないが，実数のもつ最も重要な性質であるといっても過言ではない．なぜならば，先に述べた諸性質は実数と有理数のいずれについても成り立つのに対し，単調収束定理は実数については成り立つが，有理数の範囲内では成り立たないからである．"
    },
    {
      "id": "mono-distinction",
      "text": "すなわち，この性質は実数と有理数とを分け隔てるものなのである．"
    },
    {
      "id": "mono-example",
      "text": "例えば，√2 の小数表示を順に切り捨てて得られる有理数列 1，1.4，1.41，1.414，… は，上に有界な単調増加列である．この数列は実数の範囲では √2 に収束するが，√2 は無理数であるから，有理数の範囲では収束しない．"
    }
  ],
  "deferred": {
    "part2": {
      "purpose": "第II部の厳密な理論再構築を執筆するときに復元する。第I部の校正画面には表示しない。",
      "blocks": [
        {
          "id": "part2",
          "type": "heading",
          "text": "第II部　ε-δ論法による理論の再構築"
        },
        {
          "id": "part2-real-heading",
          "type": "heading",
          "text": "実数の基本性質と単調収束公理"
        },
        {
          "id": "mono-adopt",
          "text": "本書では，単調収束定理を実数の基本的な性質として認め，これを単調収束公理とよぶことにする．"
        }
      ]
    }
  }
};
