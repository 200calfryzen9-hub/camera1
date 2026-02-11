import { GoogleGenAI, Type } from "@google/genai";
import { ScannedData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractCattleDataFromImage = async (base64Image: string): Promise<ScannedData> => {
  // Remove data URL prefix if present
  const base64Data = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Data,
          },
        },
        {
          text: `
            この画像は牛の血統書、登録証明書、または耳標に関連する書類です。
            書式は様々ですが、以下の主要な項目を探し出して抽出してください。
            
            指示:
            1. 書類全体のレイアウトを解析し、項目名と値の対応関係を推測してください。
            2. 手書き文字や、不鮮明な文字が含まれる可能性があります。文脈から推測してください。
            3. 日付は様々な元号(平成、令和など)で記載されている可能性がありますが、YYYY-MM-DD形式に変換してください。
            4. 主要な項目以外に、重要と思われる情報（農場名、特徴など）があれば "notes" にまとめてください。
            
            抽出項目:
            - 登録番号/個体識別番号 (registrationNumber): 10桁の数字が一般的。書類の右上や中央に大きく書かれていることが多い。
            - 名号 (name): 牛の名前（漢字、カタカナ、ひらがな）。
            - 生年月日 (birthDate): YYYY-MM-DD。
            - 性別 (gender): 雄、雌、去勢。
            - 品種 (breed): 黒毛和種、褐毛和種など。
            - 父 (father): 父牛の名前。
            - 母 (mother): 母牛の名前。
            - 母の父 (maternalGrandfather): 母牛の父の名前。
          `
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          registrationNumber: { type: Type.STRING, description: "The unique ID or registration number of the cattle." },
          name: { type: Type.STRING, description: "Name of the cattle." },
          birthDate: { type: Type.STRING, description: "Birth date in YYYY-MM-DD format." },
          gender: { type: Type.STRING, description: "Gender of the cattle." },
          breed: { type: Type.STRING, description: "Breed of the cattle." },
          father: { type: Type.STRING, description: "Name of the father." },
          mother: { type: Type.STRING, description: "Name of the mother." },
          maternalGrandfather: { type: Type.STRING, description: "Name of the mother's father." },
          notes: { type: Type.STRING, description: "Any other relevant info extracted from the document." }
        },
        required: ["name", "registrationNumber"],
      },
      systemInstruction: "You are an expert in Japanese cattle breeding documents (Wagyu registry). You are robust to varying layouts and formats.",
    },
  });

  const jsonStr = response.text || "{}";
  try {
    const data = JSON.parse(jsonStr) as ScannedData;
    return data;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("情報の抽出に失敗しました。もう一度試してください。");
  }
};
