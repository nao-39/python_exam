const standardQuestions = [
  {
    chapter: "1章 食欲をそそってみようか",
    question:
      "Pythonのプログラムや対話型インタープリタに関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "Pythonでは文の終わりに必ずセミコロン ; を書く必要がある。",
      "Pythonはインデントによってブロック（処理のまとまり）を表す。",
      "対話型インタープリタでは、計算式を入力しても結果は一切表示されない。",
      "Pythonでは # から行末まではコードとして実行される。",
    ],
    answer: 1,
    explanation:
      "Pythonはインデント（字下げ）の深さでブロック構造を表します。# 以降はコメントとして無視されます。",
  },
  {
    chapter: "2章 Pythonインタープリタの使い方",
    question:
      "コマンドラインからPythonを実行する際の説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "コマンドライン引数は sys.argv に格納され、sys.argv[0] には常に最初の引数が入る。",
      "Pythonスクリプトの拡張子は必ず .py3 にしなければならない。",
      "対話型インタープリタを終了するには、exit() 関数や Ctrl+D / Ctrl+Z を使うことができる。",
      "-c オプションを使うと、文字列ではなく画像ファイルを実行できる。",
    ],
    answer: 2,
    explanation:
      "対話型インタープリタは exit() や EOF（Unix系なら Ctrl+D、Windowsなら Ctrl+Z + Enter）で終了できます。sys.argv[0] はスクリプト名（または空文字など）です。",
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 's = "Python"\nprint(s[0], s[-1], len(s))',
    options: ["y o 5", '"Python" n 6', "P t 6", "P n 6"],
    answer: 3,
    explanation:
      "インデックス 0 は先頭の 'P'、インデックス -1 は末尾の 'n'、len(s) は文字数 6 を返します。",
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'text = "abcdef"\nprint(text[1:4])',
    options: ["bcde", "bcd", "def", "abc"],
    answer: 1,
    explanation:
      "スライス [1:4] はインデックス 1（'b'）から 4（'e'）の直前（インデックス 3）までを取り出すため 'bcd' になります。",
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "print(7 // 2, 7 % 2, 2 ** 3)",
    options: ["3.5 1 6", "4 1 8", "3 1 8", "3 0 8"],
    answer: 2,
    explanation:
      "7 // 2 は切り捨て除算で 3、7 % 2 は剰余で 1、2 ** 3 は累乗（2の3乗）で 8 です。",
  },
  {
    chapter: "3章 気楽な入門編",
    question:
      "文字列（str）に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "文字列は「+」で連結できるが、「*」による繰り返しはできない。",
      "シングルクォーテーション ' とダブルクォーテーション \" はまったく別の型を作る。",
      "文字列は変更不能（イミュータブル）であり、s[0] = 'x' のように直接書き換えることはできない。",
      "文字列のインデックス参照で範囲外を指定すると、常に None が返る。",
    ],
    answer: 2,
    explanation:
      "文字列はイミュータブルなシーケンス型です。要素の変更を試みると TypeError になり、範囲外インデックス参照では IndexError になります。",
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'name = "Ada"\nscore = 95\nprint(f"{name}:{score}")',
    options: ["Ada 95", "Ada:95", "{name}:{score}", '"Ada:95"'],
    answer: 1,
    explanation:
      'f文字列（f"..."）では波括弧 {} 内の式が評価されて文字列に埋め込まれるため、Ada:95 が出力されます。',
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "x = 10\nprint(x > 5 and x < 10)",
    options: ["Error", "False", "True", "10"],
    answer: 1,
    explanation:
      "x > 5 は True ですが、x < 10 は 10 < 10 で False になるため、and の結果は False です。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'score = 75\nif score >= 80:\n    print("A")\nelif score >= 70:\n    print("B")\nelse:\n    print("C")',
    options: ["C", "B と C", "B", "A"],
    answer: 2,
    explanation:
      "score >= 80 は False、次の elif score >= 70 は True となるため、B が出力されて分岐を抜けます。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
    options: ["15", "9", "10", "6"],
    answer: 2,
    explanation:
      "range(1, 5) は 1, 2, 3, 4 を生成します。1 + 2 + 3 + 4 = 10 になります。",
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "ループ内の break と continue に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "break は最も内側のループを終了し、continue はその周の残りの処理をスキップして次の反復へ進む。",
      "break は次の反復へ進み、continue はループ全体を終了する。",
      "break は while ループでのみ使え、for ループでは使えない。",
      "continue を実行すると、その後のコードはすべて実行されずにプログラムが終了する。",
    ],
    answer: 0,
    explanation:
      "break はループの脱出、continue は現在の反復を中断して次の反復へ進む制御文です。どちらも for と while で使えます。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'def greet(name, prefix="Hello"):\n    return f"{prefix}, {name}!"\n\nprint(greet("Ken"))',
    options: ["Ken, Hello!", "Hello!", "TypeError が発生する", "Hello, Ken!"],
    answer: 3,
    explanation:
      'prefix を省略した場合はデフォルト値 "Hello" が使われるため、Hello, Ken! が返ります。',
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "関数の引数に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "関数呼び出しでは、キーワード引数の後に必ず位置引数を指定しなければならない。",
      "関数内で定義された変数は、常にプログラム全体から参照できる。",
      "return 文を省略した関数は、実行するとエラーになる。",
      "関数呼び出しでは、位置引数の後にキーワード引数を指定することができる。",
    ],
    answer: 3,
    explanation:
      "呼び出し時は位置引数のあとにキーワード引数を置けます。また、return がない関数は None を返し、関数内の変数は原則ローカルスコープです。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "def add(a, b):\n    return a + b\n\nresult = add(b=3, a=2)\nprint(result)",
    options: ["TypeError が発生する", "23", "6", "5"],
    answer: 3,
    explanation:
      "キーワード引数で順序を入れ替えて指定しても、仮引数名に対応して a=2, b=3 と渡されるため 2 + 3 = 5 になります。",
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "range(3, 10, 2) が生成する数値の並びとして正しいものを1つ選んでください。",
    code: "print(list(range(3, 10, 2)))",
    options: [
      "[3, 4, 5, 6, 7, 8, 9]",
      "[3, 5, 7, 9]",
      "[5, 7, 9]",
      "[3, 5, 7, 9, 11]",
    ],
    answer: 1,
    explanation:
      "開始 3、終了 10 未満、ステップ 2 なので 3, 5, 7, 9 になります。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "double = lambda n: n * 2\nprint(double(6))",
    options: ["66", "<lambda>", "12", "8"],
    answer: 2,
    explanation:
      "lambda n: n * 2 は引数を 2 倍する無名関数を作成します。6 を渡すと 12 が返ります。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "def countdown(n):\n    while n > 0:\n        n -= 1\n    return n\n\nprint(countdown(3))",
    options: ["-1", "3", "0", "1"],
    answer: 2,
    explanation:
      "n が 3→2→1→0 と減少し、n == 0 でループ条件 n > 0 が False になるため 0 が返ります。",
  },
  {
    chapter: "5章 データ構造",
    question:
      "リストの append() と extend() の違いとして、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "append(x) は新しいリストを返し、extend(it) は元のリストを削除する。",
      "append(x) は x を1つの要素として末尾に追加し、extend(it) は反復可能オブジェクトの各要素を末尾に追加する。",
      "どちらも引数の要素を1つずつ展開して追加する。",
      "append(x) は先頭に追加し、extend(it) は末尾に追加する。",
    ],
    answer: 1,
    explanation:
      "例えば [1].append([2, 3]) は [1, [2, 3]] になりますが、[1].extend([2, 3]) は [1, 2, 3] になります。",
  },
  {
    chapter: "5章 データ構造",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "nums = [10, 20, 30]\nlast = nums.pop()\nprint(last, nums)",
    options: ["30 [10, 20, 30]", "10 [20, 30]", "30 [10, 20]", "None [10, 20]"],
    answer: 2,
    explanation:
      "pop() は引数なしの場合、末尾の要素を削除してその値を返します。",
  },
  {
    chapter: "5章 データ構造",
    question:
      "リスト内包表記 [x * 2 for x in range(4) if x % 2 == 0] の結果として正しいものを1つ選んでください。",
    code: null,
    options: ["[0, 2, 4, 6]", "[0, 4]", "[0, 4, 8]", "[2, 6]"],
    answer: 1,
    explanation:
      "0〜3 のうち偶数は 0 と 2 です。それぞれ 2 倍すると [0, 4] になります。",
  },
  {
    chapter: "5章 データ構造",
    question: "タプルに関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "タプルは一度作成すると要素の追加や変更・削除ができない不変（イミュータブル）なシーケンスである。",
      "タプルは辞書（dict）のキーとして利用できない。",
      '要素が1つのタプルを作るには、("a") のように丸括弧だけで書けばよい。',
      "タプルはインデックスによる要素アクセスができない。",
    ],
    answer: 0,
    explanation:
      'タプルはイミュータブルでインデックス参照や辞書キー利用が可能です。要素1つのタプルには末尾カンマ ("a",) が必要です。',
  },
  {
    chapter: "5章 データ構造",
    question:
      "集合（set）に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "集合にはインデックス番号（s[0]）を指定して要素を取り出せる。",
      "集合は要素の重複を常に許可する。",
      "空の集合を作るには {} を使用する。",
      "集合は重複する要素を持たず、空の集合を作るには set() を使用する。",
    ],
    answer: 3,
    explanation:
      "集合は重複を排除します。{} は空の辞書を作る構文なので、空の集合は set() で作成します。",
  },
  {
    chapter: "5章 データ構造",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'user = {"name": "Miku", "level": 5}\nprint(user.get("age", 0))',
    options: ['"age"', "KeyError が発生する", "0", "None"],
    answer: 2,
    explanation:
      "dict.get(key, default) はキーが存在しない場合、KeyError を起こさずに第2引数のデフォルト値（ここでは 0）を返します。",
  },
  {
    chapter: "5章 データ構造",
    question:
      "ループでシーケンスを回すときにインデックスと要素を同時に得る組み込み関数として正しいものを1つ選んでください。",
    code: null,
    options: ["sorted()", "enumerate()", "zip()", "reversed()"],
    answer: 1,
    explanation:
      "enumerate(iterable, start=0) は (インデックス, 要素) のペアを順に生成します。",
  },
  {
    chapter: "6章 モジュール",
    question:
      "モジュールをインポートする書き方として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "import できないモジュールは存在しない。",
      "モジュール内の変数はインポートしても参照できない。",
      "import math と書くと、math.sqrt(16) のようにモジュール名を付けて関数を呼び出せる。",
      "import sqrt from math と書くと、sqrt(16) のように関数名だけで呼び出せる。",
    ],
    answer: 2,
    explanation:
      "import math はモジュール名前空間経由で参照し、from math import sqrt は現在の名前空間に sqrt を直接導入します。",
  },
  {
    chapter: "6章 モジュール",
    question:
      "モジュールをスクリプトとして直接実行したときの __name__ の値として正しいものを1つ選んでください。",
    code: null,
    options: ["ファイル名そのもの", '"__module__"', "None", '"__main__"'],
    answer: 3,
    explanation:
      '直接実行されたスクリプトの __name__ は "__main__" になります。他からインポートされた場合はモジュール名になります。',
  },
  {
    chapter: "7章 入出力",
    question:
      "ファイル操作に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      'with open("sample.txt", "r", encoding="utf-8") as f: を使うと、ブロックを抜けたときに自動でファイルが閉じられる。',
      'open() のモード "w" は、既存ファイルがあっても内容を消さずに必ず末尾へ追記する。',
      "テキストファイルを読み込むときは、文字コードを指定しなくても常に全OSで同じ挙動になる。",
      "with ブロックを抜けたあとも、ファイルオブジェクト f は常に開いたまま保持される。",
    ],
    answer: 0,
    explanation:
      'with 文を使うと、処理の終了時（例外発生時も含む）に自動で close されます。"w" は新規作成または上書きです。',
  },
  {
    chapter: "8章 エラーと例外",
    question:
      '文字列 "abc" を int("abc") で整数に変換しようとしたときに発生する例外として正しいものを1つ選んでください。',
    code: null,
    options: ["TypeError", "ZeroDivisionError", "ValueError", "KeyError"],
    answer: 2,
    explanation:
      "型自体は str で妥当ですが、値が整数として解釈できないため ValueError が発生します。",
  },
  {
    chapter: "8章 エラーと例外",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("zero")\nfinally:\n    print("done")',
    options: [
      "zero のあとに done",
      "ZeroDivisionError がそのまま表示される",
      "zero のみ",
      "done のみ",
    ],
    answer: 0,
    explanation:
      "0 除算で ZeroDivisionError が発生して except 節が実行され、そのあと finally 節が実行されます。",
  },
  {
    chapter: "8章 エラーと例外",
    question:
      "try...except 文に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "finally ブロックは例外が発生したときだけ実行される。",
      "except 節は try ブロック内で例外が発生したときに実行される。",
      "raise 文は例外を捕まえるための構文である。",
      "try ブロックで例外が発生しなかった場合でも、すべての except 節が必ず実行される。",
    ],
    answer: 1,
    explanation:
      "except は例外捕捉、finally は例外の有無にかかわらず実行、raise は例外を意図的に送出する構文です。",
  },
  {
    chapter: "8章 エラーと例外",
    question:
      "存在しない辞書のキーにアクセスしたときに発生する例外として正しいものを1つ選んでください。",
    code: 'd = {"a": 1}\nprint(d["b"])',
    options: ["IndexError", "NameError", "AttributeError", "KeyError"],
    answer: 3,
    explanation:
      "辞書に存在しないキーを [] で参照すると KeyError が発生します。",
  },
  {
    chapter: "9章 クラス",
    question:
      "クラスとインスタンスに関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "__init__ メソッドは、新しいインスタンスが生成されたときに自動的に呼び出される初期化メソッドである。",
      "クラスはインスタンスから毎回自動生成されるものであり、クラス定義を書かなくてもインスタンスは作れる。",
      "__init__ メソッドは、インスタンスを削除するときにだけ呼び出される終了処理メソッドである。",
      "1つのクラスからインスタンスを生成できるのは、プログラム全体で必ず1つだけである。",
    ],
    answer: 0,
    explanation:
      "クラスを定義するには class 文を使い、そこからインスタンスを生成すると __init__ メソッドが自動で呼ばれて属性などの初期化を行います。インスタンスは複数作成できます。",
  },
  {
    chapter: "9章 クラス",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "class Item:\n    def __init__(self, price):\n        self.price = price\n\nitem = Item(500)\nprint(item.price)",
    options: ["Item", "self.price", "500", "AttributeError が発生する"],
    answer: 2,
    explanation:
      "Item(500) でインスタンスが作られ、__init__ により item.price に 500 が設定されます。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "math モジュールの関数・定数に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      'math.sqrt(9) は常に文字列 "3" を返す。',
      "math モジュールは外部から pip install しないと使えない。",
      "math.sqrt(9) は 3.0 を返し、math.pi は円周率を表す。",
      "math.floor(3.9) は切り上げして 4 になる。",
    ],
    answer: 2,
    explanation:
      "math は標準ライブラリで、math.sqrt() は平方根（浮動小数点数）、math.pi は円周率を提供します。math.floor() は床関数（切り下げ）です。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "os モジュールや sys モジュールに関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "os モジュールはOS依存の機能やファイル・ディレクトリ操作、sys モジュールはPythonインタープリタ周辺の変数や機能を提供する。",
      "sys モジュールは数学の三角関数や平方根を計算するための専用モジュールである。",
      "os モジュールは、Pythonのすべての変数や関数を自動で文字列に変換するためのモジュールである。",
      "sys.argv には、現在開いているテキストファイルの文字コードが必ず格納される。",
    ],
    answer: 0,
    explanation:
      "os はOS機能やファイル・ディレクトリ操作（os.getcwd() など）、sys はPythonインタープリタや実行環境に関する機能（sys.argv、sys.path、sys.version、sys.exit() など）を扱います。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "random モジュールに関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "random.randint(1, 6) は 1 以上 6 未満の整数を返す。",
      "random.choice(seq) は空でないシーケンスから要素を1つランダムに選ぶ。",
      "random モジュールは暗号鍵生成専用のセキュリティモジュールである。",
      "random.seed() を指定すると乱数列の再現性がなくなる。",
    ],
    answer: 1,
    explanation:
      "random.choice() は要素を1つ選びます。random.randint(a, b) は a と b を両端に含む整数（a <= n <= b）を返します。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "datetime モジュールに関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "datetime.date や datetime.datetime を使って日付や日時を扱い、datetime.timedelta で時間差を表せる。",
      "strftime() は文字列を日付オブジェクトに変換し、strptime() は日時を文字列へ変換する。",
      "datetime.timedelta の引数には、月単位を指定する months=1 を常に直接渡せる。",
      "datetime.date オブジェクト同士を引き算すると、常に整数（int）の日数が返る。",
    ],
    answer: 0,
    explanation:
      "date / datetime と timedelta を組み合わせて日付・時間差を扱います。strftime は書式化、strptime は文字列からの変換です。引き算結果は timedelta になります。",
  },
  {
    chapter: "11章 標準ライブラリめぐり─PartII",
    question:
      "collections や decimal に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "collections.deque は両端からの要素の追加や取り出しを効率的に行えるコンテナである。",
      "collections.deque は、先頭や末尾からの要素追加・削除が一切できない読み取り専用リストである。",
      "decimal.Decimal は、常に二進浮動小数点数と同じ丸め誤差を発生させるための型である。",
      "collections.Counter は、辞書のキーをアルファベット順のみに制限する特殊な辞書である。",
    ],
    answer: 0,
    explanation:
      "collections.deque は両端からの追加・取り出しに適したデータ構造です（Counter は出現回数カウント、Decimal は十進演算の誤差対策に使います）。",
  },
  {
    chapter: "12章 仮想環境とパッケージ",
    question:
      "Pythonの仮想環境とパッケージ管理に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "pip freeze は、仮想環境フォルダ自体をzip圧縮して配布するためのコマンドである。",
      "仮想環境を使うと、すべてのプロジェクトが必ず同じパッケージやバージョンを共有する。",
      "requirements.txt は、Pythonの文法ルールを定義するための必須ファイルである。",
      "python -m venv .venv を実行すると、プロジェクトごとに独立した仮想環境を作成できる。",
    ],
    answer: 3,
    explanation:
      "venv モジュールを使うと、システム環境や他プロジェクトと分離された仮想環境を作成できます。",
  },
  {
    chapter: "14章 対話環境での入力行編集とヒストリ置換",
    question:
      "対話型インタープリタのプロンプトや入力に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "対話型インタープリタでは複数行の if 文や for 文は入力できない。",
      "通常の入力待ちプロンプトは >>> で、複数行ブロックの継続行には ... が表示される。",
      "対話型インタープリタではコマンド履歴をたどる機能は一切ない。",
      "対話型インタープリタでは直前の評価結果を保持する組み込み変数 _ は存在しない。",
    ],
    answer: 1,
    explanation:
      "一次プロンプトは >>>、継続プロンプトは ... です。また、対話モードでは直前の非 None 式の評価結果が _ に保存されます。",
  },
];

