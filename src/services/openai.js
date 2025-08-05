import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const analyzeUserIntent = async (userProfile) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an AI that analyzes Farcaster user profiles to determine intent and interests for targeted content promotion. Return a JSON object with interests array and engagement_likelihood score."
        },
        {
          role: "user",
          content: `Analyze this Farcaster user profile and determine their interests and likelihood to engage with promoted content: ${JSON.stringify(userProfile)}`
        }
      ],
      max_tokens: 500
    });

    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error('Error analyzing user intent:', error);
    return {
      interests: ['general'],
      engagement_likelihood: 0.5
    };
  }
};

export const generatePromotionStrategy = async (content, targetAudience) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an AI that creates targeted promotion strategies for Farcaster content. Provide specific recommendations for reaching the target audience."
        },
        {
          role: "user",
          content: `Create a promotion strategy for this content: "${content}" targeting: "${targetAudience}"`
        }
      ],
      max_tokens: 300
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating promotion strategy:', error);
    return "Generic promotion strategy: Share content at peak engagement times and use relevant hashtags.";
  }
};