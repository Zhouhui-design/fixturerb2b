#!/usr/bin/env node

/**
 * 图片WebP批量转换脚本
 * 将public/images目录下的所有JPG/PNG图片转换为WebP格式
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// 配置
const INPUT_DIR = path.join(__dirname, '../public/images');
const OUTPUT_DIR = path.join(__dirname, '../public/images-webp');
const QUALITY = 80; // WebP质量 (0-100)

// 确保输出目录存在
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// 支持的输入格式
const SUPPORTED_FORMATS = ['.jpg', '.jpeg', '.png'];

/**
 * 转换单个图片为WebP
 */
async function convertToWebP(inputPath, outputPath) {
  try {
    const stats = await sharp(inputPath)
      .webp({ 
        quality: QUALITY,
        effort: 6 // 压缩努力程度 (0-6)，越高压缩率越好但速度越慢
      })
      .toFile(outputPath);

    const originalSize = fs.statSync(inputPath).size;
    const compressedSize = stats.size;
    const savings = ((originalSize - compressedSize) / originalSize * 100).toFixed(2);

    console.log(`✅ ${path.basename(inputPath)} → ${path.basename(outputPath)}`);
    console.log(`   原始大小: ${(originalSize / 1024).toFixed(2)} KB`);
    console.log(`   WebP大小: ${(compressedSize / 1024).toFixed(2)} KB`);
    console.log(`   节省空间: ${savings}%`);
    console.log('');

    return { success: true, savings: parseFloat(savings) };
  } catch (error) {
    console.error(`❌ 转换失败: ${path.basename(inputPath)}`);
    console.error(`   错误: ${error.message}`);
    console.log('');
    return { success: false, error: error.message };
  }
}

/**
 * 主函数 - 批量转换
 */
async function main() {
  console.log('🚀 开始批量转换图片为WebP格式...\n');
  console.log(`输入目录: ${INPUT_DIR}`);
  console.log(`输出目录: ${OUTPUT_DIR}`);
  console.log(`WebP质量: ${QUALITY}\n`);
  console.log('─'.repeat(60));
  console.log('');

  // 读取输入目录
  const files = fs.readdirSync(INPUT_DIR);
  const imageFiles = files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return SUPPORTED_FORMATS.includes(ext);
  });

  if (imageFiles.length === 0) {
    console.log('⚠️  未找到需要转换的图片文件');
    return;
  }

  console.log(`找到 ${imageFiles.length} 个图片文件\n`);

  // 统计信息
  let successCount = 0;
  let failCount = 0;
  let totalSavings = 0;

  // 逐个转换
  for (const file of imageFiles) {
    const inputPath = path.join(INPUT_DIR, file);
    const outputFileName = file.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    const outputPath = path.join(OUTPUT_DIR, outputFileName);

    const result = await convertToWebP(inputPath, outputPath);

    if (result.success) {
      successCount++;
      totalSavings += result.savings;
    } else {
      failCount++;
    }
  }

  // 输出总结
  console.log('─'.repeat(60));
  console.log('');
  console.log('📊 转换完成总结:');
  console.log(`   ✅ 成功: ${successCount} 个`);
  console.log(`   ❌ 失败: ${failCount} 个`);
  console.log(`   📈 平均节省空间: ${(totalSavings / successCount).toFixed(2)}%`);
  console.log('');

  // 计算总节省空间
  const originalTotalSize = imageFiles.reduce((sum, file) => {
    return sum + fs.statSync(path.join(INPUT_DIR, file)).size;
  }, 0);

  const webpTotalSize = fs.readdirSync(OUTPUT_DIR)
    .filter(f => f.endsWith('.webp'))
    .reduce((sum, file) => {
      return sum + fs.statSync(path.join(OUTPUT_DIR, file)).size;
    }, 0);

  const totalSavingsPercent = ((originalTotalSize - webpTotalSize) / originalTotalSize * 100).toFixed(2);

  console.log('💾 空间节省统计:');
  console.log(`   原始总大小: ${(originalTotalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   WebP总大小: ${(webpTotalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   总共节省: ${totalSavingsPercent}% (${((originalTotalSize - webpTotalSize) / 1024 / 1024).toFixed(2)} MB)`);
  console.log('');
  console.log('✨ 所有图片已保存到 images-webp 目录');
  console.log('');
}

// 运行
main().catch(error => {
  console.error('❌ 脚本执行失败:', error);
  process.exit(1);
});