const hardQuestions = [
  {
    chapter: "1章 食欲をそそってみようか",
    question:
      "Pythonにおける「スクリプト」や「プログラム」の記述・実行に関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "Pythonはコンパイル言語であるため、ソースコードを修正したら毎回明示的にコンパイラを実行して実行ファイルを生成しないと変更が反映されない。",
      "インタラクティブシェル（対話型インタープリタ）では、式を入力すると通常はその評価結果が表示されるが、スクリプトファイルとして実行した場合は式を記述しただけでは標準出力に表示されない。",
      "Pythonのステートメント（文）は必ず行末にセミコロン ; を付ける必要があり、改行は単なる空白文字として扱われる。",
      "ブロック構造は { }（中括弧）で表現し、インデントの深さは可読性のためだけで構文上の意味を持たない。",
    ],
    answer: 1,
    explanation:
      "スクリプト実行時は式を評価しても自動表示されません（print() などが必要です）。対話モードでは直前の評価結果が自動的に表示されます。",
  },
  {
    chapter: "2章 Pythonインタープリタの使い方",
    question:
      "コマンドラインからPythonを実行する際の挙動について、誤っているものを1つ選んでください。",
    code: null,
    options: [
      'python -c "print(1 + 2)" のように -c オプションを使うと、スクリプトファイルを作成せずにコマンドライン引数の文字列をPythonコードとして実行できる。',
      "スクリプトをコマンドラインから実行した場合、通常はインポートされたモジュールのバイトコードキャッシュ（.pyc）は __pycache__ に保存されるが、メインスクリプト自体の .pyc は通常作成されない。",
      "-i オプションを指定してスクリプトを実行すると、スクリプトの実行終了後にそのまま対話型インタープリタへ移行できる。",
      'python script.py arg1 arg2 のように実行したとき、スクリプト内で sys.argv[0] に格納されるのは常に "arg1" である。',
    ],
    answer: 3,
    explanation:
      'sys.argv[0] には実行されたスクリプト名（"script.py"）が格納され、最初の引数 "arg1" は sys.argv[1] に格納されます。',
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 's = "abcdef"\nprint(s[4:1:-1])',
    options: ['"edc"', '"dcb"', '"fed"', '""（空文字列）'],
    answer: 0,
    explanation:
      "s[4:1:-1] はインデックス4（'e'）から開始し、ステップ -1 でインデックス 1（'b'）の手前（インデックス 2）まで進むため、'e'・'d'・'c' が連結されて \"edc\" になります。",
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "x = 10\ny = 3\nprint(-x // y, x % -y)",
    options: ["-3 -1", "-4 -2", "-4 -1", "-3 2"],
    answer: 1,
    explanation:
      "床除算 // は負の無限大方向へ丸めるため -10 // 3 == -4。剰余 % は 10 - (10 // -3) * (-3) = 10 - (-4)*(-3) = -2 となります。",
  },
  {
    chapter: "3章 気楽な入門編",
    question:
      "文字列とリストの操作に関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      '文字列はイミュータブル（変更不可）であるため、s = "abc"; s[0] = "A" を実行すると TypeError が発生する。',
      "リストのスライス代入 a[1:3] = [10, 20, 30, 40] は要素数が異なっていても可能で、リストの長さが動的に変化する。",
      "文字列のインデックス参照で範囲外の正のインデックス（例：s[100]）を指定すると IndexError が発生するが、スライスで範囲外（例：s[2:100]）を指定しても IndexError にはならない。",
      "リストの連結演算子 a + b は元のリスト a をインプレース（破壊的）に書き換え、None を返す。",
    ],
    answer: 3,
    explanation:
      "リストの + 演算子は新しいリストを返します。インプレースで拡張するのは += や extend() です。",
  },
  {
    chapter: "3章 気楽な入門編",
    question:
      "次のコードを実行したときの出力として正しいものを1つ選んでください。",
    code: "a = [0]\nb = a * 3\nb[0] = 1\nprint(a, b)",
    options: [
      "[1] [1, 0, 0]",
      "[0] [1, 0, 0]",
      "[1] [1, 1, 1]",
      "[0] [1, 1, 1]",
    ],
    answer: 1,
    explanation:
      "b = a * 3 は [0, 0, 0] という新しいリストを作ります。b[0] = 1 は b の先頭要素を 1 に差し替えるだけで、a には影響しません。",
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'msg = "Python"\nprint(f"{msg!r:>10}")',
    options: ["    Python", "  'Python'", "'Python'  ", "Python    "],
    answer: 1,
    explanation:
      "!r で repr() 形式（'Python'、8文字）になり、:>10 で幅10の右寄せになるため空白2つ＋'Python' になります。",
  },
  {
    chapter: "3章 気楽な入門編",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "a = 0\nb = 5\nc = a and (b / a)\nprint(c)",
    options: ["ZeroDivisionError が発生する", "False", "0", "5"],
    answer: 2,
    explanation:
      "and は短絡評価を行うため、左辺 a（0＝偽）の時点で評価が止まり、その値 0 をそのまま返します（b / a は評価されません）。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'for n in range(2, 6):\n    if n == 4:\n        break\nelse:\n    print("完了")\nprint("終了")',
    options: [
      "完了 のあとに 終了 が出力される",
      "終了 のみが出力される",
      "完了 のみが出力される",
      "何も出力されない",
    ],
    answer: 1,
    explanation:
      'break でループを途中終了した場合、for...else の else 節は実行されず、ループ外の print("終了") のみ実行されます。',
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "次のコードを実行したときの出力として正しいものを1つ選んでください。",
    code: "funcs = []\nfor i in range(3):\n    funcs.append(lambda: i)\n\nprint([f() for f in funcs])",
    options: ["[0, 1, 2]", "[2, 2, 2]", "[3, 3, 3]", "NameError が発生する"],
    answer: 1,
    explanation:
      "lambda 内の変数 i は呼び出し時に外側のスコープから参照される（遅延束縛）ため、ループ終了後の i（2）がすべて返ります。",
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "次のコード（デフォルト引数の挙動）の出力として正しいものを1つ選んでください。",
    code: 'def add_item(val, bucket=[]):\n    bucket.append(val)\n    return bucket\n\nprint(add_item("a"))\nprint(add_item("b", []))\nprint(add_item("c"))',
    options: [
      "['a'] / ['b'] / ['c']",
      "['a'] / ['b'] / ['a', 'c']",
      "['a'] / ['a', 'b'] / ['a', 'b', 'c']",
      "毎回新しい空リストが作られるためすべて要素1つのリストになる",
    ],
    answer: 1,
    explanation:
      "デフォルト引数の [] は関数定義時に1度だけ評価されます。2回目は明示的に [] を渡しているため ['b']、3回目はデフォルトリストが再利用され ['a', 'c'] になります。",
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "関数の引数渡しとアンパックに関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "関数呼び出し時に位置引数のあとにキーワード引数を書くことはできるが、キーワード引数のあとに位置引数を書くことはできない。",
      "def f(a, /, b, *, c): と定義した場合、a は位置専用引数、b は位置またはキーワード引数、c はキーワード専用引数となる。",
      "関数呼び出しで *args と **kwargs を同時に展開する際、*args を **kwargs より後に書くことができる。",
      "def f(*args, **kwargs): のように定義すると、任意の数の位置引数とキーワード引数を受け取れる。",
    ],
    answer: 2,
    explanation:
      "関数呼び出し時、位置引数や *args のあとにキーワード引数や **kwargs を書くのがルールであり、**kwargs の後に *args（位置引数）は書けません。",
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "次のコードを実行したときの出力として正しいものを1つ選んでください。",
    code: 'def describe(point):\n    match point:\n        case (0, 0):\n            return "origin"\n        case (0, y):\n            return f"y-axis:{y}"\n        case (x, 0) if x > 0:\n            return f"pos-x:{x}"\n        case _:\n            return "other"\n\nprint(describe((-3, 0)))',
    options: ["origin", "y-axis:0", "pos-x:-3", "other"],
    answer: 3,
    explanation:
      "case (x, 0) if x > 0: はガード条件 x > 0 が偽（-3 > 0 は False）のため不成立となり、ワイルドカード case _: にマッチします。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "x = 100\ndef outer():\n    x = 200\n    def inner():\n        nonlocal x\n        x += 50\n        return x\n    return inner()\n\nprint(outer(), x)",
    options: ["250 100", "250 250", "150 100", "SyntaxError が発生する"],
    answer: 0,
    explanation:
      "nonlocal x は1つ外側の関数スコープ outer の x（200）を参照・更新して 250 を返します。グローバルの x（100）は変わりません。",
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "range() オブジェクトに関する説明として、正しいものを1つ選んでください。",
    code: null,
    options: [
      "range(0, 10, 2) を生成した時点で、0から8までの要素をすべてメモリ上のリストとして確保する。",
      "range オブジェクトはシーケンス型であり、インデックス参照（r[1]）やスライス、メンバーシップ判定（in）をサポートするが、要素の変更はできない。",
      "range(5, 1, -1) はステップが負であるため空のシーケンスになる。",
      "range(1.0, 5.0, 0.5) のように浮動小数点数を引数に指定できる。",
    ],
    answer: 1,
    explanation:
      "range は必要に応じて値を計算するイミュータブルなシーケンス型で、インデックス参照・スライス・in に対応しています（引数は整数のみ）。",
  },
  {
    chapter: "4章 制御構造ツール",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'def gen():\n    yield 1\n    return "done"\n    yield 2\n\ng = gen()\nprint(next(g))\ntry:\n    print(next(g))\nexcept StopIteration as e:\n    print(e.value)',
    options: [
      "1 のあとに None が出力される",
      "1 のあとに done が出力される",
      "1 のあとに 2 が出力される",
      "StopIteration の value 属性は存在しないため AttributeError になる",
    ],
    answer: 1,
    explanation:
      'ジェネレータ内で return "done" を実行すると、StopIteration 例外の .value 属性に "done" が格納されて送出されます。',
  },
  {
    chapter: "4章 制御構造ツール",
    question:
      "次のコードを実行したときの出力として正しいものを1つ選んでください。",
    code: "items = [1, 2, 3, 4, 5]\nfor x in items:\n    if x % 2 == 0:\n        items.remove(x)\nprint(items)",
    options: [
      "[1, 3, 5]",
      "[1, 3, 4, 5]",
      "[1, 2, 3, 5]",
      "RuntimeError が発生する",
    ],
    answer: 0,
    explanation:
      "for x in items: のイテレータはインデックス順に進みます。インデックス1で 2 が削除されてリストが [1, 3, 4, 5] になった後、イテレータはインデックス2へ進むため 4 が参照されて remove(4) が実行され、結果として [1, 3, 5] になります。",
  },
  {
    chapter: "5章 データ構造",
    question:
      "リストのメソッドに関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "list.append(x) は x を要素として末尾に1つ追加し、list.extend(iterable) は反復可能オブジェクトの各要素を展開して末尾に追加する。",
      "list.pop() は引数を省略すると末尾の要素を削除して返し、インデックスを指定するとその位置の要素を削除して返す。",
      "list.sort() は元のリストをインプレースで並び替え、None を返す。",
      "list.clear() はリストの全要素を削除するが、別の変数 b = a で参照していた場合、b には元の要素が残る。",
    ],
    answer: 3,
    explanation:
      "list.clear() はリストオブジェクト自体の中身をインプレースで空にするため、同じリストを参照している b からも要素が消えます。",
  },
  {
    chapter: "5章 データ構造",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "head, *mid, tail = [10]\nprint(head, mid, tail)",
    options: [
      "ValueError が発生する",
      "10 [] 10",
      "10 None None",
      "SyntaxError が発生する",
    ],
    answer: 0,
    explanation:
      "head と tail に最低2要素が必要ですが、[10] には1要素しかないためアンパック時に ValueError が発生します。",
  },
  {
    chapter: "5章 データ構造",
    question:
      "タプルと集合（set）に関する説明として、正しいものを1つ選んでください。",
    code: null,
    options: [
      '("a") は要素数1のタプルであり、型は tuple である。',
      "空の集合を作るには {} と書く。",
      "set の要素はハッシュ可能（イミュータブル等）である必要があり、list や dict を直接要素にすることはできない。",
      "{1, 2, 3} == {3, 1, 2} は挿入順が異なるため False になる。",
    ],
    answer: 2,
    explanation:
      'set の要素はハッシュ可能である必要があります（要素1のタプルは ("a",)、空の集合は set()、集合の等価比較は順序に依存しません）。',
  },
  {
    chapter: "5章 データ構造",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'd = {"a": 1, "b": 2}\nkeys = d.keys()\nd["c"] = 3\ndel d["a"]\nprint(list(keys))',
    options: [
      "['a', 'b']",
      "['b', 'c']",
      "['a', 'b', 'c']",
      "RuntimeError が発生する",
    ],
    answer: 1,
    explanation:
      "d.keys() は辞書ビューオブジェクトであり、辞書への追加・削除が動的に反映されます。",
  },
  {
    chapter: "5章 データ構造",
    question:
      "辞書（dict）に関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      'd.get("missing", 0) はキー "missing" が存在しない場合、KeyError を起こさずに 0 を返す。',
      '辞書内包表記 {k: len(k) for k in ["hi", "hello"]} を使って新しい辞書を作成できる。',
      "辞書のキーには変更可能なリストをそのまま指定できる。",
      'd.setdefault("k", []) は "k" が存在しない場合、キー "k" に [] を設定してそのリストを返す。',
    ],
    answer: 2,
    explanation:
      "辞書のキーはハッシュ可能（不変など）である必要があり、ミュータブルな list はキーにできません（TypeError: unhashable type: 'list'）。",
  },
  {
    chapter: "5章 データ構造",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: "matrix = [[1, 2], [3, 4]]\nshallow = matrix.copy()\nshallow[0].append(99)\nshallow.append([5, 6])\nprint(matrix)",
    options: [
      "[[1, 2], [3, 4]]",
      "[[1, 2, 99], [3, 4]]",
      "[[1, 2, 99], [3, 4], [5, 6]]",
      "[[1, 2, 99], [3, 4, 99]]",
    ],
    answer: 1,
    explanation:
      "浅いコピー（.copy()）なので内部リスト [1, 2] は共有されており .append(99) が反映されますが、外枠リストへの .append([5, 6]) は shallow 側にのみ反映されます。",
  },
  {
    chapter: "5章 データ構造",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'words = ["apple", "banana", "cherry", "date"]\nwords.sort(key=lambda s: (-len(s), s))\nprint(words)',
    options: [
      "['banana', 'cherry', 'apple', 'date']",
      "['date', 'apple', 'cherry', 'banana']",
      "['cherry', 'banana', 'apple', 'date']",
      "['banana', 'cherry', 'date', 'apple']",
    ],
    answer: 0,
    explanation:
      "-len(s) により文字数の降順（6文字→5文字→4文字）、同じ6文字の 'banana' と 'cherry' は第2要素 s の辞書順昇順で 'banana' が先になります。",
  },
  {
    chapter: "6章 モジュール",
    question:
      "モジュールの探索とインポートに関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "import mod を実行すると、sys.path に含まれるディレクトリを順に探索してモジュールを探す。",
      "同一プロセス内で import mod を2回実行しても、デフォルトではモジュールのトップレベルコードが毎回再実行されるわけではない。",
      "from pkg import * を使ったとき、パッケージ側に __all__ が定義されている場合、通常はそのリストに挙げられた名前がインポート対象となる。",
      'モジュールをスクリプトとして直接実行した場合、__name__ の値は常にそのファイル名（例："my_mod.py"）になる。',
    ],
    answer: 3,
    explanation:
      'スクリプトとして直接実行された場合、そのモジュールの __name__ は "__main__" になります。',
  },
  {
    chapter: "6章 モジュール",
    question:
      "パッケージと相対インポートに関する説明として、正しいものを1つ選んでください。",
    code: null,
    options: [
      '相対インポート（from . import helper）は、そのファイルが「スクリプトとして直接実行された場合（__name__ == "__main__"）」でも常に問題なく動作する。',
      "ディレクトリ内に __init__.py を配置すると、Pythonはそのディレクトリをパッケージとして扱える。",
      "import a.b.c と書いた場合、a は必ず標準ライブラリモジュールでなければならない。",
      "sys.modules はインポートされたモジュールのキャッシュ辞書であり、変更や削除を行うと SyntaxError が発生する。",
    ],
    answer: 1,
    explanation:
      "__init__.py を置くことでパッケージとして扱われます（直接実行ファイル内での相対インポートは ImportError になります）。",
  },
  {
    chapter: "7章 入出力",
    question:
      "ファイル入出力と json モジュールに関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      'with open("data.txt", "w", encoding="utf-8") as f: を使うと、例外が発生した場合でもブロック終了時にファイルが閉じられる。',
      'テキストモード（"r"）で開いたファイルオブジェクトの .read() は str を返し、バイナリモード（"rb"）で開いた場合は bytes を返す。',
      'json.dumps({"a": 1}) はPythonオブジェクトをJSON形式の文字列に変換し、json.loads(...) はJSON文字列をPythonオブジェクトに変換する。',
      "ファイルを開いた後、f.closed 属性はファイルが閉じられていると False、開いていると True になる。",
    ],
    answer: 3,
    explanation:
      "f.closed はファイルが閉じられているときに True、開いている間は False になります。",
  },
  {
    chapter: "8章 エラーと例外",
    question:
      "次のコードを実行したときの出力として正しいものを1つ選んでください。",
    code: 'def test():\n    try:\n        return "from_try"\n    finally:\n        return "from_finally"\n\nprint(test())',
    options: [
      "from_try",
      "from_finally",
      "from_try のあとに from_finally",
      "SyntaxError が発生する",
    ],
    answer: 1,
    explanation:
      "finally ブロック内に return がある場合、try 側の return 値を上書きして finally 側の戻り値が返ります。",
  },
  {
    chapter: "8章 エラーと例外",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'try:\n    x = int("10")\nexcept ValueError:\n    print("value_error")\nelse:\n    print("else_block")\nfinally:\n    print("finally_block")',
    options: [
      "else_block のみ出力される",
      "finally_block のみ出力される",
      "else_block のあとに finally_block が出力される",
      "value_error のあとに finally_block が出力される",
    ],
    answer: 2,
    explanation:
      "try ブロックで例外が発生しなかったため else ブロックが実行され、その後必ず finally ブロックが実行されます。",
  },
  {
    chapter: "8章 エラーと例外",
    question:
      "例外の送出と捕捉に関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "except 節で継承関係のある例外を指定する場合、サブクラスを先に、基底クラスを後に書く（先に基底クラスを書くとサブクラス側の except に到達しない）。",
      "raise を引数なしで書くと、現在処理中の例外を再送出（re-raise）できる。",
      'raise ValueError("bad") from exc のように書くと、元の例外 exc を原因（__cause__）として連鎖させることができる。',
      'assert cond, "msg" は、実行時に最適化フラグ（-O）が有効であっても必ず AssertionError を発生させる。',
    ],
    answer: 3,
    explanation:
      "Python を最適化オプション（-O）付きで実行すると assert 文は無効化され、評価も例外送出も行われません。",
  },
  {
    chapter: "8章 エラーと例外",
    question:
      "except*（ExceptionGroup の捕捉）に関する説明として、正しいものを1つ選んでください。",
    code: null,
    options: [
      "except* は複数の異なる例外をまとめて束ねた BaseExceptionGroup / ExceptionGroup に対して、合致するサブグループを分岐して捕捉するために導入された構文である。",
      "except* は通常の単一例外（ZeroDivisionError 単体など）には一切使えず、必ず ExceptionGroup を送出したときのみ有効である。",
      "except* ValueError as eg: の eg は、捕捉された単一の ValueError インスタンスそのものである。",
      "except* は Python 2.7 から存在する構文である。",
    ],
    answer: 0,
    explanation:
      "except*（Python 3.11+）は ExceptionGroup から特定の例外型のサブグループを抽出して処理するための構文です（単一例外もサブグループとして捕捉できます）。",
  },
  {
    chapter: "9章 クラス",
    question: "次のコードの出力として正しいものを1つ選んでください。",
    code: 'class Box:\n    tags = []\n\n    def __init__(self, name):\n        self.name = name\n\na = Box("A")\nb = Box("B")\na.tags.append("urgent")\nb.tags = ["normal"]\n\nprint(a.tags, b.tags, Box.tags)',
    options: [
      "['urgent'] ['normal'] ['urgent']",
      "['urgent'] ['normal'] []",
      "['urgent', 'normal'] ['normal'] ['urgent', 'normal']",
      "['urgent'] ['normal'] ['normal']",
    ],
    answer: 0,
    explanation:
      'a.tags.append("urgent") はクラス属性 Box.tags のリストを直接変更し、b.tags = ["normal"] は b 専用のインスタンス属性を新たに作成します。',
  },
  {
    chapter: "9章 クラス",
    question:
      "クラスと継承・メソッドに関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "クラスのメソッド解決順序（MRO）は クラス名.__mro__ や クラス名.mro() で確認できる。",
      "@staticmethod で定義されたメソッドは、第1引数としてインスタンス（self）もクラス（cls）も自動的に受け取らない。",
      "@classmethod で定義されたメソッドは、第1引数としてクラスオブジェクトを受け取り、サブクラスから呼ぶとサブクラスが渡される。",
      "Pythonではプライベート属性を強制するアクセス修飾子（private キーワード）が存在し、_name と書くと外部から一切アクセスできなくなる。",
    ],
    answer: 3,
    explanation:
      "Python に private キーワードはなく、_name は「内部用」という慣習（__name は名前マングリング）であり、外部アクセスを完全に禁止するものではありません。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "os、sys、glob に関する説明として、正しいものを1つ選んでください。",
    code: null,
    options: [
      "os.listdir() は指定したディレクトリ内のエントリ名（ファイル名やサブディレクトリ名）のリストを返す。",
      "sys.exit() は例外を送出せずにプロセスを即座に強制終了させるため、try...finally は実行されない。",
      "glob.glob() は正規表現（regex）パターンを使ってファイル名を検索する関数である。",
      "sys.stderr は標準出力であり、print(..., file=sys.stderr) は通常の出力と同じストリームに書き込む。",
    ],
    answer: 0,
    explanation:
      "os.listdir() はディレクトリ内のエントリ名リストを返します（sys.exit() は SystemExit 例外を送出し、glob はシェル風ワイルドカードを使います）。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "math、random、statistics に関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "math.isclose(a, b) は浮動小数点数の近似等価性を判定するために利用できる。",
      "random.choice(seq) は空のシーケンスを渡すと IndexError を送出する。",
      "random.shuffle(x) は新しいシャッフル済みリストを返すが、元のリスト x は変更しない。",
      "statistics.mean() や statistics.median() は数値データの平均値や中央値を計算する。",
    ],
    answer: 2,
    explanation:
      "random.shuffle(x) は元のリスト x をインプレース（破壊的）にシャッフルし、戻り値として None を返します。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "datetime モジュールに関する説明として、正しいものを1つ選んでください。",
    code: null,
    options: [
      "datetime.date オブジェクト同士を引き算すると datetime.timedelta オブジェクトが得られる。",
      "datetime.datetime.now() は常に UTC（協定世界時）の naive な日時を返す。",
      "timedelta は「月（months）」や「年（years）」を引数として直接受け取れる。",
      "strftime() は日時文字列を datetime オブジェクトに変換し、strptime() は datetime を文字列に変換する。",
    ],
    answer: 0,
    explanation:
      "date（または datetime）同士の引き算結果は timedelta になります（now() はローカル時刻、strftime が書式化、strptime が文字列からのパースです）。",
  },
  {
    chapter: "10章 標準ライブラリめぐり",
    question:
      "urllib.request や smtplib などの標準ライブラリに関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "urllib.request.urlopen() で開いたレスポンスオブジェクトはコンテキストマネージャ（with 文）として扱える。",
      "smtplib はSMTP（Simple Mail Transfer Protocol）クライアント機能を提供する標準モジュールである。",
      "smtplib.SMTP で接続したあと、starttls() を呼ぶことで通信をTLSで暗号化できる。",
      "smtplib.SMTP.sendmail() の第2引数には宛先アドレスを1つの文字列としてしか渡せず、複数宛先をリストで渡すと TypeError になる。",
    ],
    answer: 3,
    explanation:
      "sendmail() の第2引数（to_addrs）には、単一の文字列だけでなく宛先文字列のリスト（複数宛先）も渡すことができます。",
  },
  {
    chapter: "11章 標準ライブラリめぐり─PartII",
    question:
      "pprint、reprlib、textwrap、decimal、collections に関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "decimal.Decimal を使うと、二進浮動小数点数（float）で起きる 0.1 + 0.2 == 0.3 のような誤差の問題を避けて十進演算ができる。",
      "collections.deque は両端からの要素追加・削除（append / appendleft / pop / popleft）が高速なデータ構造である。",
      "reprlib.repr() は非常に大きなコンテナや長い文字列を短縮表現（... を含む表現）にして返すことができる。",
      "textwrap.fill() はテキストを指定幅で折り返した文字列のリストを返す関数である。",
    ],
    answer: 3,
    explanation:
      "textwrap.fill() は改行を含む1つの文字列（str）を返します。文字列のリストを返すのは textwrap.wrap() です。",
  },
  {
    chapter: "12章 仮想環境とパッケージ",
    question:
      "仮想環境（venv）とパッケージ管理に関する説明として、誤っているものを1つ選んでください。",
    code: null,
    options: [
      "Python 3.3以降で標準導入された venv モジュールを使うと、プロジェクトごとに独立した仮想環境を作成できる。",
      "venv で作成した環境ディレクトリ内には、設定情報を記録する pyvenv.cfg ファイルが配置される。",
      "pip list でインストール済みパッケージの一覧を確認でき、pip freeze > requirements.txt で依存関係を出力できる。",
      "仮想環境を有効化（activate）せずに python -m pip install パッケージ名 を実行した場合、常に仮想環境側だけにインストールされる。",
    ],
    answer: 3,
    explanation:
      "有効化せずに python -m pip install を実行すると、その python コマンドが指している環境（通常はグローバル環境）にインストールされます。",
  },
  {
    chapter: "14章 対話環境での入力行編集とヒストリ置換",
    question:
      "対話型インタープリタでの入力行編集やヒストリに関する説明として、最も適切なものを1つ選んでください。",
    code: null,
    options: [
      "対話型インタープリタでは、直前に評価された（None 以外の）式の結果が自動的に組み込み変数 _ に束縛される。",
      "対話型インタープリタでは、一度入力した行やコマンド履歴は上矢印キーなどで辿ることはできず、すべて再入力する必要がある。",
      "対話型インタープリタで複数行のブロック（if や def など）を入力するとき、継続行には通常 >>> が表示され、一次プロンプトは ... である。",
      "sys.ps1 と sys.ps2 を書き換えても、対話型インタープリタのプロンプト表示には一切反映されない。",
    ],
    answer: 0,
    explanation:
      "対話モードでは直前の非 None 評価結果が _ に保存されます（一次プロンプトは >>>、継続行は ... で、sys.ps1 / sys.ps2 で変更可能です）。",
  },
];
const difficultyConfig = {
  standard: {
    label: "難易度：標準（基礎〜標準・40問ランダム）",
    questions: standardQuestions,
    shuffle: true,
  },
  hard: {
    label: "難易度：高難度（応用・境界・40問ランダム）",
    questions: hardQuestions,
    shuffle: true,
  },
};

