const quizData = [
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

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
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
const scoreRate = document.getElementById("score-rate");
const scoreDetail = document.getElementById("score-detail");
const passBadge = document.getElementById("pass-badge");
const reviewSection = document.getElementById("review-section");
const reviewItems = document.getElementById("review-items");
const restartBtn = document.getElementById("restart-btn");

const labels = ["A", "B", "C", "D"];

let currentIndex = 0;
let score = 0;
let selectedOption = null;
let isAnswered = false;
let wrongAnswers = [];

function renderQuestion() {
  const q = quizData[currentIndex];
  selectedOption = null;
  isAnswered = false;

  const progressPercent = (currentIndex / quizData.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
  chapterBadge.textContent = q.chapter;
  questionCounter.textContent = `問題 ${currentIndex + 1} / ${quizData.length}`;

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
    });

    optionsContainer.appendChild(label);
  });

  feedbackBox.className = "feedback";
  actionBtn.textContent = "回答する";
  actionBtn.disabled = true;
}

function checkAnswer() {
  if (selectedOption === null || isAnswered) return;
  isAnswered = true;

  const q = quizData[currentIndex];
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

  actionBtn.textContent =
    currentIndex === quizData.length - 1 ? "結果を見る" : "次の問題へ";
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const rate = Math.round((score / quizData.length) * 1000) / 10;
  const passed = rate >= 70;

  scoreRate.textContent = `${rate}%`;
  scoreDetail.textContent = `${quizData.length}問中 ${score}問正解`;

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
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

actionBtn.addEventListener("click", () => {
  if (!isAnswered) {
    checkAnswer();
  } else if (currentIndex < quizData.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  wrongAnswers = [];
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
});

renderQuestion();
