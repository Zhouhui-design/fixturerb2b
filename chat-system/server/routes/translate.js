/**
 * 翻译API路由
 * 包括：音频转文字、音频翻译、文字翻译
 */
const express = require('express');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const router = express.Router();

/**
 * 音频转文字并翻译 API
 * POST /api/translate/audio-to-text
 * 
 * 请求参数:
 * {
 *   audioUrl: "音频文件URL",
 *   targetLang: "source" | "my"  // source=只转文字, my=转文字+翻译
 * }
 * 
 * 响应:
 * {
 *   success: true,
 *   text: "识别的原文",
 *   translatedText: "翻译后的文字" (仅当targetLang=my时)
 * }
 */
router.post('/audio-to-text', async (req, res) => {
    try {
        const { audioUrl, targetLang } = req.body;
        
        if (!audioUrl) {
            return res.status(400).json({
                success: false,
                error: '缺少音频URL'
            });
        }

        console.log(`[Translate API] Processing audio: ${audioUrl}, targetLang: ${targetLang}`);

        // 1. 下载音频文件
        let audioBuffer;
        try {
            const response = await axios.get(audioUrl, {
                responseType: 'arraybuffer',
                timeout: 30000
            });
            audioBuffer = Buffer.from(response.data);
            console.log(`[Translate API] Audio downloaded: ${audioBuffer.length} bytes`);
        } catch (err) {
            console.error('[Translate API] Failed to download audio:', err);
            return res.status(400).json({
                success: false,
                error: '无法下载音频文件，请检查URL是否正确'
            });
        }

        // 2. 调用阿里云 ASR 进行语音识别
        const asrResult = await transcribeAudio(audioBuffer);
        
        if (!asrResult.success) {
            return res.status(500).json({
                success: false,
                error: asrResult.error || '语音识别失败'
            });
        }

        const originalText = asrResult.text;
        console.log(`[Translate API] ASR result: ${originalText.substring(0, 100)}...`);

        // 3. 根据targetLang决定返回内容
        if (targetLang === 'source') {
            // 只返回识别的文字
            return res.json({
                success: true,
                text: originalText
            });
        } else if (targetLang === 'my') {
            // 识别 + 翻译
            try {
                const translatedText = await translateText(originalText, 'auto', 'zh');
                return res.json({
                    success: true,
                    text: originalText,
                    translatedText: translatedText
                });
            } catch (err) {
                console.error('[Translate API] Translation failed:', err);
                // 翻译失败但识别成功，仍然返回原文
                return res.json({
                    success: true,
                    text: originalText,
                    translatedText: originalText,
                    warning: '翻译失败，显示原文'
                });
            }
        } else {
            return res.status(400).json({
                success: false,
                error: '无效的targetLang参数'
            });
        }

    } catch (error) {
        console.error('[Translate API] Error:', error);
        res.status(500).json({
            success: false,
            error: error.message || '服务器内部错误'
        });
    }
});

/**
 * 调用阿里云 ASR 进行语音识别
 */
async function transcribeAudio(audioBuffer) {
    try {
        const appKey = process.env.ALIYUN_ASR_APPKEY;
        const accessKeyId = process.env.ALIYUN_ACCESS_KEY_ID;
        const accessKeySecret = process.env.ALIYUN_ACCESS_KEY_SECRET;
        
        if (!appKey || !accessKeyId || !accessKeySecret) {
            return {
                success: false,
                error: '阿里云语音服务未配置'
            };
        }

        // 第一步：获取 Token
        const tokenUrl = 'https://nls-meta.cn-shanghai.aliyuncs.com/';
        const timestamp = new Date().toISOString();
        const signatureNonce = Date.now().toString();
        
        const stringToSign = `POST&%2F&${encodeURIComponent(
            `AccessKeyId=${accessKeyId}&Action=CreateToken&Format=JSON&RegionId=cn-shanghai&SignatureMethod=HMAC-SHA1&SignatureNonce=${signatureNonce}&SignatureVersion=1.0&Timestamp=${encodeURIComponent(timestamp)}&Version=2019-02-28`
        )}`;
        
        const signature = crypto
            .createHmac('sha1', accessKeySecret + '&')
            .update(stringToSign)
            .digest('base64');

        const tokenParams = new URLSearchParams({
            Action: 'CreateToken',
            Version: '2019-02-28',
            Format: 'JSON',
            RegionId: 'cn-shanghai',
            AccessKeyId: accessKeyId,
            SignatureMethod: 'HMAC-SHA1',
            Timestamp: timestamp,
            SignatureVersion: '1.0',
            SignatureNonce: signatureNonce,
            Signature: signature
        });

        const tokenResponse = await axios.post(`${tokenUrl}?${tokenParams.toString()}`);
        const tokenData = tokenResponse.data;
        
        if (!tokenData.Token || !tokenData.Token.Id) {
            throw new Error('获取 Token 失败');
        }

        const token = tokenData.Token.Id;
        console.log('[Translate API] Token obtained successfully');

        // 第二步：调用录音文件识别 API
        const audioBase64 = audioBuffer.toString('base64');
        const asrUrl = 'https://nls-gateway.cn-shanghai.aliyuncs.com/stream/v1/asr';
        
        const asrResponse = await axios.post(asrUrl, {
            appkey: appKey,
            format: 'wav',
            sample_rate: 16000,
            enable_words: false,
            audio: audioBase64
        }, {
            headers: {
                'Content-Type': 'application/json',
                'X-NLS-Token': token
            }
        });

        const result = asrResponse.data;

        if (result.status === 20000000 && result.result) {
            return {
                success: true,
                text: result.result,
                confidence: result.confidence || 1.0
            };
        } else {
            throw new Error(result.message || '识别失败');
        }

    } catch (error) {
        console.error('[Translate API] ASR error:', error);
        return {
            success: false,
            error: error.message || '语音识别失败'
        };
    }
}

/**
 * 调用翻译 API（使用 MyMemory 免费翻译）
 */
async function translateText(text, sourceLang, targetLang) {
    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang === 'auto' ? 'Autodetect' : sourceLang}|${targetLang}`;
        
        const response = await axios.get(url, {
            timeout: 10000
        });

        const data = response.data;
        
        if (data.responseStatus === 200) {
            return data.responseData.translatedText;
        } else {
            throw new Error('翻译API返回错误');
        }
    } catch (error) {
        console.error('[Translate API] Translation error:', error);
        throw error;
    }
}

/**
 * 文字翻译 API
 * POST /api/translate/text
 * 
 * 请求参数:
 * {
 *   text: "要翻译的文字",
 *   sourceLang: "源语言（auto=自动检测）",
 *   targetLang: "目标语言"
 * }
 */
router.post('/text', async (req, res) => {
    try {
        const { text, sourceLang = 'auto', targetLang = 'en' } = req.body;
        
        if (!text) {
            return res.status(400).json({
                success: false,
                error: '缺少要翻译的文字'
            });
        }

        console.log(`[Translate API] Translating text: ${text.substring(0, 50)}..., ${sourceLang} -> ${targetLang}`);

        const translatedText = await translateText(text, sourceLang, targetLang);
        
        res.json({
            success: true,
            text: text,
            translatedText: translatedText,
            sourceLang: sourceLang,
            targetLang: targetLang
        });

    } catch (error) {
        console.error('[Translate API] Text translation error:', error);
        res.status(500).json({
            success: false,
            error: error.message || '翻译失败'
        });
    }
});

module.exports = router;