const STORAGE_KEY = "python_mock_exam_session_v1";

// DOM要素
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const backToStartBtn = document.getElementById("back-to-start-btn");
const restartBtn = document.getElementById("restart-btn");

const progressBar = document.getElementById("progress-bar");
const chapterBadge = document.getElementById("chapter-badge");
const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("question-text");
const codeBlock = document.getElementById("code-block");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackExplanation = document.getElementById("feedback-explanation");
const actionBtn = document.getElementById("action-btn");

const resultDifficultyLabel = document.getElementById(
  "result-difficulty-label",
);
const scoreRate = document.getElementById("score-rate");
const scoreDetail = document.getElementById("score-detail");
const passBadge = document.getElementById("pass-badge");
const reviewSection = document.getElementById("review-section");
const reviewItems = document.getElementById("review-items");

const labels = ["A", "B", "C", "D"];

let currentDifficulty = "standard";
let activeQuizData = standardQuestions;
let currentIndex = 0;
let score = 0;
let selectedOption = null;
let isAnswered = false;
let wrongAnswers = [];

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getSelectedDifficulty() {
  const checked = document.querySelector('input[name="difficulty"]:checked');
  return checked && difficultyConfig[checked.value]
    ? checked.value
    : "standard";
}

function setRadioDifficulty(difficultyKey) {
  const radio = document.querySelector(
    `input[name="difficulty"][value="${difficultyKey}"]`,
  );
  if (radio) {
    radio.checked = true;
  }
}

