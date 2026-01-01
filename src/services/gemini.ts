import { GoogleGenerativeAI } from "@google/generative-ai";


const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

// デバッグ用
console.log("Debug - Env Value:", API_KEY);

// 1. 初期化
const genAI = new GoogleGenerativeAI(API_KEY);

// 2. モデルの取得
const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash", // preview版より安定しているこちらを推奨
});

export const getKPopTermExplanation = async (term: string) => {
  const prompt = `あなたはK-POPの専門家です。ボイプラ2（ボーイズプラネット2）の初心者に向けたファンサイトのために、以下の用語をわかりやすく解説してください。
    
    用語: ${term}
    
    条件:
    1. 初心者でも理解できる平易な日本語。
    2. ボイプラ2の文脈を含めること。
    3. 150文字以内でまとめること。`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

export const chatWithAssistant = async (message: string) => {
  // システム指示を含めて送る
  const chat = model.startChat({
    history: [],
    generationConfig: {
      maxOutputTokens: 500,
    },
  });

  const systemPrompt = "あなたは『BOYS2PLANET』の熱狂的なファンであり、初心者をサポートするナビゲーターです。練習生のデータやオーディションの仕組みに詳しく、親しみやすい丁寧な言葉遣いで答えてください。紫を基調としたサイトのデザインに合わせて、少しミステリアスでクールな雰囲気も持たせてください。\n\nユーザーの質問: " + message;

  const result = await model.generateContent(systemPrompt);
  const response = await result.response;
  return response.text();
};