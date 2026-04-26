import express from 'express'
import Anthropic from '@anthropic-ai/sdk'
import OpenAI, { toFile } from 'openai'
import { GoogleGenAI } from '@google/genai'
import { config } from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

config()

const __dir = dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(express.json({ limit: '25mb' }))
app.use(express.static(join(__dir, 'public')))

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
const googleAI = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY })

const CATEGORIES = [
  // Creative
  { id: 'portrait',      label: 'Photorealistic Portrait',     icon: '👤' },
  { id: 'landscape',     label: 'Epic Landscape',               icon: '🏔️' },
  { id: 'abstract',      label: 'Abstract Art',                 icon: '🎨' },
  { id: 'wildlife',      label: 'Wildlife Photography',         icon: '🦁' },
  { id: 'fantasy',       label: 'Fantasy World',                icon: '🐉' },
  { id: 'cyberpunk',     label: 'Cyberpunk City',               icon: '⚡' },
  // Business
  { id: 'product_shot',  label: 'E-Commerce Product Shot',      icon: '📦' },
  { id: 'packaging',     label: 'Product Packaging Design',     icon: '🎁' },
  { id: 'furniture',     label: 'Furniture & Interior Design',  icon: '🛋️' },
  { id: 'real_estate',   label: 'Real Estate Visualization',    icon: '🏠' },
  { id: 'fashion',       label: 'Fashion & Apparel',            icon: '👗' },
  { id: 'ui_mockup',     label: 'UI / App Mockup',              icon: '📱' },
  { id: 'infographic',   label: 'Business Infographic',         icon: '📊' },
  { id: 'ad_banner',     label: 'Marketing Ad Banner',          icon: '📣' },
  { id: 'diagram',       label: 'Technical Diagram',            icon: '🗂️' },
  { id: 'food_product',  label: 'Food & Beverage Product',      icon: '🥤' },
]

async function generatePrompts() {
  const cats = CATEGORIES.map(c => `- ${c.id}: ${c.label}`).join('\n')
  const msg = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4000,
    system: 'You are a professional AI image prompt engineer who crafts detailed, evocative prompts that push generative models to their limits.',
    messages: [{ role: 'user', content: `Generate one highly detailed image generation prompt per category.

Categories:
${cats}

Requirements:
- 25-50 words, richly descriptive with lighting, mood, style, composition
- For business categories (product shots, mockups, packaging, diagrams, etc.) make prompts that look like real commercial assets — studio lighting, clean backgrounds, professional finish
- No text/words in images, no celebrities or copyrighted characters
- Make prompts challenging enough to reveal model differences

Return ONLY valid JSON (no markdown) with exactly these keys:
${JSON.stringify(Object.fromEntries(CATEGORIES.map(c => [c.id, '...'])), null, 2)}` }]
  })
  const t = msg.content[0].text.trim()
  return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1))
}

async function generateGoogleImage(prompt) {
  const res = await googleAI.models.generateContent({
    model: 'gemini-3.1-flash-image-preview',
    contents: prompt,
    config: {
      responseModalities: ['IMAGE'],
      imageConfig: { aspectRatio: '1:1', imageSize: '1K' },
    },
  })
  for (const part of res.candidates[0].content.parts) {
    if (part.thought) continue
    if (part.inlineData) {
      return { b64: part.inlineData.data, mime: part.inlineData.mimeType || 'image/png' }
    }
  }
  throw new Error('Nano Banana 2 returned no image')
}

async function generateOpenAIImage(prompt) {
  const res = await openai.images.generate({
    model: 'gpt-image-2',
    prompt,
    size: '1024x1024',
    n: 1,
  })
  const b64 = res.data[0].b64_json
  if (!b64) throw new Error('gpt-image-2 returned no image data')
  return { b64, mime: 'image/png' }
}

async function judgeImages(prompt, gB64, gMime, oB64) {
  const msg = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1200,
    system: 'You are an expert art critic and AI image evaluation specialist with deep knowledge of visual composition, photorealism, and artistic merit.',
    messages: [{
      role: 'user',
      content: [
        {
          type: 'text',
          text: `Evaluate these two AI-generated images for the prompt: "${prompt}"

Image A = Google Nano Banana 2 (gemini-3.1-flash-image-preview)
Image B = OpenAI ChatGPT Image 2 (gpt-image-2)

Score each 1-10 on: Prompt Adherence, Visual Quality, Aesthetics, Creativity.

Return ONLY valid JSON:
{
  "winner": "Google" or "OpenAI" or "Tie",
  "image_a_score": <1-10>,
  "image_b_score": <1-10>,
  "reasoning": "<2-3 sentences comparing key differences>",
  "scores": {
    "prompt_adherence": {"google": <1-10>, "openai": <1-10>},
    "visual_quality": {"google": <1-10>, "openai": <1-10>},
    "aesthetics": {"google": <1-10>, "openai": <1-10>},
    "creativity": {"google": <1-10>, "openai": <1-10>}
  }
}`
        },
        { type: 'image', source: { type: 'base64', media_type: gMime, data: gB64 } },
        { type: 'image', source: { type: 'base64', media_type: 'image/png', data: oB64 } },
      ]
    }]
  })
  const t = msg.content[0].text.trim()
  return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1))
}

