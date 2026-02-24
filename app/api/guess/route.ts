import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json();

    if (!image) {
      return NextResponse.json({ error: '缺少图像数据' }, { status: 400 });
    }

    const apiKey = process.env.DASHSCOPE_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API密钥未配置' }, { status: 500 });
    }

    // 调用阿里云百炼平台QVQ-72B-Preview模型
    const response = await fetch('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'qvq-72b-preview',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: image
                }
              },
              {
                type: 'text',
                text: '请仔细观察这幅画，猜测画的是什么。直接给出你的答案，用简短的词语或短语回答，不要解释过程。'
              }
            ]
          }
        ],
        max_tokens: 100,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API调用失败:', errorText);
      return NextResponse.json({
        error: `API调用失败: ${response.status}`,
        details: errorText
      }, { status: response.status });
    }

    const data = await response.json();
    const guess = data.choices?.[0]?.message?.content || '无法识别';

    return NextResponse.json({ guess });
  } catch (error) {
    console.error('处理请求时出错:', error);
    return NextResponse.json({
      error: '服务器错误',
      details: error instanceof Error ? error.message : '未知错误'
    }, { status: 500 });
  }
}
