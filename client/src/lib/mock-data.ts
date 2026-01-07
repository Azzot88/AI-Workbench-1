export type Model = {
  id: string;
  name: string;
  type: "image" | "video";
  provider: "replicate" | "openai" | "native";
  cost: number;
  description: string;
  inputs?: any;
};

export const MODELS: Model[] = [
  {
    id: "stability-ai/sdxl",
    name: "SDXL 1.0",
    type: "image",
    provider: "replicate",
    cost: 10,
    description: "High-quality text-to-image generation with balanced composition.",
    inputs: { aspect_ratio: true }
  },
  {
    id: "midjourney-v6",
    name: "Flux Pro",
    type: "image",
    provider: "replicate",
    cost: 25,
    description: "State-of-the-art photorealism and prompt adherence.",
    inputs: { aspect_ratio: true }
  },
  {
    id: "openai/dall-e-3",
    name: "DALL-E 3",
    type: "image",
    provider: "openai",
    cost: 40,
    description: "Exceptional creativity and complex prompt understanding.",
    inputs: { aspect_ratio: true }
  },
  {
    id: "stability-ai/stable-video-diffusion",
    name: "Stable Video",
    type: "video",
    provider: "replicate",
    cost: 100,
    description: "Generate 4s videos from text or image prompts.",
    inputs: { motion_bucket_id: true }
  },
  {
    id: "runway/gen-2",
    name: "Runway Gen-2",
    type: "video",
    provider: "replicate",
    cost: 150,
    description: "Cinematic video generation with high temporal consistency.",
    inputs: { motion_bucket_id: true }
  }
];

export type Job = {
  id: string;
  modelId: string;
  prompt: string;
  status: "queued" | "running" | "succeeded" | "failed";
  resultUrl?: string;
  type: "image" | "video";
  timestamp: number;
  cost: number;
};

export const MOCK_JOBS: Job[] = [
  {
    id: "job-123",
    modelId: "stability-ai/sdxl",
    prompt: "Cyberpunk city with neon lights and rain, cinematic lighting, 8k",
    status: "succeeded",
    resultUrl: "https://images.unsplash.com/photo-1605218457332-dd9c39726068?q=80&w=2940&auto=format&fit=crop",
    type: "image",
    timestamp: Date.now() - 1000 * 60 * 5,
    cost: 10
  },
  {
    id: "job-124",
    modelId: "stability-ai/stable-video-diffusion",
    prompt: "A drone shot of a futuristic forest",
    status: "succeeded",
    resultUrl: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-digital-circuit-board-loop-27953-large.mp4",
    type: "video",
    timestamp: Date.now() - 1000 * 60 * 30,
    cost: 100
  },
  {
    id: "job-125",
    modelId: "midjourney-v6",
    prompt: "Abstract geometric shapes floating in a white void, minimal",
    status: "running",
    type: "image",
    timestamp: Date.now(),
    cost: 25
  }
];
