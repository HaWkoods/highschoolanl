window.DRAFT = {
  "id": "epsilon-delta-intro",
  "version": "0.5.1",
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
      "text": "第1章　実数の基本性質"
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
      "text": "実数からなる数列 {aₙ} に対し，この命題の条件 ii) が成り立つとき，{aₙ} は上に有界であるという．\n逆に，ある実数 M が存在し，任意の自然数 n に対して aₙ ≥ M が成り立つとき，{aₙ} は下に有界であるという．{aₙ} が下に有界であり，かつ上に有界であるとき，{aₙ} は有界であるという．",
      "mathRanges": [
        {
          "start": 10,
          "end": 12
        },
        {
          "start": 39,
          "end": 41
        },
        {
          "start": 64,
          "end": 65
        },
        {
          "start": 78,
          "end": 79
        },
        {
          "start": 85,
          "end": 87
        },
        {
          "start": 90,
          "end": 91
        },
        {
          "start": 101,
          "end": 103
        },
        {
          "start": 118,
          "end": 120
        },
        {
          "start": 144,
          "end": 146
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
    },
    {
      "id": "ch2",
      "type": "heading",
      "text": "第2章　極限"
    },
    {
      "id": "ch2-intro-01",
      "type": "paragraph",
      "text": "高等学校の数学において，数列の極限と関数の極限を学んだ．本章では，これら二つの極限に数学的な定義を与え，両者の関係を明らかにする．"
    },
    {
      "id": "ch2-intro-02",
      "type": "paragraph",
      "text": "例えば，無限等比級数の和 1 + 1/2 + 1/4 + ⋯ は 2 である．初項から第 n 項までの和を Sₙ とすると，",
      "mathRanges": [
        {
          "start": 45,
          "end": 46
        },
        {
          "start": 54,
          "end": 56
        }
      ]
    },
    {
      "id": "ch2-intro-03",
      "type": "formula",
      "text": "Sₙ = 2 − 1/2ⁿ⁻¹",
      "mathRanges": [
        {
          "start": 0,
          "end": 2
        }
      ]
    },
    {
      "id": "ch2-intro-04",
      "type": "paragraph",
      "text": "であるから，Sₙ と 2 との差を求めることができる．しかし，無限級数の和を論じるためには，むしろ任意に与えられた正の数よりもこの差を小さくするには，n をどの程度大きくすればよいか，ということが重要となる．極限の定義には，この考え方が取り入れられる．",
      "mathRanges": [
        {
          "start": 6,
          "end": 8
        },
        {
          "start": 75,
          "end": 76
        }
      ]
    },
    {
      "id": "ch2-sec1",
      "type": "subheading",
      "text": "2.1　数列の極限"
    },
    {
      "id": "ch2-seq-01",
      "type": "paragraph",
      "text": "数列 {aₙ} が α に収束するとは，n を限りなく大きくすると aₙ が α に限りなく近づくことであると，高等学校では学んだ．このことを，aₙ と α との差の絶対値に着目して，次のように定義する．",
      "mathRanges": [
        {
          "start": 4,
          "end": 6
        },
        {
          "start": 10,
          "end": 11
        },
        {
          "start": 20,
          "end": 21
        },
        {
          "start": 34,
          "end": 36
        },
        {
          "start": 39,
          "end": 40
        },
        {
          "start": 72,
          "end": 74
        },
        {
          "start": 77,
          "end": 78
        }
      ]
    },
    {
      "id": "ch2-seq-def",
      "type": "definition",
      "text": "定義（数列の収束）\n実数からなる数列 {aₙ} と実数 α に対し，任意の正の実数 ε に対して，ある自然数 N が存在し，N 以上のすべての自然数 n に対して\n　|aₙ − α| < ε\nが成り立つとき，{aₙ} は α に収束するという．",
      "mathRanges": [
        {
          "start": 20,
          "end": 22
        },
        {
          "start": 28,
          "end": 29
        },
        {
          "start": 42,
          "end": 43
        },
        {
          "start": 55,
          "end": 56
        },
        {
          "start": 62,
          "end": 63
        },
        {
          "start": 75,
          "end": 76
        },
        {
          "start": 84,
          "end": 86
        },
        {
          "start": 89,
          "end": 90
        },
        {
          "start": 94,
          "end": 95
        },
        {
          "start": 105,
          "end": 107
        },
        {
          "start": 111,
          "end": 112
        }
      ]
    },
    {
      "id": "ch2-seq-notation",
      "type": "paragraph",
      "text": "このとき，α を数列 {aₙ} の極限値といい，lim (n→∞) aₙ = α と書く．また，この定義に基づいて数列の極限を論じる方法を ε-N 論法という．ただし，本部では，極限の定義に立ち返ることなく議論を行うことができる場合には，ε-N 論法を用いずに議論を行う．",
      "mathRanges": [
        {
          "start": 5,
          "end": 6
        },
        {
          "start": 12,
          "end": 14
        },
        {
          "start": 29,
          "end": 30
        },
        {
          "start": 34,
          "end": 36
        },
        {
          "start": 39,
          "end": 40
        },
        {
          "start": 70,
          "end": 71
        },
        {
          "start": 72,
          "end": 73
        },
        {
          "start": 119,
          "end": 120
        },
        {
          "start": 121,
          "end": 122
        }
      ]
    },
    {
      "id": "ch2-seq-laws-intro",
      "type": "paragraph",
      "text": "以下に，高等学校の数学における数列の極限の基本性質をまとめる．本部ではこれらを既知のものとして認める．証明は第II部において与える．"
    },
    {
      "id": "ch2-seq-laws",
      "type": "theorem",
      "text": "数列の極限の基本性質\n実数からなる数列 {aₙ}，{bₙ}，{cₙ} を考える．\n（1）収束する数列の極限値はただ一つである．\n（2）収束する数列は有界である．すなわち，ある正の実数 M が存在し，すべての自然数 n に対して |aₙ| ≤ M である．\n（3）aₙ が α に，bₙ が β に収束するとき，次が成り立つ．\n　lim (n→∞) (aₙ + bₙ) = α + β\n　lim (n→∞) (aₙ − bₙ) = α − β\n　lim (n→∞) aₙbₙ = αβ\n　lim (n→∞) aₙ/bₙ = α/β　（β ≠ 0 のとき）\n（4）aₙ が α に，bₙ が β に収束し，十分大きいすべての n に対して aₙ ≤ bₙ ならば，α ≤ β である．\n（5）十分大きいすべての n に対して aₙ ≤ bₙ ≤ cₙ が成り立ち，aₙ と cₙ がともに α に収束するならば，bₙ も α に収束する（はさみうちの原理）．",
      "mathRanges": [
        {
          "start": 21,
          "end": 23
        },
        {
          "start": 26,
          "end": 28
        },
        {
          "start": 31,
          "end": 33
        },
        {
          "start": 92,
          "end": 93
        },
        {
          "start": 107,
          "end": 108
        },
        {
          "start": 115,
          "end": 117
        },
        {
          "start": 121,
          "end": 122
        },
        {
          "start": 131,
          "end": 133
        },
        {
          "start": 136,
          "end": 137
        },
        {
          "start": 140,
          "end": 142
        },
        {
          "start": 145,
          "end": 146
        },
        {
          "start": 169,
          "end": 170
        },
        {
          "start": 175,
          "end": 177
        },
        {
          "start": 180,
          "end": 182
        },
        {
          "start": 186,
          "end": 187
        },
        {
          "start": 190,
          "end": 191
        },
        {
          "start": 198,
          "end": 199
        },
        {
          "start": 204,
          "end": 206
        },
        {
          "start": 209,
          "end": 211
        },
        {
          "start": 215,
          "end": 216
        },
        {
          "start": 219,
          "end": 220
        },
        {
          "start": 227,
          "end": 228
        },
        {
          "start": 232,
          "end": 233
        },
        {
          "start": 234,
          "end": 236
        },
        {
          "start": 239,
          "end": 240
        },
        {
          "start": 240,
          "end": 241
        },
        {
          "start": 248,
          "end": 249
        },
        {
          "start": 253,
          "end": 255
        },
        {
          "start": 256,
          "end": 258
        },
        {
          "start": 261,
          "end": 262
        },
        {
          "start": 263,
          "end": 264
        },
        {
          "start": 266,
          "end": 267
        },
        {
          "start": 280,
          "end": 282
        },
        {
          "start": 285,
          "end": 286
        },
        {
          "start": 289,
          "end": 291
        },
        {
          "start": 294,
          "end": 295
        },
        {
          "start": 311,
          "end": 312
        },
        {
          "start": 318,
          "end": 320
        },
        {
          "start": 323,
          "end": 325
        },
        {
          "start": 330,
          "end": 331
        },
        {
          "start": 334,
          "end": 335
        },
        {
          "start": 354,
          "end": 355
        },
        {
          "start": 361,
          "end": 363
        },
        {
          "start": 366,
          "end": 368
        },
        {
          "start": 371,
          "end": 373
        },
        {
          "start": 380,
          "end": 382
        },
        {
          "start": 385,
          "end": 387
        },
        {
          "start": 393,
          "end": 394
        },
        {
          "start": 404,
          "end": 406
        },
        {
          "start": 409,
          "end": 410
        }
      ]
    },
    {
      "id": "ch2-seq-laws-remark",
      "type": "paragraph",
      "text": "（3）の商について，β ≠ 0 ならば十分大きいすべての n に対して bₙ ≠ 0 である．商が定義されない有限個の項は極限を考えるうえで無視してよい．また，有限個の項を変えても数列の極限は変わらない．",
      "mathRanges": [
        {
          "start": 10,
          "end": 11
        },
        {
          "start": 29,
          "end": 30
        },
        {
          "start": 36,
          "end": 38
        }
      ]
    },
    {
      "id": "ch2-seq-explain",
      "type": "paragraph",
      "text": "ここで重要なことは，まず ε が任意に与えられ，それに応じて N を定めるということである．一つの N がすべての正の ε に対して条件を満たす必要はない．一方，N を定めた後は，n が N 以上である限り，どの n に対しても不等式が成り立たなければならない．",
      "mathRanges": [
        {
          "start": 13,
          "end": 14
        },
        {
          "start": 31,
          "end": 32
        },
        {
          "start": 50,
          "end": 51
        },
        {
          "start": 60,
          "end": 61
        },
        {
          "start": 81,
          "end": 82
        },
        {
          "start": 90,
          "end": 91
        },
        {
          "start": 94,
          "end": 95
        },
        {
          "start": 107,
          "end": 108
        }
      ]
    },
    {
      "id": "ch2-floor-intro",
      "type": "paragraph",
      "text": "実際の証明を読むとわかるが，N は ε の関数として表すことが多い．ここで，N を ε の関数として表すうえでよく用いる記号を導入する．",
      "mathRanges": [
        {
          "start": 14,
          "end": 15
        },
        {
          "start": 18,
          "end": 19
        },
        {
          "start": 38,
          "end": 39
        },
        {
          "start": 42,
          "end": 43
        }
      ]
    },
    {
      "id": "ch2-floor-def",
      "type": "definition",
      "text": "定義（Gauss記号）\n実数 x に対し，x を超えない最大の整数を [x] と書き，これを Gauss 記号という．すなわち，[x] は\n　[x] ≤ x < [x] + 1\nを満たす整数である．このような整数がただ一つ存在することは，本部では既知のものとして認める．",
      "mathRanges": [
        {
          "start": 15,
          "end": 16
        },
        {
          "start": 21,
          "end": 22
        },
        {
          "start": 36,
          "end": 37
        },
        {
          "start": 65,
          "end": 66
        },
        {
          "start": 72,
          "end": 73
        },
        {
          "start": 77,
          "end": 78
        },
        {
          "start": 82,
          "end": 83
        }
      ]
    },
    {
      "id": "ch2-floor-example",
      "type": "paragraph",
      "text": "例えば，[2.7] = 2，[−2.7] = −3，[3] = 3 である．"
    },
    {
      "id": "ch2-seq-example",
      "type": "example",
      "text": "例 2.1\n数列 aₙ = 1/n が 0 に収束することを，定義に従って確かめる．",
      "mathRanges": [
        {
          "start": 9,
          "end": 11
        },
        {
          "start": 16,
          "end": 17
        }
      ]
    },
    {
      "id": "ch2-seq-example-proof",
      "type": "proof",
      "text": "任意の正の実数 ε をとる．1/ε より大きい自然数 N をとれば（具体的には，N = [1/ε] + 1 としてとればよい），N 以上のすべての自然数 n に対して\n　|aₙ − 0| = 1/n ≤ 1/N < ε\nが成り立つ．したがって，定義により {aₙ} は 0 に収束する．",
      "mathRanges": [
        {
          "start": 8,
          "end": 9
        },
        {
          "start": 16,
          "end": 17
        },
        {
          "start": 27,
          "end": 28
        },
        {
          "start": 40,
          "end": 41
        },
        {
          "start": 47,
          "end": 48
        },
        {
          "start": 64,
          "end": 65
        },
        {
          "start": 77,
          "end": 78
        },
        {
          "start": 86,
          "end": 88
        },
        {
          "start": 98,
          "end": 99
        },
        {
          "start": 104,
          "end": 105
        },
        {
          "start": 108,
          "end": 109
        },
        {
          "start": 129,
          "end": 131
        }
      ]
    },
    {
      "id": "ch2-seq-discovery",
      "type": "paragraph",
      "text": "実際に証明を考えるうえでは，証明とは逆の順序で N を定める．まず，|aₙ − 0| < ε が成り立つための条件を n について求める．この例では，\n　1/n < ε\nを変形すると n > 1/ε となる．したがって，N を 1/ε より大きい自然数としてとれば，n ≥ N なるすべての n に対して目的の不等式が成り立つ．このようにして N を定めた後，証明においては N を先に提示し，求めた条件から目的の不等式を導く．",
      "mathRanges": [
        {
          "start": 24,
          "end": 25
        },
        {
          "start": 35,
          "end": 37
        },
        {
          "start": 45,
          "end": 46
        },
        {
          "start": 59,
          "end": 60
        },
        {
          "start": 79,
          "end": 80
        },
        {
          "start": 83,
          "end": 84
        },
        {
          "start": 92,
          "end": 93
        },
        {
          "start": 98,
          "end": 99
        },
        {
          "start": 110,
          "end": 111
        },
        {
          "start": 116,
          "end": 117
        },
        {
          "start": 133,
          "end": 134
        },
        {
          "start": 137,
          "end": 138
        },
        {
          "start": 146,
          "end": 147
        },
        {
          "start": 172,
          "end": 173
        },
        {
          "start": 188,
          "end": 189
        }
      ]
    },
    {
      "id": "ch2-seq-reach",
      "type": "paragraph",
      "text": "収束の定義は，数列の項が極限値と一致するか否かについて何も要求していない．例えば，数列 aₙ = 1/n の項は 0 と一致しないが，すべての項が 0 である数列も 0 に収束する．",
      "mathRanges": [
        {
          "start": 44,
          "end": 46
        },
        {
          "start": 51,
          "end": 52
        }
      ]
    },
    {
      "id": "ch2-sec2",
      "type": "subheading",
      "text": "2.2　関数の極限"
    },
    {
      "id": "ch2-interval-bar",
      "type": "definition",
      "text": "定義（区間の閉包）\n実数 a，b に対し a < b とする．区間 I が (a,b)，(a,b]，[a,b)，[a,b] のいずれかであるとき，Ī = [a,b] と定める．また，無限区間については，I が (a,∞) または [a,∞) ならば Ī = [a,∞)，I が (−∞,b) または (−∞,b] ならば Ī = (−∞,b] とし，I = (−∞,∞) ならば Ī = I と定める． Ī を I の閉包という．",
      "mathRanges": [
        {
          "start": 13,
          "end": 14
        },
        {
          "start": 15,
          "end": 16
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
          "start": 34,
          "end": 35
        },
        {
          "start": 39,
          "end": 40
        },
        {
          "start": 41,
          "end": 42
        },
        {
          "start": 45,
          "end": 46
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
          "start": 53,
          "end": 54
        },
        {
          "start": 57,
          "end": 58
        },
        {
          "start": 59,
          "end": 60
        },
        {
          "start": 73,
          "end": 75
        },
        {
          "start": 79,
          "end": 80
        },
        {
          "start": 81,
          "end": 82
        },
        {
          "start": 102,
          "end": 103
        },
        {
          "start": 107,
          "end": 108
        },
        {
          "start": 117,
          "end": 118
        },
        {
          "start": 126,
          "end": 128
        },
        {
          "start": 132,
          "end": 133
        },
        {
          "start": 137,
          "end": 138
        },
        {
          "start": 145,
          "end": 146
        },
        {
          "start": 156,
          "end": 157
        },
        {
          "start": 163,
          "end": 165
        },
        {
          "start": 172,
          "end": 173
        },
        {
          "start": 178,
          "end": 179
        },
        {
          "start": 193,
          "end": 195
        },
        {
          "start": 198,
          "end": 199
        },
        {
          "start": 206,
          "end": 208
        },
        {
          "start": 211,
          "end": 212
        }
      ]
    },
    {
      "id": "ch2-fun-01",
      "type": "paragraph",
      "text": "数列の場合には，n を大きくすることによって極限を考えた．一方，関数の場合には，変数 x とある実数 a との差を小さくすることによって極限を考える．",
      "mathRanges": [
        {
          "start": 8,
          "end": 9
        },
        {
          "start": 43,
          "end": 44
        },
        {
          "start": 51,
          "end": 52
        }
      ]
    },
    {
      "id": "ch2-fun-def",
      "type": "definition",
      "text": "定義（関数の極限）\nI を相異なる二つの実数を含む区間とし，a を Ī に属する実数とする．f(x) を，I 内の x ≠ a なるすべての x に対して定義された関数とする（f(x) が x = a においても定義されている場合には，その点を除いて考えればよい）．α を実数とする．\n任意の正の実数 ε に対して，ある正の実数 δ が存在し，\n　0 < |x − a| < δ\nを満たす I 内のすべての x に対して\n　|f(x) − α| < ε\nが成り立つとき，x が I 内で a に近づくときの f(x) の極限は α であるという．",
      "mathRanges": [
        {
          "start": 10,
          "end": 11
        },
        {
          "start": 30,
          "end": 31
        },
        {
          "start": 34,
          "end": 36
        },
        {
          "start": 47,
          "end": 48
        },
        {
          "start": 49,
          "end": 50
        },
        {
          "start": 54,
          "end": 55
        },
        {
          "start": 59,
          "end": 60
        },
        {
          "start": 63,
          "end": 64
        },
        {
          "start": 72,
          "end": 73
        },
        {
          "start": 89,
          "end": 90
        },
        {
          "start": 91,
          "end": 92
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
          "start": 134,
          "end": 135
        },
        {
          "start": 152,
          "end": 153
        },
        {
          "start": 166,
          "end": 167
        },
        {
          "start": 180,
          "end": 181
        },
        {
          "start": 184,
          "end": 185
        },
        {
          "start": 189,
          "end": 190
        },
        {
          "start": 196,
          "end": 197
        },
        {
          "start": 205,
          "end": 206
        },
        {
          "start": 214,
          "end": 215
        },
        {
          "start": 216,
          "end": 217
        },
        {
          "start": 221,
          "end": 222
        },
        {
          "start": 226,
          "end": 227
        },
        {
          "start": 236,
          "end": 237
        },
        {
          "start": 240,
          "end": 241
        },
        {
          "start": 245,
          "end": 246
        },
        {
          "start": 255,
          "end": 256
        },
        {
          "start": 257,
          "end": 258
        },
        {
          "start": 265,
          "end": 266
        }
      ]
    },
    {
      "id": "ch2-fun-notation",
      "type": "paragraph",
      "text": "このとき，lim (x→a) f(x) = α と書く．ただし，x の動く範囲が I であることを前提とする．a が I の端点である場合には，I の側から a に近づくときの極限を意味する．この定義に基づいて関数の極限を論じる方法を ε-δ 論法という．数列の極限の場合と同様に，本部では，極限の定義に立ち返らずに議論ができる場合には，ε-δ 論法を用いない．",
      "mathRanges": [
        {
          "start": 10,
          "end": 11
        },
        {
          "start": 12,
          "end": 13
        },
        {
          "start": 15,
          "end": 16
        },
        {
          "start": 17,
          "end": 18
        },
        {
          "start": 22,
          "end": 23
        },
        {
          "start": 32,
          "end": 33
        },
        {
          "start": 41,
          "end": 42
        },
        {
          "start": 55,
          "end": 56
        },
        {
          "start": 59,
          "end": 60
        },
        {
          "start": 72,
          "end": 73
        },
        {
          "start": 79,
          "end": 80
        },
        {
          "start": 118,
          "end": 119
        },
        {
          "start": 120,
          "end": 121
        },
        {
          "start": 169,
          "end": 170
        },
        {
          "start": 171,
          "end": 172
        }
      ]
    },
    {
      "id": "ch2-fun-laws-intro",
      "type": "paragraph",
      "text": "以下に関数の極限の基本性質をまとめる．これらについても本部では既知のものとして認め，証明は第II部において与える．"
    },
    {
      "id": "ch2-fun-laws",
      "type": "theorem",
      "text": "関数の極限の基本性質\nI，a は関数の極限の定義と同様とし，f(x)，g(x)，h(x) は I 内の a 以外のすべての実数に対して定義された関数とする．\n（1）極限値が存在するならば，それはただ一つである．\n（2）lim (x→a) f(x) = α ならば，ある正の実数 δ，M が存在し，0 < |x − a| < δ を満たす I 内のすべての x に対して |f(x)| ≤ M が成り立つ．\n（3）lim (x→a) f(x) = α，lim (x→a) g(x) = β ならば，次が成り立つ．\n　lim (x→a) (f(x) + g(x)) = α + β\n　lim (x→a) (f(x) − g(x)) = α − β\n　lim (x→a) f(x)g(x) = αβ\n　lim (x→a) f(x)/g(x) = α/β　（β ≠ 0 のとき）\n（4）lim (x→a) f(x) = α，lim (x→a) g(x) = β とする．ある正の実数 δ が存在し，0 < |x − a| < δ を満たす I 内のすべての x に対して f(x) ≤ g(x) ならば，α ≤ β である．\n（5）ある正の実数 δ が存在し，0 < |x − a| < δ を満たす I 内のすべての x に対して f(x) ≤ g(x) ≤ h(x) が成り立つとする．f(x) と h(x) の x→a における極限がともに α ならば，g(x) の極限も α である（はさみうちの原理）．",
      "mathRanges": [
        {
          "start": 11,
          "end": 12
        },
        {
          "start": 13,
          "end": 14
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
          "start": 35,
          "end": 36
        },
        {
          "start": 37,
          "end": 38
        },
        {
          "start": 40,
          "end": 41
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
          "start": 52,
          "end": 53
        },
        {
          "start": 114,
          "end": 115
        },
        {
          "start": 116,
          "end": 117
        },
        {
          "start": 119,
          "end": 120
        },
        {
          "start": 121,
          "end": 122
        },
        {
          "start": 126,
          "end": 127
        },
        {
          "start": 139,
          "end": 140
        },
        {
          "start": 141,
          "end": 142
        },
        {
          "start": 153,
          "end": 154
        },
        {
          "start": 157,
          "end": 158
        },
        {
          "start": 162,
          "end": 163
        },
        {
          "start": 169,
          "end": 170
        },
        {
          "start": 178,
          "end": 179
        },
        {
          "start": 186,
          "end": 187
        },
        {
          "start": 188,
          "end": 189
        },
        {
          "start": 194,
          "end": 195
        },
        {
          "start": 211,
          "end": 212
        },
        {
          "start": 213,
          "end": 214
        },
        {
          "start": 216,
          "end": 217
        },
        {
          "start": 218,
          "end": 219
        },
        {
          "start": 223,
          "end": 224
        },
        {
          "start": 230,
          "end": 231
        },
        {
          "start": 232,
          "end": 233
        },
        {
          "start": 235,
          "end": 236
        },
        {
          "start": 237,
          "end": 238
        },
        {
          "start": 242,
          "end": 243
        },
        {
          "start": 262,
          "end": 263
        },
        {
          "start": 264,
          "end": 265
        },
        {
          "start": 268,
          "end": 269
        },
        {
          "start": 270,
          "end": 271
        },
        {
          "start": 275,
          "end": 276
        },
        {
          "start": 277,
          "end": 278
        },
        {
          "start": 283,
          "end": 284
        },
        {
          "start": 287,
          "end": 288
        },
        {
          "start": 295,
          "end": 296
        },
        {
          "start": 297,
          "end": 298
        },
        {
          "start": 301,
          "end": 302
        },
        {
          "start": 303,
          "end": 304
        },
        {
          "start": 308,
          "end": 309
        },
        {
          "start": 310,
          "end": 311
        },
        {
          "start": 316,
          "end": 317
        },
        {
          "start": 320,
          "end": 321
        },
        {
          "start": 328,
          "end": 329
        },
        {
          "start": 330,
          "end": 331
        },
        {
          "start": 333,
          "end": 334
        },
        {
          "start": 335,
          "end": 336
        },
        {
          "start": 337,
          "end": 338
        },
        {
          "start": 339,
          "end": 340
        },
        {
          "start": 344,
          "end": 345
        },
        {
          "start": 345,
          "end": 346
        },
        {
          "start": 353,
          "end": 354
        },
        {
          "start": 355,
          "end": 356
        },
        {
          "start": 358,
          "end": 359
        },
        {
          "start": 360,
          "end": 361
        },
        {
          "start": 363,
          "end": 364
        },
        {
          "start": 365,
          "end": 366
        },
        {
          "start": 370,
          "end": 371
        },
        {
          "start": 372,
          "end": 373
        },
        {
          "start": 375,
          "end": 376
        },
        {
          "start": 394,
          "end": 395
        },
        {
          "start": 396,
          "end": 397
        },
        {
          "start": 399,
          "end": 400
        },
        {
          "start": 401,
          "end": 402
        },
        {
          "start": 406,
          "end": 407
        },
        {
          "start": 413,
          "end": 414
        },
        {
          "start": 415,
          "end": 416
        },
        {
          "start": 418,
          "end": 419
        },
        {
          "start": 420,
          "end": 421
        },
        {
          "start": 425,
          "end": 426
        },
        {
          "start": 438,
          "end": 439
        },
        {
          "start": 450,
          "end": 451
        },
        {
          "start": 454,
          "end": 455
        },
        {
          "start": 459,
          "end": 460
        },
        {
          "start": 466,
          "end": 467
        },
        {
          "start": 475,
          "end": 476
        },
        {
          "start": 482,
          "end": 483
        },
        {
          "start": 484,
          "end": 485
        },
        {
          "start": 489,
          "end": 490
        },
        {
          "start": 491,
          "end": 492
        },
        {
          "start": 498,
          "end": 499
        },
        {
          "start": 502,
          "end": 503
        },
        {
          "start": 519,
          "end": 520
        },
        {
          "start": 531,
          "end": 532
        },
        {
          "start": 535,
          "end": 536
        },
        {
          "start": 540,
          "end": 541
        },
        {
          "start": 547,
          "end": 548
        },
        {
          "start": 556,
          "end": 557
        },
        {
          "start": 563,
          "end": 564
        },
        {
          "start": 565,
          "end": 566
        },
        {
          "start": 570,
          "end": 571
        },
        {
          "start": 572,
          "end": 573
        },
        {
          "start": 577,
          "end": 578
        },
        {
          "start": 579,
          "end": 580
        },
        {
          "start": 591,
          "end": 592
        },
        {
          "start": 593,
          "end": 594
        },
        {
          "start": 598,
          "end": 599
        },
        {
          "start": 600,
          "end": 601
        },
        {
          "start": 605,
          "end": 606
        },
        {
          "start": 607,
          "end": 608
        },
        {
          "start": 620,
          "end": 621
        },
        {
          "start": 626,
          "end": 627
        },
        {
          "start": 628,
          "end": 629
        },
        {
          "start": 636,
          "end": 637
        }
      ]
    },
    {
      "id": "ch2-fun-laws-remark",
      "type": "paragraph",
      "text": "（3）の商について，β ≠ 0 ならば，a に十分近い I 内の a 以外の点で g(x) ≠ 0 となる．商が定義されるように区間を狭くして極限を考えてよい．",
      "mathRanges": [
        {
          "start": 10,
          "end": 11
        },
        {
          "start": 20,
          "end": 21
        },
        {
          "start": 28,
          "end": 29
        },
        {
          "start": 33,
          "end": 34
        },
        {
          "start": 41,
          "end": 42
        },
        {
          "start": 43,
          "end": 44
        }
      ]
    },
    {
      "id": "ch2-fun-explain",
      "type": "paragraph",
      "text": "数列の場合の N に相当するものが，関数の場合の δ である．いずれの場合も，極限値との誤差を ε より小さくするための条件を定めている．また，関数の極限の定義においては x = a を除いていることに注意されたい．f(a) が定義されているか否か，あるいは f(a) が α と一致するか否かは，極限の存在とは直接関係しない．",
      "mathRanges": [
        {
          "start": 7,
          "end": 8
        },
        {
          "start": 25,
          "end": 26
        },
        {
          "start": 48,
          "end": 49
        },
        {
          "start": 86,
          "end": 87
        },
        {
          "start": 90,
          "end": 91
        },
        {
          "start": 108,
          "end": 109
        },
        {
          "start": 110,
          "end": 111
        },
        {
          "start": 130,
          "end": 131
        },
        {
          "start": 132,
          "end": 133
        },
        {
          "start": 137,
          "end": 138
        }
      ]
    },
    {
      "id": "ch2-fun-example",
      "type": "example",
      "text": "例 2.2\nlim (x→2) x² = 4 であることを確かめる．",
      "mathRanges": [
        {
          "start": 11,
          "end": 12
        },
        {
          "start": 16,
          "end": 18
        }
      ]
    },
    {
      "id": "ch2-fun-example-proof",
      "type": "proof",
      "text": "任意の正の実数 ε をとる．|x − 2| < 1 ならば 1 < x < 3 であるから，|x + 2| < 5 である．そこで δ を 1 と ε/5 の小さい方とする．0 < |x − 2| < δ ならば，\n　|x² − 4| = |x − 2| |x + 2| < 5δ ≤ ε\nが成り立つ．したがって，定義により lim (x→2) x² = 4 である．",
      "mathRanges": [
        {
          "start": 8,
          "end": 9
        },
        {
          "start": 15,
          "end": 16
        },
        {
          "start": 34,
          "end": 35
        },
        {
          "start": 47,
          "end": 48
        },
        {
          "start": 66,
          "end": 67
        },
        {
          "start": 74,
          "end": 75
        },
        {
          "start": 92,
          "end": 93
        },
        {
          "start": 101,
          "end": 102
        },
        {
          "start": 110,
          "end": 112
        },
        {
          "start": 121,
          "end": 122
        },
        {
          "start": 129,
          "end": 130
        },
        {
          "start": 139,
          "end": 140
        },
        {
          "start": 143,
          "end": 144
        },
        {
          "start": 168,
          "end": 169
        },
        {
          "start": 173,
          "end": 175
        }
      ]
    },
    {
      "id": "ch2-sec3",
      "type": "subheading",
      "text": "2.3　極限の非存在"
    },
    {
      "id": "ch2-neg-01",
      "type": "paragraph",
      "text": "数列や関数の極限について議論する際には，極限の存在だけでなく，その非存在を論じることも必要となる．そのために，先に与えた定義を否定することを考える．"
    },
    {
      "id": "ch2-neg-seq",
      "type": "theorem",
      "text": "命題 2.1\n実数からなる数列 {aₙ} が実数 α に収束しないための必要十分条件は，ある正の実数 ε が存在し，任意の自然数 N に対して，N 以上のある自然数 n が存在して\n　|aₙ − α| ≥ ε\nが成り立つことである．",
      "mathRanges": [
        {
          "start": 17,
          "end": 19
        },
        {
          "start": 25,
          "end": 26
        },
        {
          "start": 51,
          "end": 52
        },
        {
          "start": 65,
          "end": 66
        },
        {
          "start": 72,
          "end": 73
        },
        {
          "start": 83,
          "end": 84
        },
        {
          "start": 93,
          "end": 95
        },
        {
          "start": 98,
          "end": 99
        },
        {
          "start": 103,
          "end": 104
        }
      ]
    },
    {
      "id": "ch2-neg-seq-proof",
      "type": "proof",
      "text": "証明　{aₙ} が α に収束するということは，どの正の ε に対しても，それ以降のすべての項が |aₙ − α| < ε を満たすような自然数 N をとれるということであった．これが成り立たないということは，ある正の ε に対してそのような N が一つも存在しないということである．すなわち，どの N に対しても，n ≥ N でありながら |aₙ − α| < ε を満たさない n が存在する．これは命題の条件にほかならない．",
      "mathRanges": [
        {
          "start": 4,
          "end": 6
        },
        {
          "start": 10,
          "end": 11
        },
        {
          "start": 29,
          "end": 30
        },
        {
          "start": 50,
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
          "start": 73,
          "end": 74
        },
        {
          "start": 110,
          "end": 111
        },
        {
          "start": 122,
          "end": 123
        },
        {
          "start": 150,
          "end": 151
        },
        {
          "start": 158,
          "end": 159
        },
        {
          "start": 162,
          "end": 163
        },
        {
          "start": 172,
          "end": 174
        },
        {
          "start": 177,
          "end": 178
        },
        {
          "start": 182,
          "end": 183
        },
        {
          "start": 191,
          "end": 192
        }
      ]
    },
    {
      "id": "ch2-neg-fun",
      "type": "theorem",
      "text": "命題 2.2\n定義と同様に I，a，f(x)，α をとる．x が I 内で a に近づくときの f(x) の極限が α であるという命題が成り立たないための必要十分条件は，ある正の実数 ε が存在し，任意の正の実数 δ に対して，\n　0 < |x − a| < δ，　|f(x) − α| ≥ ε\nを同時に満たす I 内の実数 x が存在することである．",
      "mathRanges": [
        {
          "start": 14,
          "end": 15
        },
        {
          "start": 16,
          "end": 17
        },
        {
          "start": 18,
          "end": 19
        },
        {
          "start": 20,
          "end": 21
        },
        {
          "start": 23,
          "end": 24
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
          "start": 48,
          "end": 49
        },
        {
          "start": 50,
          "end": 51
        },
        {
          "start": 58,
          "end": 59
        },
        {
          "start": 93,
          "end": 94
        },
        {
          "start": 108,
          "end": 109
        },
        {
          "start": 122,
          "end": 123
        },
        {
          "start": 126,
          "end": 127
        },
        {
          "start": 131,
          "end": 132
        },
        {
          "start": 135,
          "end": 136
        },
        {
          "start": 137,
          "end": 138
        },
        {
          "start": 142,
          "end": 143
        },
        {
          "start": 147,
          "end": 148
        },
        {
          "start": 157,
          "end": 158
        },
        {
          "start": 164,
          "end": 165
        }
      ]
    },
    {
      "id": "ch2-neg-fun-proof",
      "type": "proof",
      "text": "証明　任意の正の ε に対して定義の条件を満たす δ をとれるという命題を否定すればよい．すなわち，ある正の ε に対し，どの正の δ をとっても，0 < |x − a| < δ でありながら |f(x) − α| < ε を満たさない I 内の x が存在するということである．",
      "mathRanges": [
        {
          "start": 9,
          "end": 10
        },
        {
          "start": 25,
          "end": 26
        },
        {
          "start": 55,
          "end": 56
        },
        {
          "start": 66,
          "end": 67
        },
        {
          "start": 79,
          "end": 80
        },
        {
          "start": 83,
          "end": 84
        },
        {
          "start": 88,
          "end": 89
        },
        {
          "start": 98,
          "end": 99
        },
        {
          "start": 100,
          "end": 101
        },
        {
          "start": 105,
          "end": 106
        },
        {
          "start": 110,
          "end": 111
        },
        {
          "start": 119,
          "end": 120
        },
        {
          "start": 124,
          "end": 125
        }
      ]
    },
    {
      "id": "ch2-neg-distinction",
      "type": "paragraph",
      "text": "ある実数 α が極限値ではないことと，極限が存在しないこととは異なる．後者を示すためには，どの実数も極限値になり得ないことを示さなければならない．次節では，関数の極限の非存在を数列の極限によって示すことのできる定理を証明する．",
      "mathRanges": [
        {
          "start": 5,
          "end": 6
        }
      ]
    },
    {
      "id": "ch2-sec4",
      "type": "subheading",
      "text": "2.4　数列の極限と関数の極限の関係"
    },
    {
      "id": "ch2-relation-intro",
      "type": "paragraph",
      "text": "これまで数列の極限と関数の極限にそれぞれ定義を与えたが，この二つは互いに独立した概念ではない．実際，次の定理によって関数の極限を数列の極限のみを用いて記述することができる．"
    },
    {
      "id": "ch2-sequential-thm",
      "type": "theorem",
      "text": "定理 2.1（数列による関数の極限の特徴づけ）\n2.2節の定義と同様に I，a，f(x)，α をとる．\n　lim (x→a) f(x) = α\nであるための必要十分条件は，I 内の a 以外の実数からなる任意の数列 {xₙ} で，\n　lim (n→∞) xₙ = a\nを満たすものについて，\n　lim (n→∞) f(xₙ) = α\nが成り立つことである．",
      "mathRanges": [
        {
          "start": 36,
          "end": 37
        },
        {
          "start": 38,
          "end": 39
        },
        {
          "start": 40,
          "end": 41
        },
        {
          "start": 42,
          "end": 43
        },
        {
          "start": 45,
          "end": 46
        },
        {
          "start": 58,
          "end": 59
        },
        {
          "start": 60,
          "end": 61
        },
        {
          "start": 63,
          "end": 64
        },
        {
          "start": 65,
          "end": 66
        },
        {
          "start": 70,
          "end": 71
        },
        {
          "start": 86,
          "end": 87
        },
        {
          "start": 91,
          "end": 92
        },
        {
          "start": 109,
          "end": 111
        },
        {
          "start": 122,
          "end": 123
        },
        {
          "start": 127,
          "end": 129
        },
        {
          "start": 132,
          "end": 133
        },
        {
          "start": 152,
          "end": 153
        },
        {
          "start": 157,
          "end": 158
        },
        {
          "start": 159,
          "end": 161
        },
        {
          "start": 165,
          "end": 166
        }
      ]
    },
    {
      "id": "ch2-sequential-proof-01",
      "type": "proof",
      "text": "証明　まず lim (x→a) f(x) = α であるとする．定理の条件を満たす数列 {xₙ} を任意にとる．任意の正の実数 ε に対し，関数の極限の定義によって，0 < |x − a| < δ を満たすすべての I 内の x に対して |f(x) − α| < ε が成り立つような正の実数 δ をとることができる．",
      "mathRanges": [
        {
          "start": 11,
          "end": 12
        },
        {
          "start": 13,
          "end": 14
        },
        {
          "start": 16,
          "end": 17
        },
        {
          "start": 18,
          "end": 19
        },
        {
          "start": 23,
          "end": 24
        },
        {
          "start": 45,
          "end": 47
        },
        {
          "start": 64,
          "end": 65
        },
        {
          "start": 88,
          "end": 89
        },
        {
          "start": 92,
          "end": 93
        },
        {
          "start": 97,
          "end": 98
        },
        {
          "start": 108,
          "end": 109
        },
        {
          "start": 113,
          "end": 114
        },
        {
          "start": 121,
          "end": 122
        },
        {
          "start": 123,
          "end": 124
        },
        {
          "start": 128,
          "end": 129
        },
        {
          "start": 133,
          "end": 134
        },
        {
          "start": 148,
          "end": 149
        }
      ]
    },
    {
      "id": "ch2-sequential-proof-02",
      "type": "proof",
      "text": "lim (n→∞) xₙ = a であるから，この δ に対して，ある自然数 N が存在し，N 以上のすべての自然数 n に対して |xₙ − a| < δ が成り立つ．また xₙ ≠ a であるから，それらの n に対して\n　0 < |xₙ − a| < δ\nとなり，したがって |f(xₙ) − α| < ε が成り立つ．よって lim (n→∞) f(xₙ) = α である．",
      "mathRanges": [
        {
          "start": 5,
          "end": 6
        },
        {
          "start": 10,
          "end": 12
        },
        {
          "start": 15,
          "end": 16
        },
        {
          "start": 26,
          "end": 27
        },
        {
          "start": 39,
          "end": 40
        },
        {
          "start": 46,
          "end": 47
        },
        {
          "start": 59,
          "end": 60
        },
        {
          "start": 67,
          "end": 69
        },
        {
          "start": 72,
          "end": 73
        },
        {
          "start": 77,
          "end": 78
        },
        {
          "start": 88,
          "end": 90
        },
        {
          "start": 93,
          "end": 94
        },
        {
          "start": 106,
          "end": 107
        },
        {
          "start": 119,
          "end": 121
        },
        {
          "start": 124,
          "end": 125
        },
        {
          "start": 129,
          "end": 130
        },
        {
          "start": 142,
          "end": 143
        },
        {
          "start": 144,
          "end": 146
        },
        {
          "start": 150,
          "end": 151
        },
        {
          "start": 155,
          "end": 156
        },
        {
          "start": 172,
          "end": 173
        },
        {
          "start": 177,
          "end": 178
        },
        {
          "start": 179,
          "end": 181
        },
        {
          "start": 185,
          "end": 186
        }
      ]
    },
    {
      "id": "ch2-sequential-proof-03",
      "type": "proof",
      "text": "逆に，定理の条件を満たすすべての数列 {xₙ} について lim (n→∞) f(xₙ) = α が成り立つとする．lim (x→a) f(x) = α が成り立たないと仮定する．命題 2.2 により，ある正の実数 ε が存在し，任意の正の実数 δ に対して，\n　0 < |x − a| < δ，　|f(x) − α| ≥ ε\nを満たす I 内の実数 x が存在する．",
      "mathRanges": [
        {
          "start": 20,
          "end": 22
        },
        {
          "start": 34,
          "end": 35
        },
        {
          "start": 39,
          "end": 40
        },
        {
          "start": 41,
          "end": 43
        },
        {
          "start": 47,
          "end": 48
        },
        {
          "start": 63,
          "end": 64
        },
        {
          "start": 65,
          "end": 66
        },
        {
          "start": 68,
          "end": 69
        },
        {
          "start": 70,
          "end": 71
        },
        {
          "start": 75,
          "end": 76
        },
        {
          "start": 108,
          "end": 109
        },
        {
          "start": 123,
          "end": 124
        },
        {
          "start": 137,
          "end": 138
        },
        {
          "start": 141,
          "end": 142
        },
        {
          "start": 146,
          "end": 147
        },
        {
          "start": 150,
          "end": 151
        },
        {
          "start": 152,
          "end": 153
        },
        {
          "start": 157,
          "end": 158
        },
        {
          "start": 162,
          "end": 163
        },
        {
          "start": 169,
          "end": 170
        },
        {
          "start": 176,
          "end": 177
        }
      ]
    },
    {
      "id": "ch2-sequential-proof-04",
      "type": "proof",
      "text": "そこで，各自然数 n に対して δ = 1/n とおき，\n　0 < |xₙ − a| < 1/n，　|f(xₙ) − α| ≥ ε\nを満たす I 内の実数 xₙ を一つずつとる．こうして得られた数列 {xₙ} は，はさみうちの原理によって a に収束し，またすべての自然数 n に対して xₙ ≠ a である．しかし，すべての自然数 n に対して |f(xₙ) − α| ≥ ε が成り立つので，{f(xₙ)} は α に収束しない．これは仮定に矛盾する．以上により定理は証明された．",
      "mathRanges": [
        {
          "start": 9,
          "end": 10
        },
        {
          "start": 16,
          "end": 17
        },
        {
          "start": 22,
          "end": 23
        },
        {
          "start": 35,
          "end": 37
        },
        {
          "start": 40,
          "end": 41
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
          "start": 53,
          "end": 55
        },
        {
          "start": 59,
          "end": 60
        },
        {
          "start": 64,
          "end": 65
        },
        {
          "start": 71,
          "end": 72
        },
        {
          "start": 78,
          "end": 80
        },
        {
          "start": 101,
          "end": 103
        },
        {
          "start": 120,
          "end": 121
        },
        {
          "start": 137,
          "end": 138
        },
        {
          "start": 144,
          "end": 146
        },
        {
          "start": 149,
          "end": 150
        },
        {
          "start": 167,
          "end": 168
        },
        {
          "start": 175,
          "end": 176
        },
        {
          "start": 177,
          "end": 179
        },
        {
          "start": 183,
          "end": 184
        },
        {
          "start": 188,
          "end": 189
        },
        {
          "start": 199,
          "end": 200
        },
        {
          "start": 201,
          "end": 203
        },
        {
          "start": 208,
          "end": 209
        }
      ]
    },
    {
      "id": "ch2-relation-remark",
      "type": "paragraph",
      "text": "この定理の前半は，関数の極限が存在するとき，どのような数列によって a に近づいても同じ極限値が得られることを示している．後半は，すべての数列についてこのことが成り立つならば，関数の極限の存在までも保証されることを示している．",
      "mathRanges": [
        {
          "start": 34,
          "end": 35
        }
      ]
    },
    {
      "id": "ch2-corollary",
      "type": "theorem",
      "text": "系 2.1\nI 内の実数からなる二つの数列 {xₙ}，{yₙ} が，すべての自然数 n に対して xₙ ≠ a，yₙ ≠ a であり，ともに a に収束するとする．数列 {f(xₙ)}，{f(yₙ)} が互いに異なる実数に収束するならば，x が I 内で a に近づくときの f(x) の極限は存在しない．",
      "mathRanges": [
        {
          "start": 6,
          "end": 7
        },
        {
          "start": 23,
          "end": 25
        },
        {
          "start": 28,
          "end": 30
        },
        {
          "start": 42,
          "end": 43
        },
        {
          "start": 49,
          "end": 51
        },
        {
          "start": 54,
          "end": 55
        },
        {
          "start": 56,
          "end": 58
        },
        {
          "start": 61,
          "end": 62
        },
        {
          "start": 71,
          "end": 72
        },
        {
          "start": 86,
          "end": 87
        },
        {
          "start": 88,
          "end": 90
        },
        {
          "start": 94,
          "end": 95
        },
        {
          "start": 96,
          "end": 98
        },
        {
          "start": 119,
          "end": 120
        },
        {
          "start": 123,
          "end": 124
        },
        {
          "start": 128,
          "end": 129
        },
        {
          "start": 138,
          "end": 139
        },
        {
          "start": 140,
          "end": 141
        }
      ]
    },
    {
      "id": "ch2-corollary-proof",
      "type": "proof",
      "text": "証明　もし関数の極限が存在すれば，定理 2.1 によって {f(xₙ)} と {f(yₙ)} はその極限値に収束する．これは数列の極限の一意性および仮定に反する．",
      "mathRanges": [
        {
          "start": 30,
          "end": 31
        },
        {
          "start": 32,
          "end": 34
        },
        {
          "start": 40,
          "end": 41
        },
        {
          "start": 42,
          "end": 44
        }
      ]
    },
    {
      "id": "ch2-osc-ex",
      "type": "example",
      "text": "例 2.3\nx ≠ 0 に対して f(x) = sin(1/x) とする．x が 0 に近づくとき，f(x) の極限は存在しない．",
      "mathRanges": [
        {
          "start": 6,
          "end": 7
        },
        {
          "start": 17,
          "end": 18
        },
        {
          "start": 19,
          "end": 20
        },
        {
          "start": 30,
          "end": 31
        },
        {
          "start": 37,
          "end": 38
        },
        {
          "start": 50,
          "end": 51
        },
        {
          "start": 52,
          "end": 53
        }
      ]
    },
    {
      "id": "ch2-osc-proof",
      "type": "proof",
      "text": "各自然数 n に対して\n　xₙ = 1/(2nπ + π/2)，　yₙ = 1/(2nπ + 3π/2)\nとおく．いずれの数列も 0 に収束するが，すべての自然数 n に対して\n　f(xₙ) = 1，　f(yₙ) = −1\nである．したがって，系 2.1 により極限は存在しない．",
      "mathRanges": [
        {
          "start": 5,
          "end": 6
        },
        {
          "start": 13,
          "end": 15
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
          "start": 33,
          "end": 35
        },
        {
          "start": 42,
          "end": 43
        },
        {
          "start": 48,
          "end": 49
        },
        {
          "start": 82,
          "end": 83
        },
        {
          "start": 90,
          "end": 91
        },
        {
          "start": 92,
          "end": 94
        },
        {
          "start": 101,
          "end": 102
        },
        {
          "start": 103,
          "end": 105
        }
      ]
    },
    {
      "id": "ch2-outro",
      "type": "paragraph",
      "text": "本章では，極限の定義を用いることで，数列と関数の極限を結び付けることができた．次章では数列の収束そのものに着目し，極限値をあらかじめ知らずとも収束することを示せるか，という問題を考える．これは，後に無限級数の和の存在を論じるための基礎となる．"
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
  },
  "editorialNotes": {
    "exercisePolicy": "原則として演習問題は設けず、必要な内容は例・例題として本文に組み込む。",
    "chapter2": "Gauss記号の存在と一意性、数列・関数の極限の基本性質は第I部で既知とし、第II部で証明する。区間の閉包は有界区間の端点を含める記法を無限区間にも拡張。"
  }
};