function getCurrentScreenName() {
  if (!quizScreen.classList.contains("hidden")) return "quiz";
  if (!resultScreen.classList.contains("hidden")) return "result";
  return "start";
}

function saveState() {
  try {
    const payload = {
      screen: getCurrentScreenName(),
      currentDifficulty,
      activeQuizData,
      currentIndex,
      score,
      selectedOption,
      isAnswered,
      wrongAnswers,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    // ストレージ上限やプライベートモード制限時は無視して進行を継続
  }
}

function clearState() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // 無視
  }
}

function startQuiz(difficultyKey) {
  currentDifficulty = difficultyKey;
  const config = difficultyConfig[currentDifficulty];
  activeQuizData = config.shuffle
    ? shuffleArray(config.questions)
    : [...config.questions];
  currentIndex = 0;
  score = 0;
  selectedOption = null;
  isAnswered = false;
  wrongAnswers = [];

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  renderQuestion();
  saveState();
}

function renderQuestion() {
  const q = activeQuizData[currentIndex];
  if (!q) return;

  const progressPercent = (currentIndex / activeQuizData.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
  chapterBadge.textContent = q.chapter;
  questionCounter.textContent = `問題 ${currentIndex + 1} / ${activeQuizData.length}`;

  questionText.textContent = `Q${currentIndex + 1}. ${q.question}`;
  if (q.code) {
    codeBlock.textContent = q.code;
    codeBlock.classList.remove("hidden");
  } else {
    codeBlock.classList.add("hidden");
  }

  optionsContainer.innerHTML = "";
  q.options.forEach((optText, idx) => {
    const label = document.createElement("label");
    label.className = "option-item";
    label.dataset.index = idx;

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.value = idx;
    if (selectedOption === idx) {
      radio.checked = true;
    }

    const prefix = document.createElement("span");
    prefix.className = "option-label-prefix";
    prefix.textContent = `${labels[idx]}.`;

    const textSpan = document.createElement("span");
    textSpan.className = "option-text";
    textSpan.textContent = optText;

    label.appendChild(radio);
    label.appendChild(prefix);
    label.appendChild(textSpan);

    label.addEventListener("click", () => {
      if (isAnswered) return;
      selectedOption = idx;
      radio.checked = true;
      actionBtn.disabled = false;
      saveState();
    });

    optionsContainer.appendChild(label);
  });

  if (isAnswered) {
    applyAnsweredVisuals(q);
  } else {
    feedbackBox.className = "feedback";
    actionBtn.textContent = "回答する";
    actionBtn.disabled = selectedOption === null;
  }
}

function applyAnsweredVisuals(q) {
  const isCorrect = selectedOption === q.answer;
  const optionElements = optionsContainer.querySelectorAll(".option-item");
  optionElements.forEach((el, idx) => {
    el.classList.add("disabled");
    el.querySelector("input").disabled = true;
    if (idx === q.answer) {
      el.classList.add("correct");
    } else if (idx === selectedOption && !isCorrect) {
      el.classList.add("wrong");
    }
  });

  feedbackBox.className = `feedback show ${isCorrect ? "is-correct" : "is-wrong"}`;
  feedbackTitle.textContent = isCorrect
    ? "⭕ 正解！"
    : `❌ 不正解（正解は ${labels[q.answer]}）`;
  feedbackExplanation.textContent = q.explanation;

  actionBtn.disabled = false;
  actionBtn.textContent =
    currentIndex === activeQuizData.length - 1 ? "結果を見る" : "次の問題へ";
}

function checkAnswer() {
  if (selectedOption === null || isAnswered) return;
  isAnswered = true;

  const q = activeQuizData[currentIndex];
  const isCorrect = selectedOption === q.answer;

  if (isCorrect) {
    score++;
  } else {
    wrongAnswers.push({
      number: currentIndex + 1,
      chapter: q.chapter,
      question: q.question,
      yourAnswer: `${labels[selectedOption]}. ${q.options[selectedOption]}`,
      correctAnswer: `${labels[q.answer]}. ${q.options[q.answer]}`,
      explanation: q.explanation,
    });
  }

  applyAnsweredVisuals(q);
  saveState();
}

function showResult() {
  progressBar.style.width = "100%";
  startScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const rate = Math.round((score / activeQuizData.length) * 1000) / 10;
  const passed = rate >= 70;

  resultDifficultyLabel.textContent = difficultyConfig[currentDifficulty].label;
  scoreRate.textContent = `${rate}%`;
  scoreDetail.textContent = `${activeQuizData.length}問中 ${score}問正解`;

  passBadge.textContent = passed
    ? "合格ライン達成！（70%以上）"
    : "合格ラインまであと一歩（目標：70%以上）";
  passBadge.className = `pass-badge ${passed ? "pass" : "fail"}`;

  if (wrongAnswers.length > 0) {
    reviewSection.classList.remove("hidden");
    reviewItems.innerHTML = "";
    wrongAnswers.forEach((item) => {
      const div = document.createElement("div");
      div.className = "review-item";
      div.innerHTML = `
        <div class="review-item-head">Q${item.number}（${item.chapter}）</div>
        <p><strong>問題：</strong>${escapeHtml(item.question)}</p>
        <p><strong>あなたの回答：</strong>${escapeHtml(item.yourAnswer)}</p>
        <p><strong>正解：</strong>${escapeHtml(item.correctAnswer)}</p>
        <p><strong>解説：</strong>${escapeHtml(item.explanation)}</p>
      `;
      reviewItems.appendChild(div);
    });
  } else {
    reviewSection.classList.add("hidden");
  }

  saveState();
}

function restoreState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const saved = JSON.parse(raw);
    if (!saved || !difficultyConfig[saved.currentDifficulty]) return;
    if (
      !Array.isArray(saved.activeQuizData) ||
      saved.activeQuizData.length === 0
    )
      return;

    currentDifficulty = saved.currentDifficulty;
    setRadioDifficulty(currentDifficulty);
    activeQuizData = saved.activeQuizData;
    currentIndex = Math.min(
      Math.max(Number(saved.currentIndex) || 0, 0),
      activeQuizData.length - 1,
    );
    score = Number(saved.score) || 0;
    selectedOption =
      typeof saved.selectedOption === "number" ? saved.selectedOption : null;
    isAnswered = Boolean(saved.isAnswered);
    wrongAnswers = Array.isArray(saved.wrongAnswers) ? saved.wrongAnswers : [];

    if (saved.screen === "quiz") {
      startScreen.classList.add("hidden");
      resultScreen.classList.add("hidden");
      quizScreen.classList.remove("hidden");
      renderQuestion();
    } else if (saved.screen === "result") {
      showResult();
    }
  } catch (e) {
    clearState();
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

startBtn.addEventListener("click", () => {
  startQuiz(getSelectedDifficulty());
});

actionBtn.addEventListener("click", () => {
  if (!isAnswered) {
    checkAnswer();
  } else if (currentIndex < activeQuizData.length - 1) {
    currentIndex++;
    selectedOption = null;
    isAnswered = false;
    renderQuestion();
    saveState();
  } else {
    showResult();
  }
});

restartBtn.addEventListener("click", () => {
  startQuiz(currentDifficulty);
});

backToStartBtn.addEventListener("click", () => {
  clearState();
  resultScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

restoreState();
