# UNSON OS Create LP

LP自動生成システム - unson-os-market-researchの市場調査結果からランディングページを自動生成

## 概要

このプロジェクトは、`unson-os-market-research`プロジェクトで生成された市場調査データを活用して、ターゲットペルソナに最適化されたランディングページを自動生成します。

## 主な機能

### 入力データソース
- **ペルソナ分析**: `persona_profiles.md`, `persona_insights.json`
- **課題分析**: `issue_analysis.md`
- **ソリューション**: `solution_ideas.md`
- **競合分析**: `competitive_analysis.md`
- **ポジショニング**: `final_positioning.md`
- **メッセージング**: LP用メッセージング戦略

### 出力成果物
- ペルソナ別最適化LP（教育者向け、フリーランス向け、企業向け）
- レスポンシブHTMLページ
- SEO最適化メタタグ
- コンバージョン最適化CTA配置

## プロジェクト構造

```
unson-os-create-lp/
├── README.md
├── .gitignore
├── package.json
├── src/
│   ├── templates/          # LPテンプレート
│   ├── generators/         # LP生成エンジン
│   ├── parsers/           # market-researchデータパーサー
│   └── utils/             # ユーティリティ
├── output/                # 生成されたLP
│   ├── education/         # 教育者向けLP
│   ├── freelancer/        # フリーランス向けLP
│   └── enterprise/        # 企業向けLP
└── config/                # 設定ファイル
```

## 使用技術

- **フレームワーク**: (TBD - React/Next.js/Astroなど)
- **スタイリング**: (TBD - Tailwind CSS/styled-componentsなど)
- **ビルドツール**: (TBD)
- **テンプレートエンジン**: (TBD)

## セットアップ

```bash
# リポジトリのクローン
git clone https://github.com/Unson-LLC/unson-os-create-lp.git
cd unson-os-create-lp

# 依存関係のインストール
npm install

# market-researchデータへのパス設定
# config/paths.json に unson-os-market-research のパスを設定

# LP生成実行
npm run generate
```

## データ連携

### market-researchプロジェクトとの連携

```javascript
// market-researchの実行結果を読み込み
const executionPath = '../unson-os-market-research/pb000_deliverables/executions/exec_20250925_mcp_auto_complete/';

// ペルソナデータの取得
const personas = parsePersonaData(executionPath + 'persona_profiles.md');

// メッセージング戦略の取得
const messaging = parseMessaging(executionPath + 'final_positioning.md');

// LP生成
generateLP(personas, messaging);
```

## LP生成プロセス

1. **データ読み込み**: market-research実行結果からデータ抽出
2. **ペルソナ選択**: 教育者/フリーランス/企業から選択
3. **コンテンツ生成**: ペルソナ別メッセージング適用
4. **テンプレート適用**: HTMLテンプレートにデータ注入
5. **最適化**: SEO/コンバージョン最適化処理
6. **出力**: 完成したLPファイルを生成

## LP構成要素

### セクション構成
- **Hero**: メインコピー + サブコピー + CTA
- **Benefits**: 主要ベネフィット（4-5項目）
- **How it Works**: 使い方の説明（3ステップ）
- **Social Proof**: 実績・評価・レビュー
- **Pricing**: 価格プラン（ペルソナ別）
- **FAQ**: よくある質問
- **Final CTA**: 最終アクションボタン

### ペルソナ別カスタマイズ例

#### 教育者向け
- **ヘッドライン**: "Your Students Deserve Better Than Setup Struggles"
- **ベネフィット**: 5秒学習開始、60%セットアップ時間削減、85%完了率向上
- **CTA**: "Start Teaching Today - Free Trial"

#### フリーランス向け
- **ヘッドライン**: "Turn Environment Time Into Revenue Time"
- **ベネフィット**: 月15時間削減、請求可能時間増加、クライアント評価向上
- **CTA**: "Calculate Your Time Savings"

#### 企業向け
- **ヘッドライン**: "Your Team's Complexity Deserves Simplicity"
- **ベネフィット**: チーム生産性20%向上、環境問題78%削減、新メンバー即戦力化
- **CTA**: "Schedule Enterprise Demo"

## 開発ロードマップ

- [ ] プロジェクト構造セットアップ
- [ ] market-researchデータパーサー実装
- [ ] LPテンプレート設計
- [ ] ペルソナ別コンテンツ生成ロジック
- [ ] HTML/CSS生成エンジン
- [ ] SEO最適化機能
- [ ] レスポンシブデザイン対応
- [ ] A/Bテスト対応機能
- [ ] アナリティクス統合

## ライセンス

Private - Unson LLC

## 関連プロジェクト

- [unson-os-market-research](https://github.com/Unson-LLC/unson-os-market-research) - 市場調査データソース
- [unson-os-create-movie](https://github.com/Unson-LLC/unson-os-create-movie) - 動画自動生成システム
