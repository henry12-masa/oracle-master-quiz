window.quizData = window.quizData || {};

window.quizData.oracleSilver = [
  {
    "q": "Oracle Master Silver 練習問題1：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題2：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題3：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題4：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題5：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題6：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題7：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題8：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題9：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題10：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題11：データベースインスタンスを構成する代表要素は？",
    "c": [
      "ユーザーだけ",
      "SQL文だけ",
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題12：Oracleの主要なメモリ領域は？",
    "c": [
      "REDO",
      "SGA",
      "DDL",
      "DML"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題13：障害復旧に重要なログは？",
    "c": [
      "REDOログ",
      "一時表",
      "ビュー",
      "シノニム"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題14：バックアップとリカバリの代表ツールは？",
    "c": [
      "SQL*Loader",
      "Data Pumpのみ",
      "AWR",
      "RMAN"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題15：表領域に含まれる物理ファイルは？",
    "c": [
      "監査ファイルだけ",
      "パラメータファイルだけ",
      "データファイル",
      "制御ファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題16：ユーザー権限を付与するSQLは？",
    "c": [
      "ALLOW",
      "GRANT",
      "REVOKE",
      "DENY"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題17：ユーザー権限を取り消すSQLは？",
    "c": [
      "REVOKE",
      "GRANT",
      "DROP",
      "FLASHBACK"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題18：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "リスナー",
      "表領域",
      "制御ファイル",
      "オプティマイザ"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題19：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "LGWR",
      "SMON",
      "リスナー",
      "DBWn"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題20：自動ワークロードリポジトリの略称は？",
    "c": [
      "ASHのみ",
      "AWR",
      "ADR",
      "ASM"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題21：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題22：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題23：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題24：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題25：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題26：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題27：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題28：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題29：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題30：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題31：データベースインスタンスを構成する代表要素は？",
    "c": [
      "ユーザーだけ",
      "SQL文だけ",
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題32：Oracleの主要なメモリ領域は？",
    "c": [
      "REDO",
      "SGA",
      "DDL",
      "DML"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題33：障害復旧に重要なログは？",
    "c": [
      "REDOログ",
      "一時表",
      "ビュー",
      "シノニム"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題34：バックアップとリカバリの代表ツールは？",
    "c": [
      "SQL*Loader",
      "Data Pumpのみ",
      "AWR",
      "RMAN"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題35：表領域に含まれる物理ファイルは？",
    "c": [
      "監査ファイルだけ",
      "パラメータファイルだけ",
      "データファイル",
      "制御ファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題36：ユーザー権限を付与するSQLは？",
    "c": [
      "ALLOW",
      "GRANT",
      "REVOKE",
      "DENY"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題37：ユーザー権限を取り消すSQLは？",
    "c": [
      "REVOKE",
      "GRANT",
      "DROP",
      "FLASHBACK"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題38：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "リスナー",
      "表領域",
      "制御ファイル",
      "オプティマイザ"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題39：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "LGWR",
      "SMON",
      "リスナー",
      "DBWn"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題40：自動ワークロードリポジトリの略称は？",
    "c": [
      "ASHのみ",
      "AWR",
      "ADR",
      "ASM"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題41：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題42：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題43：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題44：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題45：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題46：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題47：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題48：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題49：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題50：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題51：データベースインスタンスを構成する代表要素は？",
    "c": [
      "ユーザーだけ",
      "SQL文だけ",
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題52：Oracleの主要なメモリ領域は？",
    "c": [
      "REDO",
      "SGA",
      "DDL",
      "DML"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題53：障害復旧に重要なログは？",
    "c": [
      "REDOログ",
      "一時表",
      "ビュー",
      "シノニム"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題54：バックアップとリカバリの代表ツールは？",
    "c": [
      "SQL*Loader",
      "Data Pumpのみ",
      "AWR",
      "RMAN"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題55：表領域に含まれる物理ファイルは？",
    "c": [
      "監査ファイルだけ",
      "パラメータファイルだけ",
      "データファイル",
      "制御ファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題56：ユーザー権限を付与するSQLは？",
    "c": [
      "ALLOW",
      "GRANT",
      "REVOKE",
      "DENY"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題57：ユーザー権限を取り消すSQLは？",
    "c": [
      "REVOKE",
      "GRANT",
      "DROP",
      "FLASHBACK"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題58：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "リスナー",
      "表領域",
      "制御ファイル",
      "オプティマイザ"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題59：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "LGWR",
      "SMON",
      "リスナー",
      "DBWn"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題60：自動ワークロードリポジトリの略称は？",
    "c": [
      "ASHのみ",
      "AWR",
      "ADR",
      "ASM"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題61：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題62：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題63：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題64：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題65：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題66：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題67：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題68：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題69：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題70：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題71：データベースインスタンスを構成する代表要素は？",
    "c": [
      "ユーザーだけ",
      "SQL文だけ",
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題72：Oracleの主要なメモリ領域は？",
    "c": [
      "REDO",
      "SGA",
      "DDL",
      "DML"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題73：障害復旧に重要なログは？",
    "c": [
      "REDOログ",
      "一時表",
      "ビュー",
      "シノニム"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題74：バックアップとリカバリの代表ツールは？",
    "c": [
      "SQL*Loader",
      "Data Pumpのみ",
      "AWR",
      "RMAN"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題75：表領域に含まれる物理ファイルは？",
    "c": [
      "監査ファイルだけ",
      "パラメータファイルだけ",
      "データファイル",
      "制御ファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題76：ユーザー権限を付与するSQLは？",
    "c": [
      "ALLOW",
      "GRANT",
      "REVOKE",
      "DENY"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題77：ユーザー権限を取り消すSQLは？",
    "c": [
      "REVOKE",
      "GRANT",
      "DROP",
      "FLASHBACK"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題78：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "リスナー",
      "表領域",
      "制御ファイル",
      "オプティマイザ"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題79：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "LGWR",
      "SMON",
      "リスナー",
      "DBWn"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題80：自動ワークロードリポジトリの略称は？",
    "c": [
      "ASHのみ",
      "AWR",
      "ADR",
      "ASM"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題81：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題82：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題83：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題84：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題85：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題86：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題87：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題88：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題89：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題90：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題91：データベースインスタンスを構成する代表要素は？",
    "c": [
      "ユーザーだけ",
      "SQL文だけ",
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題92：Oracleの主要なメモリ領域は？",
    "c": [
      "REDO",
      "SGA",
      "DDL",
      "DML"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題93：障害復旧に重要なログは？",
    "c": [
      "REDOログ",
      "一時表",
      "ビュー",
      "シノニム"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題94：バックアップとリカバリの代表ツールは？",
    "c": [
      "SQL*Loader",
      "Data Pumpのみ",
      "AWR",
      "RMAN"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題95：表領域に含まれる物理ファイルは？",
    "c": [
      "監査ファイルだけ",
      "パラメータファイルだけ",
      "データファイル",
      "制御ファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題96：ユーザー権限を付与するSQLは？",
    "c": [
      "ALLOW",
      "GRANT",
      "REVOKE",
      "DENY"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題97：ユーザー権限を取り消すSQLは？",
    "c": [
      "REVOKE",
      "GRANT",
      "DROP",
      "FLASHBACK"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題98：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "リスナー",
      "表領域",
      "制御ファイル",
      "オプティマイザ"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題99：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "LGWR",
      "SMON",
      "リスナー",
      "DBWn"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題100：自動ワークロードリポジトリの略称は？",
    "c": [
      "ASHのみ",
      "AWR",
      "ADR",
      "ASM"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題101：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題102：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題103：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題104：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題105：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題106：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題107：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題108：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題109：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題110：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題111：データベースインスタンスを構成する代表要素は？",
    "c": [
      "ユーザーだけ",
      "SQL文だけ",
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題112：Oracleの主要なメモリ領域は？",
    "c": [
      "REDO",
      "SGA",
      "DDL",
      "DML"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題113：障害復旧に重要なログは？",
    "c": [
      "REDOログ",
      "一時表",
      "ビュー",
      "シノニム"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題114：バックアップとリカバリの代表ツールは？",
    "c": [
      "SQL*Loader",
      "Data Pumpのみ",
      "AWR",
      "RMAN"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題115：表領域に含まれる物理ファイルは？",
    "c": [
      "監査ファイルだけ",
      "パラメータファイルだけ",
      "データファイル",
      "制御ファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題116：ユーザー権限を付与するSQLは？",
    "c": [
      "ALLOW",
      "GRANT",
      "REVOKE",
      "DENY"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題117：ユーザー権限を取り消すSQLは？",
    "c": [
      "REVOKE",
      "GRANT",
      "DROP",
      "FLASHBACK"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題118：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "リスナー",
      "表領域",
      "制御ファイル",
      "オプティマイザ"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題119：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "LGWR",
      "SMON",
      "リスナー",
      "DBWn"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題120：自動ワークロードリポジトリの略称は？",
    "c": [
      "ASHのみ",
      "AWR",
      "ADR",
      "ASM"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題121：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題122：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題123：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題124：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題125：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題126：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題127：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題128：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題129：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題130：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題131：データベースインスタンスを構成する代表要素は？",
    "c": [
      "ユーザーだけ",
      "SQL文だけ",
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題132：Oracleの主要なメモリ領域は？",
    "c": [
      "REDO",
      "SGA",
      "DDL",
      "DML"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題133：障害復旧に重要なログは？",
    "c": [
      "REDOログ",
      "一時表",
      "ビュー",
      "シノニム"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題134：バックアップとリカバリの代表ツールは？",
    "c": [
      "SQL*Loader",
      "Data Pumpのみ",
      "AWR",
      "RMAN"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題135：表領域に含まれる物理ファイルは？",
    "c": [
      "監査ファイルだけ",
      "パラメータファイルだけ",
      "データファイル",
      "制御ファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題136：ユーザー権限を付与するSQLは？",
    "c": [
      "ALLOW",
      "GRANT",
      "REVOKE",
      "DENY"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題137：ユーザー権限を取り消すSQLは？",
    "c": [
      "REVOKE",
      "GRANT",
      "DROP",
      "FLASHBACK"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題138：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "リスナー",
      "表領域",
      "制御ファイル",
      "オプティマイザ"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題139：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "LGWR",
      "SMON",
      "リスナー",
      "DBWn"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題140：自動ワークロードリポジトリの略称は？",
    "c": [
      "ASHのみ",
      "AWR",
      "ADR",
      "ASM"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  },
  {
    "q": "Oracle Master Silver 練習問題141：データベースインスタンスを構成する代表要素は？",
    "c": [
      "メモリ構造とバックグラウンドプロセス",
      "表領域だけ",
      "ユーザーだけ",
      "SQL文だけ"
    ],
    "a": "メモリ構造とバックグラウンドプロセス",
    "e": "インスタンスはSGA/PGAやプロセスで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題142：Oracleの主要なメモリ領域は？",
    "c": [
      "DDL",
      "DML",
      "REDO",
      "SGA"
    ],
    "a": "SGA",
    "e": "SGAは共有メモリ領域です。"
  },
  {
    "q": "Oracle Master Silver 練習問題143：障害復旧に重要なログは？",
    "c": [
      "ビュー",
      "シノニム",
      "REDOログ",
      "一時表"
    ],
    "a": "REDOログ",
    "e": "REDOログはリカバリに使われます。"
  },
  {
    "q": "Oracle Master Silver 練習問題144：バックアップとリカバリの代表ツールは？",
    "c": [
      "AWR",
      "RMAN",
      "SQL*Loader",
      "Data Pumpのみ"
    ],
    "a": "RMAN",
    "e": "RMANはバックアップ/リカバリに使います。"
  },
  {
    "q": "Oracle Master Silver 練習問題145：表領域に含まれる物理ファイルは？",
    "c": [
      "データファイル",
      "制御ファイルだけ",
      "監査ファイルだけ",
      "パラメータファイルだけ"
    ],
    "a": "データファイル",
    "e": "表領域はデータファイルで構成されます。"
  },
  {
    "q": "Oracle Master Silver 練習問題146：ユーザー権限を付与するSQLは？",
    "c": [
      "REVOKE",
      "DENY",
      "ALLOW",
      "GRANT"
    ],
    "a": "GRANT",
    "e": "GRANTで権限を付与します。"
  },
  {
    "q": "Oracle Master Silver 練習問題147：ユーザー権限を取り消すSQLは？",
    "c": [
      "DROP",
      "FLASHBACK",
      "REVOKE",
      "GRANT"
    ],
    "a": "REVOKE",
    "e": "REVOKEで権限を取り消します。"
  },
  {
    "q": "Oracle Master Silver 練習問題148：統計情報を利用して実行計画を選ぶ仕組みは？",
    "c": [
      "制御ファイル",
      "オプティマイザ",
      "リスナー",
      "表領域"
    ],
    "a": "オプティマイザ",
    "e": "オプティマイザは実行計画を選択します。"
  },
  {
    "q": "Oracle Master Silver 練習問題149：データベース接続要求を受け付けるプロセスは？",
    "c": [
      "リスナー",
      "DBWn",
      "LGWR",
      "SMON"
    ],
    "a": "リスナー",
    "e": "リスナーはクライアント接続を受け付けます。"
  },
  {
    "q": "Oracle Master Silver 練習問題150：自動ワークロードリポジトリの略称は？",
    "c": [
      "ADR",
      "ASM",
      "ASHのみ",
      "AWR"
    ],
    "a": "AWR",
    "e": "AWRは性能分析に使う情報を蓄積します。"
  }
];
