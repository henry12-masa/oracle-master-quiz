window.quizData = window.quizData || {};

window.quizData.javaGold = [
  {
    "q": "Java Gold SE 11 練習問題1：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題2：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題3：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題4：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題5：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題6：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題7：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題8：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題9：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題10：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題11：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "staticメソッドが必須",
      "defaultメソッド禁止",
      "抽象メソッドが1つ",
      "抽象メソッドが2つ"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題12：Streamで中間操作に当たるものは？",
    "c": [
      "count",
      "filter",
      "collect",
      "forEach"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題13：Streamで終端操作に当たるものは？",
    "c": [
      "collect",
      "map",
      "filter",
      "peek"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題14：Optionalで値があるか確認するメソッドは？",
    "c": [
      "exists",
      "hasValue",
      "notNull",
      "isPresent"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題15：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "staticである",
      "finalである",
      "AutoCloseableを実装している",
      "Serializableを実装している"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題16：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "ResultSet",
      "ExecutorService",
      "StringBuilder",
      "Path"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題17：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Path",
      "FileReader",
      "Socket",
      "Locale"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題18：JDBCでSQL実行結果を表すものは？",
    "c": [
      "PreparedQuery",
      "DataTable",
      "SqlRow",
      "ResultSet"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題19：モジュール定義ファイル名は？",
    "c": [
      "pom.xml",
      "manifest.mf",
      "module-info.java",
      "package-info.java"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題20：並列Streamを作る代表的メソッドは？",
    "c": [
      "asyncStream",
      "parallelStream",
      "multiStream",
      "threadStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題21：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題22：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題23：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題24：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題25：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題26：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題27：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題28：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題29：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題30：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題31：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "staticメソッドが必須",
      "defaultメソッド禁止",
      "抽象メソッドが1つ",
      "抽象メソッドが2つ"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題32：Streamで中間操作に当たるものは？",
    "c": [
      "count",
      "filter",
      "collect",
      "forEach"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題33：Streamで終端操作に当たるものは？",
    "c": [
      "collect",
      "map",
      "filter",
      "peek"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題34：Optionalで値があるか確認するメソッドは？",
    "c": [
      "exists",
      "hasValue",
      "notNull",
      "isPresent"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題35：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "staticである",
      "finalである",
      "AutoCloseableを実装している",
      "Serializableを実装している"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題36：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "ResultSet",
      "ExecutorService",
      "StringBuilder",
      "Path"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題37：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Path",
      "FileReader",
      "Socket",
      "Locale"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題38：JDBCでSQL実行結果を表すものは？",
    "c": [
      "PreparedQuery",
      "DataTable",
      "SqlRow",
      "ResultSet"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題39：モジュール定義ファイル名は？",
    "c": [
      "pom.xml",
      "manifest.mf",
      "module-info.java",
      "package-info.java"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題40：並列Streamを作る代表的メソッドは？",
    "c": [
      "asyncStream",
      "parallelStream",
      "multiStream",
      "threadStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題41：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題42：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題43：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題44：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題45：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題46：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題47：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題48：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題49：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題50：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題51：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "staticメソッドが必須",
      "defaultメソッド禁止",
      "抽象メソッドが1つ",
      "抽象メソッドが2つ"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題52：Streamで中間操作に当たるものは？",
    "c": [
      "count",
      "filter",
      "collect",
      "forEach"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題53：Streamで終端操作に当たるものは？",
    "c": [
      "collect",
      "map",
      "filter",
      "peek"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題54：Optionalで値があるか確認するメソッドは？",
    "c": [
      "exists",
      "hasValue",
      "notNull",
      "isPresent"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題55：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "staticである",
      "finalである",
      "AutoCloseableを実装している",
      "Serializableを実装している"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題56：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "ResultSet",
      "ExecutorService",
      "StringBuilder",
      "Path"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題57：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Path",
      "FileReader",
      "Socket",
      "Locale"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題58：JDBCでSQL実行結果を表すものは？",
    "c": [
      "PreparedQuery",
      "DataTable",
      "SqlRow",
      "ResultSet"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題59：モジュール定義ファイル名は？",
    "c": [
      "pom.xml",
      "manifest.mf",
      "module-info.java",
      "package-info.java"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題60：並列Streamを作る代表的メソッドは？",
    "c": [
      "asyncStream",
      "parallelStream",
      "multiStream",
      "threadStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題61：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題62：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題63：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題64：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題65：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題66：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題67：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題68：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題69：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題70：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題71：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "staticメソッドが必須",
      "defaultメソッド禁止",
      "抽象メソッドが1つ",
      "抽象メソッドが2つ"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題72：Streamで中間操作に当たるものは？",
    "c": [
      "count",
      "filter",
      "collect",
      "forEach"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題73：Streamで終端操作に当たるものは？",
    "c": [
      "collect",
      "map",
      "filter",
      "peek"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題74：Optionalで値があるか確認するメソッドは？",
    "c": [
      "exists",
      "hasValue",
      "notNull",
      "isPresent"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題75：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "staticである",
      "finalである",
      "AutoCloseableを実装している",
      "Serializableを実装している"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題76：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "ResultSet",
      "ExecutorService",
      "StringBuilder",
      "Path"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題77：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Path",
      "FileReader",
      "Socket",
      "Locale"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題78：JDBCでSQL実行結果を表すものは？",
    "c": [
      "PreparedQuery",
      "DataTable",
      "SqlRow",
      "ResultSet"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題79：モジュール定義ファイル名は？",
    "c": [
      "pom.xml",
      "manifest.mf",
      "module-info.java",
      "package-info.java"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題80：並列Streamを作る代表的メソッドは？",
    "c": [
      "asyncStream",
      "parallelStream",
      "multiStream",
      "threadStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題81：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題82：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題83：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題84：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題85：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題86：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題87：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題88：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題89：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題90：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題91：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "staticメソッドが必須",
      "defaultメソッド禁止",
      "抽象メソッドが1つ",
      "抽象メソッドが2つ"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題92：Streamで中間操作に当たるものは？",
    "c": [
      "count",
      "filter",
      "collect",
      "forEach"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題93：Streamで終端操作に当たるものは？",
    "c": [
      "collect",
      "map",
      "filter",
      "peek"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題94：Optionalで値があるか確認するメソッドは？",
    "c": [
      "exists",
      "hasValue",
      "notNull",
      "isPresent"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題95：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "staticである",
      "finalである",
      "AutoCloseableを実装している",
      "Serializableを実装している"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題96：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "ResultSet",
      "ExecutorService",
      "StringBuilder",
      "Path"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題97：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Path",
      "FileReader",
      "Socket",
      "Locale"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題98：JDBCでSQL実行結果を表すものは？",
    "c": [
      "PreparedQuery",
      "DataTable",
      "SqlRow",
      "ResultSet"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題99：モジュール定義ファイル名は？",
    "c": [
      "pom.xml",
      "manifest.mf",
      "module-info.java",
      "package-info.java"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題100：並列Streamを作る代表的メソッドは？",
    "c": [
      "asyncStream",
      "parallelStream",
      "multiStream",
      "threadStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題101：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題102：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題103：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題104：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題105：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題106：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題107：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題108：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題109：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題110：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題111：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "staticメソッドが必須",
      "defaultメソッド禁止",
      "抽象メソッドが1つ",
      "抽象メソッドが2つ"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題112：Streamで中間操作に当たるものは？",
    "c": [
      "count",
      "filter",
      "collect",
      "forEach"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題113：Streamで終端操作に当たるものは？",
    "c": [
      "collect",
      "map",
      "filter",
      "peek"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題114：Optionalで値があるか確認するメソッドは？",
    "c": [
      "exists",
      "hasValue",
      "notNull",
      "isPresent"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題115：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "staticである",
      "finalである",
      "AutoCloseableを実装している",
      "Serializableを実装している"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題116：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "ResultSet",
      "ExecutorService",
      "StringBuilder",
      "Path"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題117：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Path",
      "FileReader",
      "Socket",
      "Locale"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題118：JDBCでSQL実行結果を表すものは？",
    "c": [
      "PreparedQuery",
      "DataTable",
      "SqlRow",
      "ResultSet"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題119：モジュール定義ファイル名は？",
    "c": [
      "pom.xml",
      "manifest.mf",
      "module-info.java",
      "package-info.java"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題120：並列Streamを作る代表的メソッドは？",
    "c": [
      "asyncStream",
      "parallelStream",
      "multiStream",
      "threadStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題121：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題122：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題123：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題124：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題125：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題126：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題127：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題128：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題129：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題130：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題131：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "staticメソッドが必須",
      "defaultメソッド禁止",
      "抽象メソッドが1つ",
      "抽象メソッドが2つ"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題132：Streamで中間操作に当たるものは？",
    "c": [
      "count",
      "filter",
      "collect",
      "forEach"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題133：Streamで終端操作に当たるものは？",
    "c": [
      "collect",
      "map",
      "filter",
      "peek"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題134：Optionalで値があるか確認するメソッドは？",
    "c": [
      "exists",
      "hasValue",
      "notNull",
      "isPresent"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題135：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "staticである",
      "finalである",
      "AutoCloseableを実装している",
      "Serializableを実装している"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題136：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "ResultSet",
      "ExecutorService",
      "StringBuilder",
      "Path"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題137：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Path",
      "FileReader",
      "Socket",
      "Locale"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題138：JDBCでSQL実行結果を表すものは？",
    "c": [
      "PreparedQuery",
      "DataTable",
      "SqlRow",
      "ResultSet"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題139：モジュール定義ファイル名は？",
    "c": [
      "pom.xml",
      "manifest.mf",
      "module-info.java",
      "package-info.java"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題140：並列Streamを作る代表的メソッドは？",
    "c": [
      "asyncStream",
      "parallelStream",
      "multiStream",
      "threadStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題141：ラムダ式で関数型インタフェースを表す条件は？",
    "c": [
      "抽象メソッドが1つ",
      "抽象メソッドが2つ",
      "staticメソッドが必須",
      "defaultメソッド禁止"
    ],
    "a": "抽象メソッドが1つ",
    "e": "関数型インタフェースは抽象メソッドが1つです。"
  },
  {
    "q": "Java Gold SE 11 練習問題142：Streamで中間操作に当たるものは？",
    "c": [
      "collect",
      "forEach",
      "count",
      "filter"
    ],
    "a": "filter",
    "e": "filter/mapなどは中間操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題143：Streamで終端操作に当たるものは？",
    "c": [
      "filter",
      "peek",
      "collect",
      "map"
    ],
    "a": "collect",
    "e": "collect/count/forEachなどは終端操作です。"
  },
  {
    "q": "Java Gold SE 11 練習問題144：Optionalで値があるか確認するメソッドは？",
    "c": [
      "notNull",
      "isPresent",
      "exists",
      "hasValue"
    ],
    "a": "isPresent",
    "e": "OptionalはisPresentで値の有無を確認できます。"
  },
  {
    "q": "Java Gold SE 11 練習問題145：try-with-resourcesで自動クローズされる条件は？",
    "c": [
      "AutoCloseableを実装している",
      "Serializableを実装している",
      "staticである",
      "finalである"
    ],
    "a": "AutoCloseableを実装している",
    "e": "AutoCloseableが自動クローズ対象です。"
  },
  {
    "q": "Java Gold SE 11 練習問題146：並行処理でタスク実行を管理する代表的APIは？",
    "c": [
      "StringBuilder",
      "Path",
      "ResultSet",
      "ExecutorService"
    ],
    "a": "ExecutorService",
    "e": "ExecutorServiceはスレッドプール管理に使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題147：java.nio.fileでパスを表す代表的型は？",
    "c": [
      "Socket",
      "Locale",
      "Path",
      "FileReader"
    ],
    "a": "Path",
    "e": "NIO.2ではPathを使います。"
  },
  {
    "q": "Java Gold SE 11 練習問題148：JDBCでSQL実行結果を表すものは？",
    "c": [
      "SqlRow",
      "ResultSet",
      "PreparedQuery",
      "DataTable"
    ],
    "a": "ResultSet",
    "e": "SELECT結果はResultSetで扱います。"
  },
  {
    "q": "Java Gold SE 11 練習問題149：モジュール定義ファイル名は？",
    "c": [
      "module-info.java",
      "package-info.java",
      "pom.xml",
      "manifest.mf"
    ],
    "a": "module-info.java",
    "e": "Javaモジュールはmodule-info.javaで定義します。"
  },
  {
    "q": "Java Gold SE 11 練習問題150：並列Streamを作る代表的メソッドは？",
    "c": [
      "multiStream",
      "threadStream",
      "asyncStream",
      "parallelStream"
    ],
    "a": "parallelStream",
    "e": "parallelStreamで並列処理を利用できます。"
  }
];
