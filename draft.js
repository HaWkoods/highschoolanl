window.DRAFT = {
  "id": "epsilon-delta-intro",
  "version": "0.7.1",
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
      "text": "（2）乗法に関する性質\n　ab = ba\n　(ab)c = a(bc)\n　a · 1 = a\n　a ≠ 0 ならば a · (1/a) = 1",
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
      "text": "実数からなる数列 {aₙ} に対し，この命題の条件 ii) が成り立つとき，{aₙ} は上に有界であるという．逆に，ある実数 M が存在し，任意の自然数 n に対して aₙ ≥ M が成り立つとき，{aₙ} は下に有界であるという．{aₙ} が下に有界であり，かつ上に有界であるとき，{aₙ} は有界であるという．",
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
          "start": 63,
          "end": 64
        },
        {
          "start": 77,
          "end": 78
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
          "start": 100,
          "end": 102
        },
        {
          "start": 117,
          "end": 119
        },
        {
          "start": 143,
          "end": 145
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
    },
    {
      "id": "ch3",
      "type": "heading",
      "text": "第3章　数列の収束"
    },
    {
      "id": "ch3-intro",
      "type": "paragraph",
      "text": "第2章で与えた数列の収束の定義に従って数列が収束することを示すには，一見するとその極限値をあらかじめ知っている必要がある．しかし，例えば単調収束定理を用いれば，極限値が何であるかを知らずとも，数列が収束することを示すことができる．本章では単調性を仮定することなく数列の収束を判定するための必要十分条件を導く．"
    },
    {
      "id": "ch3-sec1",
      "type": "subheading",
      "text": "3.1　部分列"
    },
    {
      "id": "ch3-sub-intro",
      "type": "paragraph",
      "text": "数列全体の性質を調べるために，その数列から項の順序を変えずに無限個の項を抜き出して得られる数列を考える．"
    },
    {
      "id": "ch3-sub-def",
      "type": "definition",
      "text": "定義（部分列）\n実数からなる数列 \\{a_n\\} と，狭義単調増加な自然数列 \\{n_k\\} をとる．すなわち，\n　n_1<n_2<n_3<\\cdots\nとする．このとき，数列 \\{a_{n_k}\\} を \\{a_n\\} の部分列という．",
      "mathExpressions": [
        {
          "start": 17,
          "end": 24,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 39,
          "end": 46,
          "tex": "\\{n_k\\}"
        },
        {
          "start": 58,
          "end": 76,
          "tex": "n_1<n_2<n_3<\\cdots"
        },
        {
          "start": 89,
          "end": 100,
          "tex": "\\{a_{n_k}\\}"
        },
        {
          "start": 103,
          "end": 110,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-sub-example",
      "type": "example",
      "text": "例 3.1\n数列 \\{(-1)^n\\} において n_k=2k とおけば，部分列 \\{(-1)^{2k}\\} はすべての項が 1 である数列となる．一方，n_k=2k-1 とおけば，すべての項が -1 である部分列が得られる．",
      "mathExpressions": [
        {
          "start": 9,
          "end": 19,
          "tex": "\\{(-1)^n\\}"
        },
        {
          "start": 25,
          "end": 31,
          "tex": "n_k=2k"
        },
        {
          "start": 41,
          "end": 54,
          "tex": "\\{(-1)^{2k}\\}"
        },
        {
          "start": 63,
          "end": 64,
          "tex": "1"
        },
        {
          "start": 77,
          "end": 85,
          "tex": "n_k=2k-1"
        },
        {
          "start": 98,
          "end": 100,
          "tex": "-1"
        }
      ]
    },
    {
      "id": "ch3-sub-limit",
      "type": "theorem",
      "text": "命題 3.1\n数列 \\{a_n\\} が \\alpha に収束するならば，その任意の部分列も \\alpha に収束する．",
      "mathExpressions": [
        {
          "start": 10,
          "end": 17,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 20,
          "end": 26,
          "tex": "\\alpha"
        },
        {
          "start": 46,
          "end": 52,
          "tex": "\\alpha"
        }
      ]
    },
    {
      "id": "ch3-sub-limit-proof",
      "type": "proof",
      "text": "証明　部分列 \\{a_{n_k}\\} を任意にとる．\\{n_k\\} は狭義単調増加な自然数列であるから，n_1\\geq1 および n_{k+1}\\geq n_k+1 により，すべての自然数 k に対して n_k\\geq k が成り立つ．\n任意の正の実数 \\varepsilon に対し，\\{a_n\\} が \\alpha に収束することから，n\\geq N なるすべての自然数 n に対して |a_n-\\alpha|<\\varepsilon が成り立つような自然数 N をとることができる．k\\geq N ならば n_k\\geq k\\geq N であるから，\n　|a_{n_k}-\\alpha|<\\varepsilon\nが成り立つ．したがって，\\{a_{n_k}\\} は \\alpha に収束する．",
      "mathExpressions": [
        {
          "start": 7,
          "end": 18,
          "tex": "\\{a_{n_k}\\}"
        },
        {
          "start": 26,
          "end": 33,
          "tex": "\\{n_k\\}"
        },
        {
          "start": 52,
          "end": 60,
          "tex": "n_1\\geq1"
        },
        {
          "start": 65,
          "end": 82,
          "tex": "n_{k+1}\\geq n_k+1"
        },
        {
          "start": 95,
          "end": 96,
          "tex": "k"
        },
        {
          "start": 102,
          "end": 111,
          "tex": "n_k\\geq k"
        },
        {
          "start": 127,
          "end": 138,
          "tex": "\\varepsilon"
        },
        {
          "start": 143,
          "end": 150,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 153,
          "end": 159,
          "tex": "\\alpha"
        },
        {
          "start": 170,
          "end": 177,
          "tex": "n\\geq N"
        },
        {
          "start": 188,
          "end": 189,
          "tex": "n"
        },
        {
          "start": 195,
          "end": 219,
          "tex": "|a_n-\\alpha|<\\varepsilon"
        },
        {
          "start": 232,
          "end": 233,
          "tex": "N"
        },
        {
          "start": 244,
          "end": 251,
          "tex": "k\\geq N"
        },
        {
          "start": 256,
          "end": 271,
          "tex": "n_k\\geq k\\geq N"
        },
        {
          "start": 280,
          "end": 308,
          "tex": "|a_{n_k}-\\alpha|<\\varepsilon"
        },
        {
          "start": 321,
          "end": 332,
          "tex": "\\{a_{n_k}\\}"
        },
        {
          "start": 335,
          "end": 341,
          "tex": "\\alpha"
        }
      ]
    },
    {
      "id": "ch3-sub-example-result",
      "type": "paragraph",
      "text": "例 3.1 の数列には異なる実数に収束する二つの部分列が存在する．命題 3.1 と極限値の一意性により，もとの数列は収束しない．このように，部分列を調べることによっても数列の非収束を示すことができる．"
    },
    {
      "id": "ch3-sec2",
      "type": "subheading",
      "text": "3.2　有界数列と収束する部分列"
    },
    {
      "id": "ch3-monotone-dec",
      "type": "paragraph",
      "text": "第1章では，上に有界な単調増加数列は収束するという単調収束定理を述べた．また，n\\leq m ならば a_n\\geq a_m が成り立つ数列 \\{a_n\\} を単調減少数列という．下に有界な単調減少数列 \\{a_n\\} に対しては，数列 \\{-a_n\\} が上に有界な単調増加数列であるから，単調収束定理と極限の演算により \\{a_n\\} も収束する．",
      "mathExpressions": [
        {
          "start": 39,
          "end": 46,
          "tex": "n\\leq m"
        },
        {
          "start": 51,
          "end": 62,
          "tex": "a_n\\geq a_m"
        },
        {
          "start": 71,
          "end": 78,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 102,
          "end": 109,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 119,
          "end": 127,
          "tex": "\\{-a_n\\}"
        },
        {
          "start": 162,
          "end": 169,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-monotone-sub",
      "type": "theorem",
      "text": "命題 3.2\n任意の実数からなる数列は，単調増加または単調減少な部分列をもつ．"
    },
    {
      "id": "ch3-monotone-sub-proof1",
      "type": "proof",
      "text": "証明　数列 \\{a_n\\} をとる．ある自然数 n に対し，\n　m>n\\ \\text{なるすべての自然数 }m\\text{ に対して }a_n\\geq a_m\nが成り立つか否かに着目する．\nこの条件を満たす自然数が無限に存在する場合には，それらのうち小さいものから順に n_1,n_2,\\ldots ととる．このとき，n_k<n_{k+1} であり，n_k が上の条件を満たすことから a_{n_k}\\geq a_{n_{k+1}} となる．したがって \\{a_{n_k}\\} は単調減少な部分列である．",
      "mathExpressions": [
        {
          "start": 6,
          "end": 13,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 24,
          "end": 25,
          "tex": "n"
        },
        {
          "start": 32,
          "end": 79,
          "tex": "m>n\\ \\text{なるすべての自然数 }m\\text{ に対して }a_n\\geq a_m"
        },
        {
          "start": 135,
          "end": 149,
          "tex": "n_1,n_2,\\ldots"
        },
        {
          "start": 159,
          "end": 170,
          "tex": "n_k<n_{k+1}"
        },
        {
          "start": 175,
          "end": 178,
          "tex": "n_k"
        },
        {
          "start": 193,
          "end": 216,
          "tex": "a_{n_k}\\geq a_{n_{k+1}}"
        },
        {
          "start": 227,
          "end": 238,
          "tex": "\\{a_{n_k}\\}"
        }
      ]
    },
    {
      "id": "ch3-monotone-sub-proof2",
      "type": "proof",
      "text": "一方，この条件を満たす自然数が有限個しか存在しない場合には，それらのいずれよりも大きい自然数 n_1 をとる（そのような自然数が一つもない場合には n_1=1 とする）．n_1 は上の条件を満たさないので，n_2>n_1 かつ a_{n_2}>a_{n_1} となる自然数 n_2 が存在する．n_2 も上の条件を満たさないから，同様に n_3>n_2 かつ a_{n_3}>a_{n_2} となる自然数 n_3 が存在する．\n以下，同様にして自然数を順次とれば，単調増加な部分列 \\{a_{n_k}\\} が得られる．",
      "mathExpressions": [
        {
          "start": 47,
          "end": 50,
          "tex": "n_1"
        },
        {
          "start": 74,
          "end": 79,
          "tex": "n_1=1"
        },
        {
          "start": 85,
          "end": 88,
          "tex": "n_1"
        },
        {
          "start": 103,
          "end": 110,
          "tex": "n_2>n_1"
        },
        {
          "start": 114,
          "end": 129,
          "tex": "a_{n_2}>a_{n_1}"
        },
        {
          "start": 137,
          "end": 140,
          "tex": "n_2"
        },
        {
          "start": 147,
          "end": 150,
          "tex": "n_2"
        },
        {
          "start": 169,
          "end": 176,
          "tex": "n_3>n_2"
        },
        {
          "start": 180,
          "end": 195,
          "tex": "a_{n_3}>a_{n_2}"
        },
        {
          "start": 203,
          "end": 206,
          "tex": "n_3"
        },
        {
          "start": 241,
          "end": 252,
          "tex": "\\{a_{n_k}\\}"
        }
      ]
    },
    {
      "id": "ch3-bw",
      "type": "theorem",
      "text": "定理 3.1（Bolzano–Weierstrassの定理）\n実数からなる有界な数列は，収束する部分列をもつ．"
    },
    {
      "id": "ch3-bw-proof",
      "type": "proof",
      "text": "証明　有界な数列 \\{a_n\\} に対し，命題 3.2 によって単調増加または単調減少な部分列をとる．この部分列はもとの数列が有界であることから有界である．したがって，単調収束定理および本節の冒頭で述べた単調減少数列に関する結果により，この部分列は収束する．",
      "mathExpressions": [
        {
          "start": 9,
          "end": 16,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-bw-remark",
      "type": "paragraph",
      "text": "この定理は，もとの数列が収束することを主張するものではない．例えば，例 3.1 の数列は有界であり，収束する部分列をもつが，もとの数列は収束しない．しかし，数列の項がある閉区間内に収まっているならば，その中から収束する部分列を必ず取り出すことができる．この性質は，後に閉区間上の関数の性質を調べる際にも利用する．"
    },
    {
      "id": "ch3-sec3",
      "type": "subheading",
      "text": "3.3　Cauchyの収束判定法"
    },
    {
      "id": "ch3-cauchy-motivation",
      "type": "paragraph",
      "text": "数列 \\{a_n\\} が \\alpha に収束するならば，十分大きな添字をもつ二つの項 a_n,a_m は，いずれも \\alpha に近い．このとき三角不等式\n　|a_n-a_m|\\leq|a_n-\\alpha|+|a_m-\\alpha|\nにより，a_n と a_m との差も小さくなる．この性質は極限値 \\alpha に言及することなく記述することができる．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 10,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 13,
          "end": 19,
          "tex": "\\alpha"
        },
        {
          "start": 44,
          "end": 51,
          "tex": "a_n,a_m"
        },
        {
          "start": 59,
          "end": 65,
          "tex": "\\alpha"
        },
        {
          "start": 81,
          "end": 119,
          "tex": "|a_n-a_m|\\leq|a_n-\\alpha|+|a_m-\\alpha|"
        },
        {
          "start": 124,
          "end": 127,
          "tex": "a_n"
        },
        {
          "start": 130,
          "end": 133,
          "tex": "a_m"
        },
        {
          "start": 153,
          "end": 159,
          "tex": "\\alpha"
        }
      ]
    },
    {
      "id": "ch3-cauchy-def",
      "type": "definition",
      "text": "定義（Cauchy列）\n実数からなる数列 \\{a_n\\} に対し，任意の正の実数 \\varepsilon に対して，ある自然数 N が存在し，N 以上のすべての自然数 n,m に対して\n　|a_n-a_m|<\\varepsilon\nが成り立つとき，\\{a_n\\} を Cauchy 列という．",
      "mathExpressions": [
        {
          "start": 21,
          "end": 28,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 41,
          "end": 52,
          "tex": "\\varepsilon"
        },
        {
          "start": 64,
          "end": 65,
          "tex": "N"
        },
        {
          "start": 71,
          "end": 72,
          "tex": "N"
        },
        {
          "start": 84,
          "end": 87,
          "tex": "n,m"
        },
        {
          "start": 94,
          "end": 115,
          "tex": "|a_n-a_m|<\\varepsilon"
        },
        {
          "start": 124,
          "end": 131,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-cauchy-remark",
      "type": "paragraph",
      "text": "この定義と数列の収束の定義との違いは，極限値と各項との差ではなく，二つの項の差を考えていることにある．また，隣り合う項の差が小さくなるだけでなく，N 以上の任意の二つの添字についてこの不等式が成り立つことを要求している．",
      "mathExpressions": [
        {
          "start": 73,
          "end": 74,
          "tex": "N"
        }
      ]
    },
    {
      "id": "ch3-cauchy-bounded",
      "type": "theorem",
      "text": "命題 3.3\nCauchy 列は有界である．"
    },
    {
      "id": "ch3-cauchy-bounded-proof",
      "type": "proof",
      "text": "証明　Cauchy 列 \\{a_n\\} に対し，定義において \\varepsilon=1 とする．すると，ある自然数 N が存在し，n\\geq N なるすべての自然数 n に対して |a_n-a_N|<1 である．したがって，\n　|a_n|\\leq|a_n-a_N|+|a_N|<1+|a_N|\nとなる．M を |a_1|,\\ldots,|a_N|,1+|a_N| のうち最大のものとすれば，すべての自然数 n に対して |a_n|\\leq M が成り立つ．よって \\{a_n\\} は有界である．",
      "mathExpressions": [
        {
          "start": 12,
          "end": 19,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 31,
          "end": 44,
          "tex": "\\varepsilon=1"
        },
        {
          "start": 59,
          "end": 60,
          "tex": "N"
        },
        {
          "start": 66,
          "end": 73,
          "tex": "n\\geq N"
        },
        {
          "start": 84,
          "end": 85,
          "tex": "n"
        },
        {
          "start": 91,
          "end": 102,
          "tex": "|a_n-a_N|<1"
        },
        {
          "start": 115,
          "end": 147,
          "tex": "|a_n|\\leq|a_n-a_N|+|a_N|<1+|a_N|"
        },
        {
          "start": 152,
          "end": 153,
          "tex": "M"
        },
        {
          "start": 156,
          "end": 182,
          "tex": "|a_1|,\\ldots,|a_N|,1+|a_N|"
        },
        {
          "start": 204,
          "end": 205,
          "tex": "n"
        },
        {
          "start": 211,
          "end": 222,
          "tex": "|a_n|\\leq M"
        },
        {
          "start": 233,
          "end": 240,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-cauchy-thm",
      "type": "theorem",
      "text": "定理 3.2（Cauchyの収束判定法）\n実数からなる数列 \\{a_n\\} が収束するための必要十分条件は，\\{a_n\\} が Cauchy 列であることである．",
      "mathExpressions": [
        {
          "start": 30,
          "end": 37,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 54,
          "end": 61,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-cauchy-proof1",
      "type": "proof",
      "text": "証明　まず \\{a_n\\} が実数 \\alpha に収束するとする．任意の正の実数 \\varepsilon に対し，N 以上のすべての自然数 n に対して |a_n-\\alpha|<\\varepsilon/2 が成り立つような自然数 N をとる．N 以上の任意の自然数 n,m に対して，\n　|a_n-a_m|\\leq|a_n-\\alpha|+|a_m-\\alpha|<\\varepsilon\nが成り立つ．したがって \\{a_n\\} は Cauchy 列である．",
      "mathExpressions": [
        {
          "start": 6,
          "end": 13,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 18,
          "end": 24,
          "tex": "\\alpha"
        },
        {
          "start": 42,
          "end": 53,
          "tex": "\\varepsilon"
        },
        {
          "start": 58,
          "end": 59,
          "tex": "N"
        },
        {
          "start": 71,
          "end": 72,
          "tex": "n"
        },
        {
          "start": 78,
          "end": 104,
          "tex": "|a_n-\\alpha|<\\varepsilon/2"
        },
        {
          "start": 117,
          "end": 118,
          "tex": "N"
        },
        {
          "start": 123,
          "end": 124,
          "tex": "N"
        },
        {
          "start": 135,
          "end": 138,
          "tex": "n,m"
        },
        {
          "start": 146,
          "end": 196,
          "tex": "|a_n-a_m|\\leq|a_n-\\alpha|+|a_m-\\alpha|<\\varepsilon"
        },
        {
          "start": 209,
          "end": 216,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-cauchy-proof2",
      "type": "proof",
      "text": "逆に，\\{a_n\\} が Cauchy 列であるとする．命題 3.3 によって \\{a_n\\} は有界であるから，定理 3.1 によって収束する部分列 \\{a_{n_k}\\} が存在する．その極限値を \\alpha とする．\n任意の正の実数 \\varepsilon に対し，N 以上のすべての自然数 n,m について |a_n-a_m|<\\varepsilon/2 が成り立つような自然数 N をとる．さらに，部分列の収束と n_k\\geq k によって，n_k\\geq N かつ |a_{n_k}-\\alpha|<\\varepsilon/2 となる自然数 k を一つとることができる．この k を固定すれば，n\\geq N なるすべての自然数 n に対して，\n　|a_n-\\alpha|\\leq|a_n-a_{n_k}|+|a_{n_k}-\\alpha|<\\varepsilon\nが成り立つ．したがって \\{a_n\\} は \\alpha に収束する．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 10,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 40,
          "end": 47,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 76,
          "end": 87,
          "tex": "\\{a_{n_k}\\}"
        },
        {
          "start": 101,
          "end": 107,
          "tex": "\\alpha"
        },
        {
          "start": 121,
          "end": 132,
          "tex": "\\varepsilon"
        },
        {
          "start": 137,
          "end": 138,
          "tex": "N"
        },
        {
          "start": 150,
          "end": 153,
          "tex": "n,m"
        },
        {
          "start": 159,
          "end": 182,
          "tex": "|a_n-a_m|<\\varepsilon/2"
        },
        {
          "start": 195,
          "end": 196,
          "tex": "N"
        },
        {
          "start": 213,
          "end": 222,
          "tex": "n_k\\geq k"
        },
        {
          "start": 228,
          "end": 237,
          "tex": "n_k\\geq N"
        },
        {
          "start": 241,
          "end": 271,
          "tex": "|a_{n_k}-\\alpha|<\\varepsilon/2"
        },
        {
          "start": 279,
          "end": 280,
          "tex": "k"
        },
        {
          "start": 296,
          "end": 297,
          "tex": "k"
        },
        {
          "start": 305,
          "end": 312,
          "tex": "n\\geq N"
        },
        {
          "start": 323,
          "end": 324,
          "tex": "n"
        },
        {
          "start": 332,
          "end": 390,
          "tex": "|a_n-\\alpha|\\leq|a_n-a_{n_k}|+|a_{n_k}-\\alpha|<\\varepsilon"
        },
        {
          "start": 403,
          "end": 410,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 413,
          "end": 419,
          "tex": "\\alpha"
        }
      ]
    },
    {
      "id": "ch3-cauchy-meaning",
      "type": "paragraph",
      "text": "この定理を用いることによって，数列の極限値が未知であっても，数列の収束を示すことが可能となる．なお，十分性の証明において用いた定理 3.1 は，第1章の単調収束定理から導かれたものである．従って，Cauchy 列が収束するという性質も，単調収束定理と同様に実数の重要な性質である．実際，第1章の \\sqrt{2} の有理数による近似列は Cauchy 列であるが，有理数の範囲内では収束しない．",
      "mathExpressions": [
        {
          "start": 148,
          "end": 156,
          "tex": "\\sqrt{2}"
        }
      ]
    },
    {
      "id": "ch3-sec4",
      "type": "subheading",
      "text": "3.4　Cauchyの収束判定法の応用"
    },
    {
      "id": "ch3-tail-intro",
      "type": "paragraph",
      "text": "Cauchy の収束判定法を利用するためには，添字の離れた二つの項の差を評価する必要がある．その際，次のように隣り合う項の差を足し合わせることが有効である．"
    },
    {
      "id": "ch3-geometric-diff",
      "type": "theorem",
      "text": "命題 3.4\n実数からなる数列 \\{a_n\\} に対し，ある正の実数 C および 0<r<1 なる実数 r が存在し，すべての自然数 n に対して\n　|a_{n+1}-a_n|\\leq Cr^{n-1}\nが成り立つならば，\\{a_n\\} は収束する．",
      "mathExpressions": [
        {
          "start": 16,
          "end": 23,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 35,
          "end": 36,
          "tex": "C"
        },
        {
          "start": 41,
          "end": 46,
          "tex": "0<r<1"
        },
        {
          "start": 52,
          "end": 53,
          "tex": "r"
        },
        {
          "start": 67,
          "end": 68,
          "tex": "n"
        },
        {
          "start": 75,
          "end": 101,
          "tex": "|a_{n+1}-a_n|\\leq Cr^{n-1}"
        },
        {
          "start": 111,
          "end": 118,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-geometric-diff-proof",
      "type": "proof",
      "text": "証明　m>n なる自然数 m,n に対して，三角不等式と仮定により，\n　\\displaystyle |a_m-a_n|\\leq\\sum_{j=n}^{m-1}|a_{j+1}-a_j|\n　\\displaystyle \\leq C\\sum_{j=n}^{m-1}r^{j-1}\n　\\displaystyle =\\frac{Cr^{n-1}(1-r^{m-n})}{1-r}\\leq\\frac{Cr^{n-1}}{1-r}\nである．0<r<1 であるから，最後の式は n\\to\\infty のとき 0 に収束する．任意の正の実数 \\varepsilon に対し，n\\geq N ならば Cr^{n-1}/(1-r)<\\varepsilon となるような自然数 N をとれば，m>n\\geq N のとき |a_m-a_n|<\\varepsilon が成り立つ．m=n の場合には差は 0 であり，n>m の場合には m,n を入れ替えればよい．従って \\{a_n\\} は Cauchy 列であり，定理 3.2 により収束する．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 6,
          "tex": "m>n"
        },
        {
          "start": 13,
          "end": 16,
          "tex": "m,n"
        },
        {
          "start": 36,
          "end": 92,
          "tex": "\\displaystyle |a_m-a_n|\\leq\\sum_{j=n}^{m-1}|a_{j+1}-a_j|"
        },
        {
          "start": 94,
          "end": 137,
          "tex": "\\displaystyle \\leq C\\sum_{j=n}^{m-1}r^{j-1}"
        },
        {
          "start": 139,
          "end": 209,
          "tex": "\\displaystyle =\\frac{Cr^{n-1}(1-r^{m-n})}{1-r}\\leq\\frac{Cr^{n-1}}{1-r}"
        },
        {
          "start": 214,
          "end": 219,
          "tex": "0<r<1"
        },
        {
          "start": 232,
          "end": 242,
          "tex": "n\\to\\infty"
        },
        {
          "start": 247,
          "end": 248,
          "tex": "0"
        },
        {
          "start": 263,
          "end": 274,
          "tex": "\\varepsilon"
        },
        {
          "start": 279,
          "end": 286,
          "tex": "n\\geq N"
        },
        {
          "start": 291,
          "end": 317,
          "tex": "Cr^{n-1}/(1-r)<\\varepsilon"
        },
        {
          "start": 328,
          "end": 329,
          "tex": "N"
        },
        {
          "start": 335,
          "end": 344,
          "tex": "m>n\\geq N"
        },
        {
          "start": 349,
          "end": 370,
          "tex": "|a_m-a_n|<\\varepsilon"
        },
        {
          "start": 377,
          "end": 380,
          "tex": "m=n"
        },
        {
          "start": 389,
          "end": 390,
          "tex": "0"
        },
        {
          "start": 395,
          "end": 398,
          "tex": "n>m"
        },
        {
          "start": 405,
          "end": 408,
          "tex": "m,n"
        },
        {
          "start": 423,
          "end": 430,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-geometric-diff-error",
      "type": "paragraph",
      "text": "また，この数列の極限値を \\alpha として，上の不等式において n を固定し m\\to\\infty とすれば，第2章の極限の基本性質（絶対値については \\bigl||a_m-a_n|-|\\alpha-a_n|\\bigr|\\leq|a_m-\\alpha| と，はさみうちの原理を用いる）により，\n　\\displaystyle |\\alpha-a_n|\\leq\\frac{Cr^{n-1}}{1-r}\nが得られる．従って，極限値を知らずとも，各項が極限値にどの程度近いかを評価することができる．",
      "mathExpressions": [
        {
          "start": 13,
          "end": 19,
          "tex": "\\alpha"
        },
        {
          "start": 34,
          "end": 35,
          "tex": "n"
        },
        {
          "start": 41,
          "end": 51,
          "tex": "m\\to\\infty"
        },
        {
          "start": 78,
          "end": 128,
          "tex": "\\bigl||a_m-a_n|-|\\alpha-a_n|\\bigr|\\leq|a_m-\\alpha|"
        },
        {
          "start": 150,
          "end": 200,
          "tex": "\\displaystyle |\\alpha-a_n|\\leq\\frac{Cr^{n-1}}{1-r}"
        }
      ]
    },
    {
      "id": "ch3-recurrence-example",
      "type": "example",
      "text": "例 3.2\n漸化式\n　\\displaystyle a_1=1,\\qquad a_{n+1}=1+\\frac{1}{1+a_n}\nによって定められる数列 \\{a_n\\} の収束を示し，その極限値を求める．",
      "mathExpressions": [
        {
          "start": 11,
          "end": 63,
          "tex": "\\displaystyle a_1=1,\\qquad a_{n+1}=1+\\frac{1}{1+a_n}"
        },
        {
          "start": 76,
          "end": 83,
          "tex": "\\{a_n\\}"
        }
      ]
    },
    {
      "id": "ch3-recurrence-proof1",
      "type": "proof",
      "text": "まず，数学的帰納法により，すべての自然数 n に対して a_n\\geq1 が成り立つ．実際，a_1=1 であり，a_n\\geq1 ならば 1+a_n\\geq2 であるから a_{n+1}>1 である．特に，漸化式はすべての自然数について意味をもつ．\nまた，自然数 n\\geq2 に対して，\n　\\displaystyle |a_{n+1}-a_n|=\\left|\\frac{1}{1+a_n}-\\frac{1}{1+a_{n-1}}\\right|\n　\\displaystyle =\\frac{|a_n-a_{n-1}|}{(1+a_n)(1+a_{n-1})}\n　\\displaystyle \\leq\\frac14|a_n-a_{n-1}|\nである．|a_2-a_1|=1/2 であるから，数学的帰納法によって，すべての自然数 n について\n　\\displaystyle |a_{n+1}-a_n|\\leq\\frac12\\left(\\frac14\\right)^{n-1}\nが成り立つ．よって命題 3.4 により，この数列は収束する．",
      "mathExpressions": [
        {
          "start": 21,
          "end": 22,
          "tex": "n"
        },
        {
          "start": 28,
          "end": 36,
          "tex": "a_n\\geq1"
        },
        {
          "start": 46,
          "end": 51,
          "tex": "a_1=1"
        },
        {
          "start": 56,
          "end": 64,
          "tex": "a_n\\geq1"
        },
        {
          "start": 69,
          "end": 79,
          "tex": "1+a_n\\geq2"
        },
        {
          "start": 86,
          "end": 95,
          "tex": "a_{n+1}>1"
        },
        {
          "start": 132,
          "end": 138,
          "tex": "n\\geq2"
        },
        {
          "start": 146,
          "end": 222,
          "tex": "\\displaystyle |a_{n+1}-a_n|=\\left|\\frac{1}{1+a_n}-\\frac{1}{1+a_{n-1}}\\right|"
        },
        {
          "start": 224,
          "end": 279,
          "tex": "\\displaystyle =\\frac{|a_n-a_{n-1}|}{(1+a_n)(1+a_{n-1})}"
        },
        {
          "start": 281,
          "end": 319,
          "tex": "\\displaystyle \\leq\\frac14|a_n-a_{n-1}|"
        },
        {
          "start": 324,
          "end": 337,
          "tex": "|a_2-a_1|=1/2"
        },
        {
          "start": 363,
          "end": 364,
          "tex": "n"
        },
        {
          "start": 371,
          "end": 435,
          "tex": "\\displaystyle |a_{n+1}-a_n|\\leq\\frac12\\left(\\frac14\\right)^{n-1}"
        }
      ]
    },
    {
      "id": "ch3-recurrence-proof2",
      "type": "proof",
      "text": "その極限値を \\alpha とする．a_n\\geq1 であるから \\alpha\\geq1 である．また，漸化式の両辺の極限をとると（\\{a_{n+1}\\} は \\{a_n\\} の部分列である），\n　\\displaystyle \\alpha=1+\\frac{1}{1+\\alpha}\nとなる．これを変形すると \\alpha^2=2 であるから，\\alpha=\\sqrt{2} を得る．さらに，先の誤差評価に C=1/2，r=1/4 を代入することにより，\n　\\displaystyle |\\sqrt{2}-a_n|\\leq\\frac23\\left(\\frac14\\right)^{n-1}\nが得られる．",
      "mathExpressions": [
        {
          "start": 7,
          "end": 13,
          "tex": "\\alpha"
        },
        {
          "start": 18,
          "end": 26,
          "tex": "a_n\\geq1"
        },
        {
          "start": 33,
          "end": 44,
          "tex": "\\alpha\\geq1"
        },
        {
          "start": 66,
          "end": 77,
          "tex": "\\{a_{n+1}\\}"
        },
        {
          "start": 80,
          "end": 87,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 99,
          "end": 140,
          "tex": "\\displaystyle \\alpha=1+\\frac{1}{1+\\alpha}"
        },
        {
          "start": 154,
          "end": 164,
          "tex": "\\alpha^2=2"
        },
        {
          "start": 171,
          "end": 186,
          "tex": "\\alpha=\\sqrt{2}"
        },
        {
          "start": 203,
          "end": 208,
          "tex": "C=1/2"
        },
        {
          "start": 209,
          "end": 214,
          "tex": "r=1/4"
        },
        {
          "start": 228,
          "end": 293,
          "tex": "\\displaystyle |\\sqrt{2}-a_n|\\leq\\frac23\\left(\\frac14\\right)^{n-1}"
        }
      ]
    },
    {
      "id": "ch3-recurrence-remark",
      "type": "paragraph",
      "text": "この例のように，漸化式から極限値の満たすべき方程式を求めることと，数列が収束することを示すこととは別の問題である．Cauchy の収束判定法は後者を解決する手段を与える．"
    },
    {
      "id": "ch3-outro",
      "type": "paragraph",
      "text": "次章では数列 \\{b_n\\} に対して，和 S_n=b_1+\\cdots+b_n からなる数列 \\{S_n\\} の収束を考える．m>n ならば S_m-S_n=b_{n+1}+\\cdots+b_m であるから，Cauchy の収束判定法によれば，無限級数の収束はこの有限個の項の和を評価することによって判定できる．この事実を出発点として，級数の収束に関する理論を展開する．",
      "mathExpressions": [
        {
          "start": 7,
          "end": 14,
          "tex": "\\{b_n\\}"
        },
        {
          "start": 22,
          "end": 40,
          "tex": "S_n=b_1+\\cdots+b_n"
        },
        {
          "start": 48,
          "end": 55,
          "tex": "\\{S_n\\}"
        },
        {
          "start": 64,
          "end": 67,
          "tex": "m>n"
        },
        {
          "start": 72,
          "end": 98,
          "tex": "S_m-S_n=b_{n+1}+\\cdots+b_m"
        }
      ]
    },
    {
      "id": "ch4",
      "type": "heading",
      "text": "第4章　級数"
    },
    {
      "id": "ch4-intro",
      "type": "paragraph",
      "text": "第3章では，数列の極限値をあらかじめ知らずとも，その数列が収束することを示すことができることを学んだ．本章ではこの結果を無限級数に適用する．また，有限個の数の和に対して成り立つ演算の性質が，無限級数に対しても成り立つか否かを調べる．"
    },
    {
      "id": "ch4-sec1",
      "type": "subheading",
      "text": "4.1　級数の収束"
    },
    {
      "id": "ch4-series-def",
      "type": "definition",
      "text": "定義（級数）\n実数からなる数列 \\{a_n\\} に対し，各自然数 n について\n　\\displaystyle S_n=\\sum_{k=1}^{n}a_k\nとおく．S_n を第 n 部分和という．数列 \\{S_n\\} が収束するとき，級数 \\displaystyle\\sum_{n=1}^{\\infty}a_n は収束するという．このとき，その極限値を級数の和といい，\n　\\displaystyle\\sum_{n=1}^{\\infty}a_n=\\lim_{n\\to\\infty}S_n\nと書く．数列 \\{S_n\\} が収束しないとき，この級数は発散するという．",
      "mathExpressions": [
        {
          "start": 16,
          "end": 23,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 33,
          "end": 34,
          "tex": "n"
        },
        {
          "start": 41,
          "end": 76,
          "tex": "\\displaystyle S_n=\\sum_{k=1}^{n}a_k"
        },
        {
          "start": 81,
          "end": 84,
          "tex": "S_n"
        },
        {
          "start": 88,
          "end": 89,
          "tex": "n"
        },
        {
          "start": 100,
          "end": 107,
          "tex": "\\{S_n\\}"
        },
        {
          "start": 119,
          "end": 154,
          "tex": "\\displaystyle\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 185,
          "end": 241,
          "tex": "\\displaystyle\\sum_{n=1}^{\\infty}a_n=\\lim_{n\\to\\infty}S_n"
        },
        {
          "start": 249,
          "end": 256,
          "tex": "\\{S_n\\}"
        }
      ]
    },
    {
      "id": "ch4-start-index",
      "type": "paragraph",
      "text": "添字を 0 から始める級数についても同様に定義する．有限個の項を加えたり除いたりしても級数の収束・発散は変わらない．高等学校で学んだ等比級数の収束およびその和の公式は，本部では既知のものとして用いる．",
      "mathExpressions": [
        {
          "start": 4,
          "end": 5,
          "tex": "0"
        }
      ]
    },
    {
      "id": "ch4-cauchy",
      "type": "theorem",
      "text": "定理 4.1（級数に対するCauchyの収束判定法）\n級数 \\sum_{n=1}^{\\infty}a_n が収束するための必要十分条件は，任意の正の実数 \\varepsilon に対して，ある自然数 N が存在し，m>n\\geq N なるすべての自然数 m,n に対して\n　\\displaystyle\\left|\\sum_{k=n+1}^{m}a_k\\right|<\\varepsilon\nが成り立つことである．",
      "mathExpressions": [
        {
          "start": 30,
          "end": 52,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 77,
          "end": 88,
          "tex": "\\varepsilon"
        },
        {
          "start": 100,
          "end": 101,
          "tex": "N"
        },
        {
          "start": 107,
          "end": 116,
          "tex": "m>n\\geq N"
        },
        {
          "start": 127,
          "end": 130,
          "tex": "m,n"
        },
        {
          "start": 137,
          "end": 194,
          "tex": "\\displaystyle\\left|\\sum_{k=n+1}^{m}a_k\\right|<\\varepsilon"
        }
      ]
    },
    {
      "id": "ch4-cauchy-proof",
      "type": "proof",
      "text": "証明　m>n ならば \\displaystyle S_m-S_n=\\sum_{k=n+1}^{m}a_k である．したがって定理の条件は，部分和の数列 \\{S_n\\} が Cauchy 列であることにほかならない．定理 3.2 により，これは \\{S_n\\} が収束するための必要十分条件である．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 6,
          "tex": "m>n"
        },
        {
          "start": 11,
          "end": 52,
          "tex": "\\displaystyle S_m-S_n=\\sum_{k=n+1}^{m}a_k"
        },
        {
          "start": 76,
          "end": 83,
          "tex": "\\{S_n\\}"
        },
        {
          "start": 122,
          "end": 129,
          "tex": "\\{S_n\\}"
        }
      ]
    },
    {
      "id": "ch4-term",
      "type": "theorem",
      "text": "系 4.1\n級数 \\sum_{n=1}^{\\infty}a_n が収束するならば，\\displaystyle\\lim_{n\\to\\infty}a_n=0 である．",
      "mathExpressions": [
        {
          "start": 9,
          "end": 31,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 41,
          "end": 76,
          "tex": "\\displaystyle\\lim_{n\\to\\infty}a_n=0"
        }
      ]
    },
    {
      "id": "ch4-term-proof",
      "type": "proof",
      "text": "証明　級数の和を S とすると，\\{S_n\\} と \\{S_{n+1}\\} はともに S に収束する（命題 3.1）．従って a_{n+1}=S_{n+1}-S_n\\to0 である．有限個の項は極限に影響しないから a_n\\to0 である．",
      "mathExpressions": [
        {
          "start": 9,
          "end": 10,
          "tex": "S"
        },
        {
          "start": 16,
          "end": 23,
          "tex": "\\{S_n\\}"
        },
        {
          "start": 26,
          "end": 37,
          "tex": "\\{S_{n+1}\\}"
        },
        {
          "start": 43,
          "end": 44,
          "tex": "S"
        },
        {
          "start": 63,
          "end": 86,
          "tex": "a_{n+1}=S_{n+1}-S_n\\to0"
        },
        {
          "start": 108,
          "end": 115,
          "tex": "a_n\\to0"
        }
      ]
    },
    {
      "id": "ch4-harmonic",
      "type": "example",
      "text": "例 4.1（調和級数）\n系 4.1 の逆は成り立たない．例えば，1/n\\to0 であるが，級数 \\displaystyle\\sum_{n=1}^{\\infty}\\frac1n は発散する．",
      "mathExpressions": [
        {
          "start": 32,
          "end": 39,
          "tex": "1/n\\to0"
        },
        {
          "start": 48,
          "end": 87,
          "tex": "\\displaystyle\\sum_{n=1}^{\\infty}\\frac1n"
        }
      ]
    },
    {
      "id": "ch4-harmonic-proof",
      "type": "proof",
      "text": "実際，任意の自然数 n に対して\n　\\displaystyle\\sum_{k=n+1}^{2n}\\frac1k\\geq n\\cdot\\frac1{2n}=\\frac12\nであるから，\\varepsilon=1/2 とすると定理 4.1 の条件は成り立たない．この級数を調和級数という．",
      "mathExpressions": [
        {
          "start": 10,
          "end": 11,
          "tex": "n"
        },
        {
          "start": 18,
          "end": 84,
          "tex": "\\displaystyle\\sum_{k=n+1}^{2n}\\frac1k\\geq n\\cdot\\frac1{2n}=\\frac12"
        },
        {
          "start": 91,
          "end": 106,
          "tex": "\\varepsilon=1/2"
        }
      ]
    },
    {
      "id": "ch4-harmonic-remark",
      "type": "paragraph",
      "text": "一般の項が 0 に近づくことは収束の必要条件にすぎない．級数の収束を示すには，無限に多くの項が加えられることによる影響を制御しなければならない．",
      "mathExpressions": [
        {
          "start": 6,
          "end": 7,
          "tex": "0"
        }
      ]
    },
    {
      "id": "ch4-sec2",
      "type": "subheading",
      "text": "4.2　非負項級数"
    },
    {
      "id": "ch4-positive-def",
      "type": "definition",
      "text": "定義（非負項級数）\nすべての自然数 n に対して a_n\\geq0 であるとき，級数 \\sum_{n=1}^{\\infty}a_n を非負項級数という．",
      "mathExpressions": [
        {
          "start": 18,
          "end": 19,
          "tex": "n"
        },
        {
          "start": 25,
          "end": 33,
          "tex": "a_n\\geq0"
        },
        {
          "start": 43,
          "end": 65,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        }
      ]
    },
    {
      "id": "ch4-positive",
      "type": "theorem",
      "text": "命題 4.1\n非負項級数が収束するための必要十分条件は，その部分和の数列が上に有界であることである．"
    },
    {
      "id": "ch4-positive-proof",
      "type": "proof",
      "text": "証明　必要性は，収束する数列が有界であることから従う．一方，非負項級数の部分和の数列は S_{n+1}-S_n=a_{n+1}\\geq0 により単調増加である．したがって，それが上に有界であれば単調収束定理によって収束する．",
      "mathExpressions": [
        {
          "start": 44,
          "end": 68,
          "tex": "S_{n+1}-S_n=a_{n+1}\\geq0"
        }
      ]
    },
    {
      "id": "ch4-comparison",
      "type": "theorem",
      "text": "定理 4.2（比較判定法）\n非負項級数 \\sum_{n=1}^{\\infty}a_n，\\sum_{n=1}^{\\infty}b_n に対し，ある自然数 N が存在し，n\\geq N なるすべての自然数 n に対して a_n\\leq b_n が成り立つとする．このとき，\\sum_{n=1}^{\\infty}b_n が収束すれば \\sum_{n=1}^{\\infty}a_n も収束する．",
      "mathExpressions": [
        {
          "start": 20,
          "end": 42,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 43,
          "end": 65,
          "tex": "\\sum_{n=1}^{\\infty}b_n"
        },
        {
          "start": 76,
          "end": 77,
          "tex": "N"
        },
        {
          "start": 83,
          "end": 90,
          "tex": "n\\geq N"
        },
        {
          "start": 101,
          "end": 102,
          "tex": "n"
        },
        {
          "start": 108,
          "end": 119,
          "tex": "a_n\\leq b_n"
        },
        {
          "start": 134,
          "end": 156,
          "tex": "\\sum_{n=1}^{\\infty}b_n"
        },
        {
          "start": 164,
          "end": 186,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        }
      ]
    },
    {
      "id": "ch4-comparison-proof",
      "type": "proof",
      "text": "証明　有限個の項の有無は級数の収束に影響しないので，最初からすべての自然数 n に対して 0\\leq a_n\\leq b_n が成り立つとしてよい．\\sum_{n=1}^{\\infty}b_n の和を B とすれば，非負性と極限の大小関係により，各自然数 n に対して\n　\\displaystyle 0\\leq\\sum_{k=1}^{n}a_k\\leq\\sum_{k=1}^{n}b_k\\leq B\nである．したがって命題 4.1 によって \\sum_{n=1}^{\\infty}a_n は収束する．",
      "mathExpressions": [
        {
          "start": 38,
          "end": 39,
          "tex": "n"
        },
        {
          "start": 45,
          "end": 62,
          "tex": "0\\leq a_n\\leq b_n"
        },
        {
          "start": 74,
          "end": 96,
          "tex": "\\sum_{n=1}^{\\infty}b_n"
        },
        {
          "start": 101,
          "end": 102,
          "tex": "B"
        },
        {
          "start": 128,
          "end": 129,
          "tex": "n"
        },
        {
          "start": 136,
          "end": 199,
          "tex": "\\displaystyle 0\\leq\\sum_{k=1}^{n}a_k\\leq\\sum_{k=1}^{n}b_k\\leq B"
        },
        {
          "start": 221,
          "end": 243,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        }
      ]
    },
    {
      "id": "ch4-comparison-remark",
      "type": "paragraph",
      "text": "定理 4.2 の対偶をとれば，\\sum a_n が発散するならば \\sum b_n も発散する．このように，収束についてはより大きな非負項級数と比較し，発散についてはより小さな非負項級数と比較すればよい．",
      "mathExpressions": [
        {
          "start": 15,
          "end": 23,
          "tex": "\\sum a_n"
        },
        {
          "start": 33,
          "end": 41,
          "tex": "\\sum b_n"
        }
      ]
    },
    {
      "id": "ch4-sec3",
      "type": "subheading",
      "text": "4.3　絶対収束と収束判定法"
    },
    {
      "id": "ch4-abs-def",
      "type": "definition",
      "text": "定義（絶対収束）\n級数 \\sum_{n=1}^{\\infty}a_n に対し，非負項級数 \\sum_{n=1}^{\\infty}|a_n| が収束するとき，もとの級数は絶対収束するという．",
      "mathExpressions": [
        {
          "start": 12,
          "end": 34,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 45,
          "end": 69,
          "tex": "\\sum_{n=1}^{\\infty}|a_n|"
        }
      ]
    },
    {
      "id": "ch4-abs",
      "type": "theorem",
      "text": "定理 4.3\n絶対収束する級数は収束する．"
    },
    {
      "id": "ch4-abs-proof",
      "type": "proof",
      "text": "証明　\\sum_{n=1}^{\\infty}|a_n| が収束するとする．任意の正の実数 \\varepsilon に対し，定理 4.1 によって，m>n\\geq N なるすべての自然数 m,n に対して \\sum_{k=n+1}^{m}|a_k|<\\varepsilon が成り立つような自然数 N をとれる．三角不等式により，\n　\\displaystyle\\left|\\sum_{k=n+1}^{m}a_k\\right|\\leq\\sum_{k=n+1}^{m}|a_k|<\\varepsilon\nとなる．従って再び定理 4.1 によって \\sum_{n=1}^{\\infty}a_n は収束する．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 27,
          "tex": "\\sum_{n=1}^{\\infty}|a_n|"
        },
        {
          "start": 45,
          "end": 56,
          "tex": "\\varepsilon"
        },
        {
          "start": 73,
          "end": 82,
          "tex": "m>n\\geq N"
        },
        {
          "start": 93,
          "end": 96,
          "tex": "m,n"
        },
        {
          "start": 102,
          "end": 135,
          "tex": "\\sum_{k=n+1}^{m}|a_k|<\\varepsilon"
        },
        {
          "start": 148,
          "end": 149,
          "tex": "N"
        },
        {
          "start": 166,
          "end": 248,
          "tex": "\\displaystyle\\left|\\sum_{k=n+1}^{m}a_k\\right|\\leq\\sum_{k=n+1}^{m}|a_k|<\\varepsilon"
        },
        {
          "start": 270,
          "end": 292,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        }
      ]
    },
    {
      "id": "ch4-abs-bound",
      "type": "theorem",
      "text": "系 4.2\n級数 \\sum_{n=1}^{\\infty}a_n が絶対収束するならば，各自然数 n に対して\n　\\displaystyle\\left|\\sum_{k=1}^{\\infty}a_k-\\sum_{k=1}^{n}a_k\\right|\\leq\\sum_{k=n+1}^{\\infty}|a_k|\nが成り立つ．",
      "mathExpressions": [
        {
          "start": 9,
          "end": 31,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 48,
          "end": 49,
          "tex": "n"
        },
        {
          "start": 56,
          "end": 152,
          "tex": "\\displaystyle\\left|\\sum_{k=1}^{\\infty}a_k-\\sum_{k=1}^{n}a_k\\right|\\leq\\sum_{k=n+1}^{\\infty}|a_k|"
        }
      ]
    },
    {
      "id": "ch4-abs-bound-proof",
      "type": "proof",
      "text": "証明　m>n として \\left|\\sum_{k=n+1}^{m}a_k\\right|\\leq\\sum_{k=n+1}^{m}|a_k| において m\\to\\infty とすればよい．絶対値の極限については第3章で用いた不等式 \\bigl||x|-|y|\\bigr|\\leq|x-y| と，はさみうちの原理から従う．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 6,
          "tex": "m>n"
        },
        {
          "start": 11,
          "end": 68,
          "tex": "\\left|\\sum_{k=n+1}^{m}a_k\\right|\\leq\\sum_{k=n+1}^{m}|a_k|"
        },
        {
          "start": 74,
          "end": 84,
          "tex": "m\\to\\infty"
        },
        {
          "start": 114,
          "end": 142,
          "tex": "\\bigl||x|-|y|\\bigr|\\leq|x-y|"
        }
      ]
    },
    {
      "id": "ch4-majorant",
      "type": "paragraph",
      "text": "特に，|a_n|\\leq b_n が十分大きいすべての自然数 n について成り立ち，非負項級数 \\sum b_n が収束するならば，比較判定法と定理 4.3 により \\sum a_n は絶対収束する．以後，符号の定まらない級数についても，その絶対値を非負項級数と比較することによって収束を調べることができる．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 16,
          "tex": "|a_n|\\leq b_n"
        },
        {
          "start": 31,
          "end": 32,
          "tex": "n"
        },
        {
          "start": 48,
          "end": 56,
          "tex": "\\sum b_n"
        },
        {
          "start": 83,
          "end": 91,
          "tex": "\\sum a_n"
        }
      ]
    },
    {
      "id": "ch4-ratio-intro",
      "type": "paragraph",
      "text": "比較の対象として等比級数を選ぶことにより，次の判定法が得られる．"
    },
    {
      "id": "ch4-ratio",
      "type": "theorem",
      "text": "定理 4.4（比の判定法）\n実数からなる数列 \\{a_n\\} について，十分大きいすべての自然数 n に対して a_n\\ne0 であるとする．\n　\\displaystyle\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=r\nが存在するとき，r<1 ならば級数 \\sum a_n は絶対収束し，r>1 ならば発散する．",
      "mathExpressions": [
        {
          "start": 23,
          "end": 30,
          "tex": "\\{a_n\\}"
        },
        {
          "start": 49,
          "end": 50,
          "tex": "n"
        },
        {
          "start": 56,
          "end": 63,
          "tex": "a_n\\ne0"
        },
        {
          "start": 73,
          "end": 137,
          "tex": "\\displaystyle\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=r"
        },
        {
          "start": 146,
          "end": 149,
          "tex": "r<1"
        },
        {
          "start": 156,
          "end": 164,
          "tex": "\\sum a_n"
        },
        {
          "start": 172,
          "end": 175,
          "tex": "r>1"
        }
      ]
    },
    {
      "id": "ch4-ratio-proof",
      "type": "proof",
      "text": "証明　r<1 のとき，r<q<1 なる実数 q をとる．極限の定義によって，n\\geq N ならば a_n\\ne0 かつ |a_{n+1}/a_n|\\leq q となるような自然数 N が存在する．数学的帰納法により，\n　\\displaystyle |a_{N+k}|\\leq|a_N|q^k\\quad(k=0,1,2,\\ldots)\nである．b_k=|a_N|q^k とすれば，\\sum_{k=0}^{\\infty}b_k は収束するので，比較判定法により \\sum_{n=1}^{\\infty}|a_n| は収束する．\nr>1 のときは，1<q<r として同様に十分大きな N に対して |a_{N+k}|\\geq|a_N|q^k が成り立つ．従って a_n\\to0 は成り立たず，系 4.1 によって級数は発散する．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 6,
          "tex": "r<1"
        },
        {
          "start": 11,
          "end": 16,
          "tex": "r<q<1"
        },
        {
          "start": 22,
          "end": 23,
          "tex": "q"
        },
        {
          "start": 38,
          "end": 45,
          "tex": "n\\geq N"
        },
        {
          "start": 50,
          "end": 57,
          "tex": "a_n\\ne0"
        },
        {
          "start": 61,
          "end": 80,
          "tex": "|a_{n+1}/a_n|\\leq q"
        },
        {
          "start": 91,
          "end": 92,
          "tex": "N"
        },
        {
          "start": 111,
          "end": 167,
          "tex": "\\displaystyle |a_{N+k}|\\leq|a_N|q^k\\quad(k=0,1,2,\\ldots)"
        },
        {
          "start": 172,
          "end": 184,
          "tex": "b_k=|a_N|q^k"
        },
        {
          "start": 190,
          "end": 212,
          "tex": "\\sum_{k=0}^{\\infty}b_k"
        },
        {
          "start": 230,
          "end": 254,
          "tex": "\\sum_{n=1}^{\\infty}|a_n|"
        },
        {
          "start": 262,
          "end": 265,
          "tex": "r>1"
        },
        {
          "start": 271,
          "end": 276,
          "tex": "1<q<r"
        },
        {
          "start": 289,
          "end": 290,
          "tex": "N"
        },
        {
          "start": 296,
          "end": 317,
          "tex": "|a_{N+k}|\\geq|a_N|q^k"
        },
        {
          "start": 328,
          "end": 335,
          "tex": "a_n\\to0"
        }
      ]
    },
    {
      "id": "ch4-tests-boundary",
      "type": "paragraph",
      "text": "r=1 の場合には収束・発散のいずれも起こり得る．調和級数は発散するが，級数 \\sum_{n=1}^{\\infty}1/n^2 は，n\\geq2 に対する\n　\\displaystyle \\frac1{n^2}\\leq\\frac1{n(n-1)}=\\frac1{n-1}-\\frac1n\nと比較判定法により収束する．いずれの級数についても比の極限は 1 である．",
      "mathExpressions": [
        {
          "start": 0,
          "end": 3,
          "tex": "r=1"
        },
        {
          "start": 39,
          "end": 63,
          "tex": "\\sum_{n=1}^{\\infty}1/n^2"
        },
        {
          "start": 66,
          "end": 72,
          "tex": "n\\geq2"
        },
        {
          "start": 79,
          "end": 142,
          "tex": "\\displaystyle \\frac1{n^2}\\leq\\frac1{n(n-1)}=\\frac1{n-1}-\\frac1n"
        },
        {
          "start": 174,
          "end": 175,
          "tex": "1"
        }
      ]
    },
    {
      "id": "ch4-exp-example",
      "type": "example",
      "text": "例 4.2\n任意の実数 x に対して，級数\n　\\displaystyle\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}\nは絶対収束する．x=0 の場合は明らかである（第 0 項は 1 とする）．x\\ne0 の場合，\n　\\displaystyle\\left|\\frac{x^{n+1}/(n+1)!}{x^n/n!}\\right|=\\frac{|x|}{n+1}\\to0\nであるから，比の判定法によって絶対収束する．\nこの級数の和が指数関数 e^x に一致することは，収束の証明だけからは分からない．そのことは後に Taylor 級数の理論において明らかにする．",
      "mathExpressions": [
        {
          "start": 12,
          "end": 13,
          "tex": "x"
        },
        {
          "start": 23,
          "end": 69,
          "tex": "\\displaystyle\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}"
        },
        {
          "start": 78,
          "end": 81,
          "tex": "x=0"
        },
        {
          "start": 95,
          "end": 96,
          "tex": "0"
        },
        {
          "start": 100,
          "end": 101,
          "tex": "1"
        },
        {
          "start": 107,
          "end": 112,
          "tex": "x\\ne0"
        },
        {
          "start": 119,
          "end": 194,
          "tex": "\\displaystyle\\left|\\frac{x^{n+1}/(n+1)!}{x^n/n!}\\right|=\\frac{|x|}{n+1}\\to0"
        },
        {
          "start": 230,
          "end": 233,
          "tex": "e^x"
        }
      ]
    },
    {
      "id": "ch4-sec4",
      "type": "subheading",
      "text": "4.4　条件収束と交代級数"
    },
    {
      "id": "ch4-conditional-def",
      "type": "definition",
      "text": "定義（条件収束）\n級数 \\sum_{n=1}^{\\infty}a_n が収束し，\\sum_{n=1}^{\\infty}|a_n| が発散するとき，もとの級数は条件収束するという．",
      "mathExpressions": [
        {
          "start": 12,
          "end": 34,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 40,
          "end": 64,
          "tex": "\\sum_{n=1}^{\\infty}|a_n|"
        }
      ]
    },
    {
      "id": "ch4-alternating",
      "type": "theorem",
      "text": "定理 4.5（交代級数の判定法）\n非負の実数からなる単調減少数列 \\{b_n\\} が 0 に収束するならば，級数\n　\\displaystyle\\sum_{n=1}^{\\infty}(-1)^{n-1}b_n\nは収束する．",
      "mathExpressions": [
        {
          "start": 33,
          "end": 40,
          "tex": "\\{b_n\\}"
        },
        {
          "start": 43,
          "end": 44,
          "tex": "0"
        },
        {
          "start": 58,
          "end": 103,
          "tex": "\\displaystyle\\sum_{n=1}^{\\infty}(-1)^{n-1}b_n"
        }
      ]
    },
    {
      "id": "ch4-alternating-proof",
      "type": "proof",
      "text": "証明　m>n なる自然数 m,n に対して，\n　\\displaystyle 0\\leq b_{n+1}-b_{n+2}+\\cdots+(-1)^{m-n-1}b_m\\leq b_{n+1}\nが成り立つ．実際，項数が一つのときは明らかであり，項数が二つ以上のときは，第2項以降の符号を逆にした交代和が 0 以上 b_{n+2} 以下であることから，項数についての数学的帰納法により従う．従って，\n　\\displaystyle\\left|\\sum_{k=n+1}^m(-1)^{k-1}b_k\\right|\\leq b_{n+1}\nである．b_{n+1}\\to0 であるから，級数に対する Cauchy の収束判定法（定理 4.1）によって収束する．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 6,
          "tex": "m>n"
        },
        {
          "start": 13,
          "end": 16,
          "tex": "m,n"
        },
        {
          "start": 24,
          "end": 94,
          "tex": "\\displaystyle 0\\leq b_{n+1}-b_{n+2}+\\cdots+(-1)^{m-n-1}b_m\\leq b_{n+1}"
        },
        {
          "start": 150,
          "end": 151,
          "tex": "0"
        },
        {
          "start": 155,
          "end": 162,
          "tex": "b_{n+2}"
        },
        {
          "start": 198,
          "end": 263,
          "tex": "\\displaystyle\\left|\\sum_{k=n+1}^m(-1)^{k-1}b_k\\right|\\leq b_{n+1}"
        },
        {
          "start": 268,
          "end": 279,
          "tex": "b_{n+1}\\to0"
        }
      ]
    },
    {
      "id": "ch4-alternating-err",
      "type": "paragraph",
      "text": "上の不等式において m\\to\\infty とすれば，級数の和を S，第 n 部分和を S_n として，\n　|S-S_n|\\leq b_{n+1}\nを得る．",
      "mathExpressions": [
        {
          "start": 10,
          "end": 20,
          "tex": "m\\to\\infty"
        },
        {
          "start": 32,
          "end": 33,
          "tex": "S"
        },
        {
          "start": 36,
          "end": 37,
          "tex": "n"
        },
        {
          "start": 43,
          "end": 46,
          "tex": "S_n"
        },
        {
          "start": 53,
          "end": 72,
          "tex": "|S-S_n|\\leq b_{n+1}"
        }
      ]
    },
    {
      "id": "ch4-alternating-ex",
      "type": "example",
      "text": "例 4.3\n交代調和級数\n　\\displaystyle 1-\\frac12+\\frac13-\\frac14+\\cdots=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}n\nは定理 4.5 により収束する．一方，その各項の絶対値からなる級数は調和級数であって発散する．従ってこの級数は条件収束する．",
      "mathExpressions": [
        {
          "start": 14,
          "end": 98,
          "tex": "\\displaystyle 1-\\frac12+\\frac13-\\frac14+\\cdots=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}n"
        }
      ]
    },
    {
      "id": "ch4-sec5",
      "type": "subheading",
      "text": "4.5　級数の演算"
    },
    {
      "id": "ch4-linear",
      "type": "theorem",
      "text": "命題 4.2\n収束する二つの級数 \\sum_{n=1}^{\\infty}a_n，\\sum_{n=1}^{\\infty}b_n と任意の実数 \\lambda,\\mu に対して，級数 \\sum_{n=1}^{\\infty}(\\lambda a_n+\\mu b_n) は収束し，\n　\\displaystyle\\sum_{n=1}^{\\infty}(\\lambda a_n+\\mu b_n)=\\lambda\\sum_{n=1}^{\\infty}a_n+\\mu\\sum_{n=1}^{\\infty}b_n\nが成り立つ．",
      "mathExpressions": [
        {
          "start": 17,
          "end": 39,
          "tex": "\\sum_{n=1}^{\\infty}a_n"
        },
        {
          "start": 40,
          "end": 62,
          "tex": "\\sum_{n=1}^{\\infty}b_n"
        },
        {
          "start": 70,
          "end": 81,
          "tex": "\\lambda,\\mu"
        },
        {
          "start": 90,
          "end": 130,
          "tex": "\\sum_{n=1}^{\\infty}(\\lambda a_n+\\mu b_n)"
        },
        {
          "start": 138,
          "end": 247,
          "tex": "\\displaystyle\\sum_{n=1}^{\\infty}(\\lambda a_n+\\mu b_n)=\\lambda\\sum_{n=1}^{\\infty}a_n+\\mu\\sum_{n=1}^{\\infty}b_n"
        }
      ]
    },
    {
      "id": "ch4-linear-proof",
      "type": "proof",
      "text": "証明　有限和について\n　\\displaystyle\\sum_{k=1}^{n}(\\lambda a_k+\\mu b_k)=\\lambda\\sum_{k=1}^{n}a_k+\\mu\\sum_{k=1}^{n}b_k\nであるから，両辺の極限をとればよい．",
      "mathExpressions": [
        {
          "start": 12,
          "end": 106,
          "tex": "\\displaystyle\\sum_{k=1}^{n}(\\lambda a_k+\\mu b_k)=\\lambda\\sum_{k=1}^{n}a_k+\\mu\\sum_{k=1}^{n}b_k"
        }
      ]
    },
    {
      "id": "ch4-product-intro",
      "type": "paragraph",
      "text": "二つの級数の積については，和の場合ほど単純ではない．後に整級数の積を考えることを見据えて，本節では添字を 0 から始める．有限の多項式の積における同じ次数の項をまとめる操作に倣って，級数の積を次のように定義する．",
      "mathExpressions": [
        {
          "start": 53,
          "end": 54,
          "tex": "0"
        }
      ]
    },
    {
      "id": "ch4-product-def",
      "type": "definition",
      "text": "定義（Cauchy積）\n二つの級数 \\sum_{n=0}^{\\infty}a_n，\\sum_{n=0}^{\\infty}b_n に対し，\n　\\displaystyle c_n=\\sum_{k=0}^{n}a_kb_{n-k}\\quad(n=0,1,2,\\ldots)\nとおく．級数 \\sum_{n=0}^{\\infty}c_n を二つの級数の Cauchy 積という．",
      "mathExpressions": [
        {
          "start": 18,
          "end": 40,
          "tex": "\\sum_{n=0}^{\\infty}a_n"
        },
        {
          "start": 41,
          "end": 63,
          "tex": "\\sum_{n=0}^{\\infty}b_n"
        },
        {
          "start": 70,
          "end": 133,
          "tex": "\\displaystyle c_n=\\sum_{k=0}^{n}a_kb_{n-k}\\quad(n=0,1,2,\\ldots)"
        },
        {
          "start": 141,
          "end": 163,
          "tex": "\\sum_{n=0}^{\\infty}c_n"
        }
      ]
    },
    {
      "id": "ch4-product",
      "type": "theorem",
      "text": "定理 4.6（絶対収束する級数のCauchy積）\n二つの級数 \\sum_{n=0}^{\\infty}a_n，\\sum_{n=0}^{\\infty}b_n がともに絶対収束するならば，その Cauchy 積 \\sum_{n=0}^{\\infty}c_n も絶対収束し，\n　\\displaystyle\\sum_{n=0}^{\\infty}c_n=\\left(\\sum_{n=0}^{\\infty}a_n\\right)\\left(\\sum_{n=0}^{\\infty}b_n\\right)\nが成り立つ．",
      "mathExpressions": [
        {
          "start": 31,
          "end": 53,
          "tex": "\\sum_{n=0}^{\\infty}a_n"
        },
        {
          "start": 54,
          "end": 76,
          "tex": "\\sum_{n=0}^{\\infty}b_n"
        },
        {
          "start": 103,
          "end": 125,
          "tex": "\\sum_{n=0}^{\\infty}c_n"
        },
        {
          "start": 135,
          "end": 241,
          "tex": "\\displaystyle\\sum_{n=0}^{\\infty}c_n=\\left(\\sum_{n=0}^{\\infty}a_n\\right)\\left(\\sum_{n=0}^{\\infty}b_n\\right)"
        }
      ]
    },
    {
      "id": "ch4-product-proof1",
      "type": "proof",
      "text": "証明　\\displaystyle P=\\sum_{n=0}^{\\infty}|a_n|,\\quad Q=\\sum_{n=0}^{\\infty}|b_n| とおく．三角不等式により，任意の非負整数 n について，\n　\\displaystyle\\sum_{j=0}^{n}|c_j|\\leq\\sum_{j=0}^{n}\\sum_{k=0}^{j}|a_k||b_{j-k}|\n　\\displaystyle\\leq\\left(\\sum_{k=0}^{n}|a_k|\\right)\\left(\\sum_{\\ell=0}^{n}|b_\\ell|\\right)\\leq PQ\nである．二番目の不等式は，右辺の積を展開すると左辺の二重和に現れるすべての項が含まれ，残りの項も非負であることから従う．従って命題 4.1 により \\sum|c_n| は収束し，定理 4.3 によって \\sum c_n は収束する．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 76,
          "tex": "\\displaystyle P=\\sum_{n=0}^{\\infty}|a_n|,\\quad Q=\\sum_{n=0}^{\\infty}|b_n|"
        },
        {
          "start": 98,
          "end": 99,
          "tex": "n"
        },
        {
          "start": 107,
          "end": 185,
          "tex": "\\displaystyle\\sum_{j=0}^{n}|c_j|\\leq\\sum_{j=0}^{n}\\sum_{k=0}^{j}|a_k||b_{j-k}|"
        },
        {
          "start": 187,
          "end": 281,
          "tex": "\\displaystyle\\leq\\left(\\sum_{k=0}^{n}|a_k|\\right)\\left(\\sum_{\\ell=0}^{n}|b_\\ell|\\right)\\leq PQ"
        },
        {
          "start": 356,
          "end": 365,
          "tex": "\\sum|c_n|"
        },
        {
          "start": 383,
          "end": 391,
          "tex": "\\sum c_n"
        }
      ]
    },
    {
      "id": "ch4-product-proof2",
      "type": "proof",
      "text": "次に，\\displaystyle A_n=\\sum_{k=0}^{n}a_k,\\quad B_n=\\sum_{k=0}^{n}b_k,\\quad C_n=\\sum_{k=0}^{n}c_k とおき，それぞれの極限値を A,B,C とする．A_{2m}B_{2m} を展開すると，そのうち添字の和が 2m 以下である項の和が C_{2m} である．残りの項 a_kb_\\ell は k+\\ell>2m を満たすから，少なくとも一方の添字が m より大きい．よって，\n　\\displaystyle |A_{2m}B_{2m}-C_{2m}|\\leq Q\\sum_{k=m+1}^{2m}|a_k|+P\\sum_{\\ell=m+1}^{2m}|b_\\ell|\nである．右辺は絶対収束の仮定によって m\\to\\infty のとき 0 に収束する．左辺の差の極限は AB-C であるから，はさみうちの原理により AB-C=0 を得る．",
      "mathExpressions": [
        {
          "start": 3,
          "end": 94,
          "tex": "\\displaystyle A_n=\\sum_{k=0}^{n}a_k,\\quad B_n=\\sum_{k=0}^{n}b_k,\\quad C_n=\\sum_{k=0}^{n}c_k"
        },
        {
          "start": 109,
          "end": 114,
          "tex": "A,B,C"
        },
        {
          "start": 119,
          "end": 131,
          "tex": "A_{2m}B_{2m}"
        },
        {
          "start": 149,
          "end": 151,
          "tex": "2m"
        },
        {
          "start": 162,
          "end": 168,
          "tex": "C_{2m}"
        },
        {
          "start": 178,
          "end": 187,
          "tex": "a_kb_\\ell"
        },
        {
          "start": 190,
          "end": 199,
          "tex": "k+\\ell>2m"
        },
        {
          "start": 219,
          "end": 220,
          "tex": "m"
        },
        {
          "start": 233,
          "end": 326,
          "tex": "\\displaystyle |A_{2m}B_{2m}-C_{2m}|\\leq Q\\sum_{k=m+1}^{2m}|a_k|+P\\sum_{\\ell=m+1}^{2m}|b_\\ell|"
        },
        {
          "start": 346,
          "end": 356,
          "tex": "m\\to\\infty"
        },
        {
          "start": 361,
          "end": 362,
          "tex": "0"
        },
        {
          "start": 378,
          "end": 382,
          "tex": "AB-C"
        },
        {
          "start": 401,
          "end": 407,
          "tex": "AB-C=0"
        }
      ]
    },
    {
      "id": "ch4-product-example",
      "type": "example",
      "text": "例 4.4\n|x|<1 のとき，\n　\\displaystyle\\sum_{n=0}^{\\infty}(n+1)x^n=\\frac{1}{(1-x)^2}\nである．実際，等比級数 \\sum_{n=0}^{\\infty}x^n は絶対収束し，その和は 1/(1-x) である．この級数とそれ自身との Cauchy 積の一般の項は\n　\\displaystyle c_n=\\sum_{k=0}^{n}x^kx^{n-k}=(n+1)x^n\nであるから，定理 4.6 によって上の等式を得る．",
      "mathExpressions": [
        {
          "start": 6,
          "end": 11,
          "tex": "|x|<1"
        },
        {
          "start": 18,
          "end": 76,
          "tex": "\\displaystyle\\sum_{n=0}^{\\infty}(n+1)x^n=\\frac{1}{(1-x)^2}"
        },
        {
          "start": 89,
          "end": 111,
          "tex": "\\sum_{n=0}^{\\infty}x^n"
        },
        {
          "start": 124,
          "end": 131,
          "tex": "1/(1-x)"
        },
        {
          "start": 164,
          "end": 215,
          "tex": "\\displaystyle c_n=\\sum_{k=0}^{n}x^kx^{n-k}=(n+1)x^n"
        }
      ]
    },
    {
      "id": "ch4-outro",
      "type": "paragraph",
      "text": "本章では，級数の収束および演算に関する基本的な性質を調べた．次章では，関数級数の和が定める関数を調べるための準備として，関数の連続性を考える．"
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
    },
    "chapter4": {
      "purpose": "校正0.7.0と簡潔化方針により保留。必要になった時のみ再利用し、番号を再調整する。",
      "blocks": [
        {
          "id": "ch4-geom",
          "type": "example",
          "text": "例 4.1（等比級数）\n|r|<1 なる実数 r に対して，\n　\\displaystyle\\sum_{n=0}^{\\infty}r^n=\\frac{1}{1-r}\nである．実際，第 n 項（添字 n の項）までの和は \\displaystyle(1-r^{n+1})/(1-r) であるから，r^{n+1}\\to0 により上の等式が得られる．",
          "mathExpressions": [
            {
              "start": 12,
              "end": 17,
              "tex": "|r|<1"
            },
            {
              "start": 23,
              "end": 24,
              "tex": "r"
            },
            {
              "start": 32,
              "end": 81,
              "tex": "\\displaystyle\\sum_{n=0}^{\\infty}r^n=\\frac{1}{1-r}"
            },
            {
              "start": 91,
              "end": 92,
              "tex": "n"
            },
            {
              "start": 98,
              "end": 99,
              "tex": "n"
            },
            {
              "start": 109,
              "end": 139,
              "tex": "\\displaystyle(1-r^{n+1})/(1-r)"
            },
            {
              "start": 146,
              "end": 157,
              "tex": "r^{n+1}\\to0"
            }
          ]
        },
        {
          "id": "ch4-pseries",
          "type": "example",
          "text": "例 4.3\n正の実数 p に対し，級数 \\displaystyle\\sum_{n=1}^{\\infty}\\frac1{n^p} は p>1 のとき収束し，0<p\\leq1 のとき発散する．",
          "mathExpressions": [
            {
              "start": 11,
              "end": 12,
              "tex": "p"
            },
            {
              "start": 20,
              "end": 63,
              "tex": "\\displaystyle\\sum_{n=1}^{\\infty}\\frac1{n^p}"
            },
            {
              "start": 66,
              "end": 69,
              "tex": "p>1"
            },
            {
              "start": 77,
              "end": 85,
              "tex": "0<p\\leq1"
            }
          ]
        },
        {
          "id": "ch4-pseries-proof",
          "type": "proof",
          "text": "p>1 とする．j=0,1,2,\\ldots に対して，2^j\\leq n<2^{j+1} なる自然数 n は 2^j 個あり，それぞれ 1/n^p\\leq2^{-jp} であるから，\n　\\displaystyle\\sum_{n=2^j}^{2^{j+1}-1}\\frac1{n^p}\\leq2^{j(1-p)}\nとなる．よって自然数 m に対して，\n　\\displaystyle\\sum_{n=1}^{2^m-1}\\frac1{n^p}\\leq\\sum_{j=0}^{m-1}(2^{1-p})^j\\leq\\frac1{1-2^{1-p}}\nである．任意の部分和は十分大きな m に対する左辺以下である．従って部分和の数列は上に有界であり，命題 4.1 によって収束する．\n一方，0<p\\leq1 ならば 1/n\\leq1/n^p であるから，調和級数の発散と比較判定法によって発散する．",
          "mathExpressions": [
            {
              "start": 0,
              "end": 3,
              "tex": "p>1"
            },
            {
              "start": 8,
              "end": 22,
              "tex": "j=0,1,2,\\ldots"
            },
            {
              "start": 28,
              "end": 45,
              "tex": "2^j\\leq n<2^{j+1}"
            },
            {
              "start": 52,
              "end": 53,
              "tex": "n"
            },
            {
              "start": 56,
              "end": 59,
              "tex": "2^j"
            },
            {
              "start": 69,
              "end": 85,
              "tex": "1/n^p\\leq2^{-jp}"
            },
            {
              "start": 94,
              "end": 156,
              "tex": "\\displaystyle\\sum_{n=2^j}^{2^{j+1}-1}\\frac1{n^p}\\leq2^{j(1-p)}"
            },
            {
              "start": 168,
              "end": 169,
              "tex": "m"
            },
            {
              "start": 177,
              "end": 271,
              "tex": "\\displaystyle\\sum_{n=1}^{2^m-1}\\frac1{n^p}\\leq\\sum_{j=0}^{m-1}(2^{1-p})^j\\leq\\frac1{1-2^{1-p}}"
            },
            {
              "start": 289,
              "end": 290,
              "tex": "m"
            },
            {
              "start": 341,
              "end": 349,
              "tex": "0<p\\leq1"
            },
            {
              "start": 354,
              "end": 366,
              "tex": "1/n\\leq1/n^p"
            }
          ]
        },
        {
          "id": "ch4-root",
          "type": "theorem",
          "text": "定理 4.5（根の判定法）\n実数からなる数列 \\{a_n\\} について，\n　\\displaystyle\\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}=r\nが存在するとき，r<1 ならば級数 \\sum a_n は絶対収束し，r>1 ならば発散する．",
          "mathExpressions": [
            {
              "start": 23,
              "end": 30,
              "tex": "\\{a_n\\}"
            },
            {
              "start": 38,
              "end": 85,
              "tex": "\\displaystyle\\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}=r"
            },
            {
              "start": 94,
              "end": 97,
              "tex": "r<1"
            },
            {
              "start": 104,
              "end": 112,
              "tex": "\\sum a_n"
            },
            {
              "start": 120,
              "end": 123,
              "tex": "r>1"
            }
          ]
        },
        {
          "id": "ch4-root-proof",
          "type": "proof",
          "text": "証明　r<1 のとき，r<q<1 なる実数 q をとれば，十分大きいすべての自然数 n に対して \\sqrt[n]{|a_n|}\\leq q，従って |a_n|\\leq q^n が成り立つ．比較判定法により \\sum|a_n| は収束する．\nr>1 のときは，1<q<r なる q をとれば，十分大きいすべての自然数 n に対して |a_n|\\geq q^n となり，系 4.1 によって級数は発散する．",
          "mathExpressions": [
            {
              "start": 3,
              "end": 6,
              "tex": "r<1"
            },
            {
              "start": 11,
              "end": 16,
              "tex": "r<q<1"
            },
            {
              "start": 22,
              "end": 23,
              "tex": "q"
            },
            {
              "start": 42,
              "end": 43,
              "tex": "n"
            },
            {
              "start": 49,
              "end": 70,
              "tex": "\\sqrt[n]{|a_n|}\\leq q"
            },
            {
              "start": 75,
              "end": 88,
              "tex": "|a_n|\\leq q^n"
            },
            {
              "start": 104,
              "end": 113,
              "tex": "\\sum|a_n|"
            },
            {
              "start": 121,
              "end": 124,
              "tex": "r>1"
            },
            {
              "start": 130,
              "end": 135,
              "tex": "1<q<r"
            },
            {
              "start": 139,
              "end": 140,
              "tex": "q"
            },
            {
              "start": 159,
              "end": 160,
              "tex": "n"
            },
            {
              "start": 166,
              "end": 179,
              "tex": "|a_n|\\geq q^n"
            }
          ]
        },
        {
          "id": "ch4-reorder-intro",
          "type": "paragraph",
          "text": "有限個の実数の和は，項の順序を変えてもその値が変わらない．無限級数については，この性質は一般には成り立たない．まず，絶対収束する級数については，有限和の場合と同じ性質が成り立つことを示す．"
        },
        {
          "id": "ch4-reorder-def",
          "type": "definition",
          "text": "定義（並べ替え）\n自然数列 \\{p_n\\} が，すべての自然数を重複することなく項として含むとする．このとき，級数 \\sum_{n=1}^{\\infty}a_{p_n} を級数 \\sum_{n=1}^{\\infty}a_n の並べ替えという．",
          "mathExpressions": [
            {
              "start": 14,
              "end": 21,
              "tex": "\\{p_n\\}"
            },
            {
              "start": 58,
              "end": 84,
              "tex": "\\sum_{n=1}^{\\infty}a_{p_n}"
            },
            {
              "start": 89,
              "end": 111,
              "tex": "\\sum_{n=1}^{\\infty}a_n"
            }
          ]
        },
        {
          "id": "ch4-reorder",
          "type": "theorem",
          "text": "定理 4.7\n絶対収束する級数の任意の並べ替えは絶対収束し，その和はもとの級数の和に等しい．"
        },
        {
          "id": "ch4-reorder-proof",
          "type": "proof",
          "text": "証明　もとの級数の和を S とする．任意の正の実数 \\varepsilon に対し，\\sum_{k=N+1}^{\\infty}|a_k|<\\varepsilon/2 となるような自然数 N をとる．並べ替えの定義により，ある自然数 M が存在し，p_1,\\ldots,p_M の中に 1,\\ldots,N がすべて含まれる．\n従って m\\geq M ならば，\\sum_{j=1}^m a_{p_j} と \\sum_{k=1}^{N}a_k の差は，添字が N より大きい有限個の相異なる項の和である．その絶対値は \\sum_{k=N+1}^{\\infty}|a_k| 以下である．系 4.2 と三角不等式により，\n　\\displaystyle\\left|\\sum_{j=1}^{m}a_{p_j}-S\\right|\n　\\displaystyle\\leq\\left|\\sum_{j=1}^{m}a_{p_j}-\\sum_{k=1}^{N}a_k\\right|+\\left|\\sum_{k=1}^{N}a_k-S\\right|<\\varepsilon\nとなる．従って並べ替えの和は S である．同じ議論を非負項級数 \\sum|a_n| に適用すれば，並べ替えが絶対収束することも分かる．",
          "mathExpressions": [
            {
              "start": 12,
              "end": 13,
              "tex": "S"
            },
            {
              "start": 26,
              "end": 37,
              "tex": "\\varepsilon"
            },
            {
              "start": 42,
              "end": 82,
              "tex": "\\sum_{k=N+1}^{\\infty}|a_k|<\\varepsilon/2"
            },
            {
              "start": 93,
              "end": 94,
              "tex": "N"
            },
            {
              "start": 116,
              "end": 117,
              "tex": "M"
            },
            {
              "start": 123,
              "end": 137,
              "tex": "p_1,\\ldots,p_M"
            },
            {
              "start": 142,
              "end": 152,
              "tex": "1,\\ldots,N"
            },
            {
              "start": 167,
              "end": 174,
              "tex": "m\\geq M"
            },
            {
              "start": 179,
              "end": 199,
              "tex": "\\sum_{j=1}^m a_{p_j}"
            },
            {
              "start": 202,
              "end": 219,
              "tex": "\\sum_{k=1}^{N}a_k"
            },
            {
              "start": 228,
              "end": 229,
              "tex": "N"
            },
            {
              "start": 257,
              "end": 283,
              "tex": "\\sum_{k=N+1}^{\\infty}|a_k|"
            },
            {
              "start": 308,
              "end": 357,
              "tex": "\\displaystyle\\left|\\sum_{j=1}^{m}a_{p_j}-S\\right|"
            },
            {
              "start": 359,
              "end": 473,
              "tex": "\\displaystyle\\leq\\left|\\sum_{j=1}^{m}a_{p_j}-\\sum_{k=1}^{N}a_k\\right|+\\left|\\sum_{k=1}^{N}a_k-S\\right|<\\varepsilon"
            },
            {
              "start": 489,
              "end": 490,
              "tex": "S"
            },
            {
              "start": 506,
              "end": 515,
              "tex": "\\sum|a_n|"
            }
          ]
        },
        {
          "id": "ch4-reorder-counter",
          "type": "example",
          "text": "例 4.6\n交代調和級数の和を S とする．正の項を二つ，負の項を一つという順序で並べ替えた級数\n　\\displaystyle 1+\\frac13-\\frac12+\\frac15+\\frac17-\\frac14+\\cdots\nの和は 3S/2 であり，もとの級数の和とは異なる．",
          "mathExpressions": [
            {
              "start": 16,
              "end": 17,
              "tex": "S"
            },
            {
              "start": 50,
              "end": 112,
              "tex": "\\displaystyle 1+\\frac13-\\frac12+\\frac15+\\frac17-\\frac14+\\cdots"
            },
            {
              "start": 117,
              "end": 121,
              "tex": "3S/2"
            }
          ]
        },
        {
          "id": "ch4-reorder-counter-proof",
          "type": "proof",
          "text": "実際，もとの級数の部分和を S_n，並べ替えた級数の部分和を T_n とすると，有限和の演算により，\n　\\displaystyle T_{3n}=\\sum_{k=1}^{2n}\\frac1{2k-1}-\\sum_{k=1}^{n}\\frac1{2k}\n　\\displaystyle =S_{4n}+\\sum_{k=n+1}^{2n}\\frac1{2k}\nである．一方，\n　\\displaystyle S_{2n}=\\sum_{k=1}^{2n}\\frac1k-2\\sum_{k=1}^{n}\\frac1{2k}=\\sum_{k=n+1}^{2n}\\frac1k\nであるから，T_{3n}=S_{4n}+S_{2n}/2 となる．命題 3.1 と極限の演算により T_{3n}\\to3S/2 である．\nまた，T_{3n+1}-T_{3n}=1/(4n+1)\\to0，T_{3n+2}-T_{3n}=1/(4n+1)+1/(4n+3)\\to0 であるから，\\{T_n\\} 全体が 3S/2 に収束する．定理 4.6 の証明における偶数番目の部分和の単調性から S\\geq S_2=1/2>0 である．従って 3S/2\\ne S である．",
          "mathExpressions": [
            {
              "start": 14,
              "end": 17,
              "tex": "S_n"
            },
            {
              "start": 31,
              "end": 34,
              "tex": "T_n"
            },
            {
              "start": 52,
              "end": 125,
              "tex": "\\displaystyle T_{3n}=\\sum_{k=1}^{2n}\\frac1{2k-1}-\\sum_{k=1}^{n}\\frac1{2k}"
            },
            {
              "start": 127,
              "end": 176,
              "tex": "\\displaystyle =S_{4n}+\\sum_{k=n+1}^{2n}\\frac1{2k}"
            },
            {
              "start": 186,
              "end": 280,
              "tex": "\\displaystyle S_{2n}=\\sum_{k=1}^{2n}\\frac1k-2\\sum_{k=1}^{n}\\frac1{2k}=\\sum_{k=n+1}^{2n}\\frac1k"
            },
            {
              "start": 287,
              "end": 309,
              "tex": "T_{3n}=S_{4n}+S_{2n}/2"
            },
            {
              "start": 331,
              "end": 344,
              "tex": "T_{3n}\\to3S/2"
            },
            {
              "start": 353,
              "end": 381,
              "tex": "T_{3n+1}-T_{3n}=1/(4n+1)\\to0"
            },
            {
              "start": 382,
              "end": 419,
              "tex": "T_{3n+2}-T_{3n}=1/(4n+1)+1/(4n+3)\\to0"
            },
            {
              "start": 426,
              "end": 433,
              "tex": "\\{T_n\\}"
            },
            {
              "start": 438,
              "end": 442,
              "tex": "3S/2"
            },
            {
              "start": 478,
              "end": 493,
              "tex": "S\\geq S_2=1/2>0"
            },
            {
              "start": 502,
              "end": 511,
              "tex": "3S/2\\ne S"
            }
          ]
        },
        {
          "id": "ch4-tests-boundary",
          "type": "paragraph",
          "text": "r=1 の場合には収束・発散のいずれも起こり得る．調和級数は発散するが，級数 \\sum_{n=1}^{\\infty}1/n^2 は，n\\geq2 に対する\n　\\displaystyle \\frac1{n^2}\\leq\\frac1{n(n-1)}=\\frac1{n-1}-\\frac1n\nと比較判定法により収束する．いずれの級数についても比の極限は 1 である．",
          "mathExpressions": [
            {
              "start": 0,
              "end": 3,
              "tex": "r=1"
            },
            {
              "start": 39,
              "end": 63,
              "tex": "\\sum_{n=1}^{\\infty}1/n^2"
            },
            {
              "start": 66,
              "end": 72,
              "tex": "n\\geq2"
            },
            {
              "start": 79,
              "end": 142,
              "tex": "\\displaystyle \\frac1{n^2}\\leq\\frac1{n(n-1)}=\\frac1{n-1}-\\frac1n"
            },
            {
              "start": 174,
              "end": 175,
              "tex": "1"
            }
          ]
        },
        {
          "id": "ch4-alternating-proof",
          "type": "proof",
          "text": "証明　m>n なる自然数 m,n に対して，\n　\\displaystyle 0\\leq b_{n+1}-b_{n+2}+\\cdots+(-1)^{m-n-1}b_m\\leq b_{n+1}\nが成り立つ．実際，項数が一つのときは明らかであり，項数が二つ以上のときは，第2項以降の符号を逆にした交代和が 0 以上 b_{n+2} 以下であることから，項数についての数学的帰納法により従う．従って，\n　\\displaystyle\\left|\\sum_{k=n+1}^m(-1)^{k-1}b_k\\right|\\leq b_{n+1}\nである．b_{n+1}\\to0 であるから，級数に対する Cauchy の収束判定法（定理 4.1）によって収束する．",
          "mathExpressions": [
            {
              "start": 3,
              "end": 6,
              "tex": "m>n"
            },
            {
              "start": 13,
              "end": 16,
              "tex": "m,n"
            },
            {
              "start": 24,
              "end": 94,
              "tex": "\\displaystyle 0\\leq b_{n+1}-b_{n+2}+\\cdots+(-1)^{m-n-1}b_m\\leq b_{n+1}"
            },
            {
              "start": 150,
              "end": 151,
              "tex": "0"
            },
            {
              "start": 155,
              "end": 162,
              "tex": "b_{n+2}"
            },
            {
              "start": 198,
              "end": 263,
              "tex": "\\displaystyle\\left|\\sum_{k=n+1}^m(-1)^{k-1}b_k\\right|\\leq b_{n+1}"
            },
            {
              "start": 268,
              "end": 279,
              "tex": "b_{n+1}\\to0"
            }
          ]
        },
        {
          "id": "ch4-alternating-err",
          "type": "paragraph",
          "text": "上の不等式において m\\to\\infty とすれば，級数の和を S，第 n 部分和を S_n として，\n　|S-S_n|\\leq b_{n+1}\nを得る．",
          "mathExpressions": [
            {
              "start": 10,
              "end": 20,
              "tex": "m\\to\\infty"
            },
            {
              "start": 32,
              "end": 33,
              "tex": "S"
            },
            {
              "start": 36,
              "end": 37,
              "tex": "n"
            },
            {
              "start": 43,
              "end": 46,
              "tex": "S_n"
            },
            {
              "start": 53,
              "end": 72,
              "tex": "|S-S_n|\\leq b_{n+1}"
            }
          ]
        }
      ]
    }
  },
  "editorialNotes": {
    "exercisePolicy": "演習問題は原則として設けない。例・例題も理解に必要な場合または意味のある新しい帰結を示す場合に限る。高校数学で十分に扱う例を無理に追加しない。",
    "chapter2": "Gauss記号の存在と一意性、数列・関数の極限の基本性質は第I部で既知とし、第II部で証明する。区間の閉包は有界区間の端点を含める記法を無限区間にも拡張。",
    "chapter3": "部分列、単調部分列、Bolzano–Weierstrassの定理、Cauchyの収束判定法、差の等比的評価による漸化式の収束。単調収束定理と第2章の基本性質を利用し、一般集合論・上限は導入しない。第II部では実数の非自明性 0≠1 を基礎付けの前提として扱う必要を確認する（第I部の表示からはユーザー指示に従い削除）。",
    "chapter4": "校正0.7.0反映：等比級数の例を削除、比の判定の表現訂正、根の判定法・並べ替えを保留。全体の簡潔化のため一般のp級数を保留し、比の極限が1の場合を1/nと1/n²の短い比較で示す。交代級数はCauchy判定で証明。Cauchy積は整級数の演算のため維持。",
    "compactness": "高校生が一読・概観して学ぶ意義を感じられることを優先する。整級数・Taylor級数への論理的に十分な短い経路を選ぶ。定理の一般性・網羅性より目的との関連を重視し、同じ内容の繰り返しや過剰な例を避ける。必要な仮定や証明の論理は削らない。章5以降の細分化は抑制し、第II部も第I部で既知とした必要な定理に絞る。"
  }
};