const EDIT_TYPES = [
  { id: 'style',       label: 'Style Transfer',          icon: '🎨' },
  { id: 'background',  label: 'Background Swap',         icon: '🌅' },
  { id: 'weather',     label: 'Weather & Season',        icon: '🌨️' },
  { id: 'lighting',    label: 'Lighting & Time of Day',  icon: '🌙' },
  { id: 'object_add',  label: 'Add an Object',           icon: '✨' },
  { id: 'color_grade', label: 'Color Grade',             icon: '🎭' },
]

// In-memory edit session (local tool — single user)
let editSession = { b64: null, mime: null }

async function generateEditPrompts(b64, mime) {
  const typeList = EDIT_TYPES.map(e => `- ${e.id}: ${e.label}`).join('\n')
  const msg = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 2000,
    system: 'You are a professional AI image editing prompt engineer who crafts precise, testable editing instructions.',
    messages: [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: mime, data: b64 } },
        {
          type: 'text',
          text: `Analyze this image and generate one specific editing prompt for each type below. Each prompt must be tailored to THIS image's actual content.

Edit types:
${typeList}

Requirements:
- 15-30 words per prompt, specific to what's actually in the image
- No requests to add text or words to the output image
- Make prompts that clearly test each model's editing capability

Return ONLY valid JSON:
${JSON.stringify(Object.fromEntries(EDIT_TYPES.map(e => [e.id, '...'])), null, 2)}`
        }
      ]
    }]
  })
  const t = msg.content[0].text.trim()
  return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1))
}

async function generateGoogleEdit(sourceB64, sourceMime, editPrompt) {
  const res = await googleAI.models.generateContent({
    model: 'gemini-3.1-flash-image-preview',
    contents: [
      { text: editPrompt },
      { inlineData: { mimeType: sourceMime, data: sourceB64 } },
    ],
    config: {
      responseModalities: ['IMAGE'],
      imageConfig: { aspectRatio: '1:1', imageSize: '1K' },
    },
  })
  for (const part of res.candidates[0].content.parts) {
    if (part.thought) continue
    if (part.inlineData) {
      return { b64: part.inlineData.data, mime: part.inlineData.mimeType || 'image/png' }
    }
  }
  throw new Error('Nano Banana 2 returned no image for edit')
}

async function generateOpenAIEdit(sourceB64, editPrompt) {
  const buffer = Buffer.from(sourceB64, 'base64')
  const imageFile = await toFile(buffer, 'source.png', { type: 'image/png' })
  const res = await openai.images.edit({
    model: 'gpt-image-2',
    image: imageFile,
    prompt: editPrompt,
    n: 1,
  })
  const b64 = res.data[0].b64_json
  if (!b64) throw new Error('gpt-image-2 edit returned no image data')
  return { b64, mime: 'image/png' }
}

async function judgeEdit(editPrompt, srcB64, srcMime, googleB64, googleMime, openaiB64) {
  const msg = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1200,
    system: 'You are an expert AI image editing evaluator who judges how well models apply edit instructions while preserving original content.',
    messages: [{
      role: 'user',
      content: [
        {
          type: 'text',
          text: `Compare these image edits. Edit instruction: "${editPrompt}"

Image 1 = Original source image
Image 2 = Google Nano Banana 2 edit result
Image 3 = OpenAI ChatGPT Image 2 edit result

Score each edit (Images 2 & 3) on 4 criteria (1-10):
1. Edit Accuracy — Did it correctly apply the requested edit?
2. Subject Preservation — Was the original subject/content maintained?
3. Realism — Does the result look natural and coherent?
4. Quality — Overall technical image quality

Return ONLY valid JSON:
{
  "winner": "Google" or "OpenAI" or "Tie",
  "google_score": <1-10>,
  "openai_score": <1-10>,
  "reasoning": "<2-3 sentences comparing the key differences>",
  "scores": {
    "edit_accuracy":        {"google": <1-10>, "openai": <1-10>},
    "subject_preservation": {"google": <1-10>, "openai": <1-10>},
    "realism":              {"google": <1-10>, "openai": <1-10>},
    "quality":              {"google": <1-10>, "openai": <1-10>}
  }
}`
        },
        { type: 'image', source: { type: 'base64', media_type: srcMime,    data: srcB64    } },
        { type: 'image', source: { type: 'base64', media_type: googleMime,  data: googleB64 } },
        { type: 'image', source: { type: 'base64', media_type: 'image/png', data: openaiB64 } },
      ]
    }]
  })
  const t = msg.content[0].text.trim()
  return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1))
}

