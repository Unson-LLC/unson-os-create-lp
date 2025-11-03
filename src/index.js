#!/usr/bin/env node

/**
 * UNSON OS Create LP - メインエントリーポイント
 *
 * unson-os-market-researchの市場調査結果から
 * ペルソナ別最適化LPを自動生成
 */

const fs = require('fs');
const path = require('path');

// 設定ファイル読み込み
const config = require('../config/paths.json');

// コマンドライン引数処理
const command = process.argv[2] || 'help';

function showHelp() {
  console.log(`
UNSON OS Create LP - LP自動生成システム

使用方法:
  npm run dev        開発モード起動
  npm run generate   LP生成実行
  npm run build      本番ビルド
  npm run preview    生成されたLPのプレビュー

コマンド:
  generate [persona]  指定されたペルソナ向けLPを生成
                     persona: education, freelancer, enterprise, all (デフォルト)

  preview [persona]   生成されたLPをブラウザでプレビュー

  validate           market-researchデータの検証

  help               このヘルプを表示

例:
  node src/index.js generate education
  node src/index.js generate all
  node src/index.js validate
  `);
}

function validateMarketResearchData() {
  console.log('📊 Market Research データ検証中...\n');

  const executionPath = path.join(
    __dirname,
    '..',
    config.marketResearch.basePath,
    config.marketResearch.defaultExecution
  );

  console.log(`実行パス: ${executionPath}\n`);

  let allValid = true;

  Object.entries(config.marketResearch.files).forEach(([key, filename]) => {
    const filePath = path.join(executionPath, filename);
    const exists = fs.existsSync(filePath);

    console.log(`${exists ? '✅' : '❌'} ${key}: ${filename}`);

    if (!exists) {
      allValid = false;
    }
  });

  console.log(allValid ? '\n✅ すべてのファイルが存在します' : '\n❌ 一部のファイルが見つかりません');

  return allValid;
}

function generateLP(persona = 'all') {
  console.log(`🚀 LP生成を開始します: ${persona}\n`);

  // データ検証
  if (!validateMarketResearchData()) {
    console.error('\n❌ データ検証に失敗しました。処理を中断します。');
    process.exit(1);
  }

  console.log('\n🔧 LP生成機能は実装中です...');
  console.log('次のステップ:');
  console.log('  1. src/parsers/ にデータパーサーを実装');
  console.log('  2. src/templates/ にLPテンプレートを作成');
  console.log('  3. src/generators/ に生成ロジックを実装');
}

// コマンド実行
switch (command) {
  case 'generate':
    const persona = process.argv[3] || 'all';
    generateLP(persona);
    break;

  case 'validate':
    validateMarketResearchData();
    break;

  case 'preview':
    console.log('🔧 プレビュー機能は実装中です...');
    break;

  case 'help':
  default:
    showHelp();
    break;
}