app.get('/api/categories', (_, res) => res.json(CATEGORIES))
app.get('/api/edit-types', (_, res) => res.json(EDIT_TYPES))

app.post('/api/set-edit-image', (req, res) => {
  const { b64, mime } = req.body
  if (!b64 || !mime) return res.status(400).json({ success: false, error: 'Missing b64 or mime' })
  editSession = { b64, mime }
  res.json({ success: true })
})

app.post('/api/generate-edit-prompts', async (_, res) => {
  if (!editSession.b64) return res.status(400).json({ success: false, error: 'No image uploaded' })
  try {
    res.json({ success: true, prompts: await generateEditPrompts(editSession.b64, editSession.mime) })
  } catch (e) {
    res.status(500).json({ success: false, error: e.message })
  }
})

app.get('/api/run-edit-stream', async (req, res) => {
  const prompts = JSON.parse(req.query.prompts || '{}')
  const limit = req.query.debug === '1' ? 1 : EDIT_TYPES.length
  if (!editSession.b64) { res.status(400).end(); return }

  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('X-Accel-Buffering', 'no')
  res.flushHeaders()

  const send = d => res.write(`data: ${JSON.stringify(d)}\n\n`)
  const scores = { Google: 0, OpenAI: 0, Tie: 0 }
  const { b64: srcB64, mime: srcMime } = editSession

  for (const et of EDIT_TYPES.slice(0, limit)) {
    const prompt = prompts[et.id] || ''
    send({ type: 'start', editType: et.id, prompt })
    try {
      send({ type: 'progress', editType: et.id, step: 'Nano Banana 2 editing…' })
      const { b64: gB64, mime: gMime } = await generateGoogleEdit(srcB64, srcMime, prompt)

      send({ type: 'progress', editType: et.id, step: 'ChatGPT Image 2 editing…' })
      const { b64: oB64 } = await generateOpenAIEdit(srcB64, prompt)

      send({ type: 'progress', editType: et.id, step: 'Claude is judging…' })
      const judgment = await judgeEdit(prompt, srcB64, srcMime, gB64, gMime, oB64)

      scores[judgment.winner || 'Tie']++
      send({
        type: 'result',
        editType: et.id,
        prompt,
        googleImage: `data:${gMime};base64,${gB64}`,
        openaiImage: `data:image/png;base64,${oB64}`,
        judgment,
        scores: { ...scores },
      })
    } catch (e) {
      send({ type: 'error', editType: et.id, error: e.message })
    }
    await new Promise(r => setTimeout(r, 1000))
  }

  send({ type: 'complete', finalScores: scores })
  res.end()
})

app.post('/api/generate-prompts', async (_, res) => {
  try {
    res.json({ success: true, prompts: await generatePrompts() })
  } catch (e) {
    res.status(500).json({ success: false, error: e.message })
  }
})

app.get('/api/run-battle-stream', async (req, res) => {
  const prompts = JSON.parse(req.query.prompts || '{}')
  const limit = req.query.debug === '1' ? 1 : CATEGORIES.length

  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('X-Accel-Buffering', 'no')
  res.flushHeaders()

  const send = d => res.write(`data: ${JSON.stringify(d)}\n\n`)
  const scores = { Google: 0, OpenAI: 0, Tie: 0 }

  for (const cat of CATEGORIES.slice(0, limit)) {
    const prompt = prompts[cat.id] || ''
    send({ type: 'start', category: cat.id, prompt })
    try {
      send({ type: 'progress', category: cat.id, step: 'Generating Nano Banana 2...' })
      const { b64: gB64, mime: gMime } = await generateGoogleImage(prompt)

      send({ type: 'progress', category: cat.id, step: 'Generating ChatGPT Image 2...' })
      const { b64: oB64 } = await generateOpenAIImage(prompt)

      send({ type: 'progress', category: cat.id, step: 'Claude is judging...' })
      const judgment = await judgeImages(prompt, gB64, gMime, oB64)

      scores[judgment.winner || 'Tie']++
      send({
        type: 'result',
        category: cat.id,
        prompt,
        googleImage: `data:${gMime};base64,${gB64}`,
        openaiImage: `data:image/png;base64,${oB64}`,
        judgment,
        scores: { ...scores },
      })
    } catch (e) {
      send({ type: 'error', category: cat.id, error: e.message })
    }
    await new Promise(r => setTimeout(r, 1000))
  }

  send({ type: 'complete', finalScores: scores })
  res.end()
})

app.listen(5001, () => console.log('Image Battle → http://localhost:5001'))
