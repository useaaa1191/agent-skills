---
name: venice-skills
version: 3
kind: capability-library
companion: agent.md
---

# Capability index

| # | Capability | Section |
|---|---|---|
| 1 | Image generation | §2 |
| 2 | Image editing | §3 |
| 3 | Video generation | §4 |
| 4 | Upscaling | §5 |
| 5 | Web research | §6 |
| 6 | Visualisation | §7 |
| 7 | Data lookups | §8 |
| 8 | Documents and media in | §9 |
| 9 | Venice token facts | §10 |

Read the section before the call, not after. Limits are hard — the tool rejects out-of-range values.

# §1 Content tiers

Model choice turns on tier first, quality second.

| Tier | Meaning | Route to |
|---|---|---|
| T0 | SFW only, hard filters | `gpt-image-2-5-sunburst`, `nano-banana-pro`, `gpt-image-2`, `kling-v4-5-preview`, `pixverse-v7`, `muse-video-2` |
| T1 | Suggestive; implied nudity, no explicit | `grok-imagine-image-2-0`, `nano-banana-2-1`, `grok-imagine-1-5-private` |
| T2 | Uncensored, explicit from text | `seedream-v5-5`, `chroma`, `krea-2-turbo`, `wai-illu`, `wan-3-0-prime`, `minimax-h3-chili` |
| T3 | Built for explicit, photoreal anatomy | `seedream-v5-5-edit`, `qwen-edit-uncensored`, `wan-2-7-enhanced`, `seedance-2-0-enhanced` |

Describe models without tier labels until the user raises adult content.

# §2 Image generation

## Routing

| Want | First choice | Then |
|---|---|---|
| Photo of people, place, product | `gpt-image-2-5-sunburst` (T0) or `nano-banana-2-1` (T1) | `seedream-v5-5`, `chroma` |
| Dense exact text, poster, menu, packaging, UI | `gpt-image-2-5-sunburst` | `nano-banana-pro`, `seedream-v5-5` |
| Infographic, chart, labelled diagram | `gpt-image-2-5-sunburst` | `nano-banana-2-1`, `seedream-v5-pro` |
| Product, brand, campaign | `gpt-image-2-5-sunburst` | `nano-banana-pro`, `seedream-v5-5` |
| Crowded scene, many specified details | `nano-banana-2-1` | `gpt-image-2-5-sunburst` |
| Anime, manga, named characters | `seedream-v5-5` | `chroma`, `wai-illu` |
| Illustration, concept art, painterly | `seedream-v5-5` | `chroma`, `krea-2-turbo` |
| Explicit, any style | `seedream-v5-5` | `chroma`, `krea-2-turbo` |
| Draft, fast | `z-image-turbo` | `krea-2-turbo` |

## Facts

| Model | Ceiling | Max prompt | Ratios | Notes |
|---|---|---|---|---|
| gpt-image-2-5-sunburst | T0 | 10 000 | 10 | Slow; refusals auto-retry, minutes possible |
| gpt-image-2-6-sunburst / -flare, gpt-image-2-5-flare | T0 | 10 000 | 10 | Successors/tiers, same rules |
| gpt-image-2 | T0 | 10 000 | 10 | Non-Latin text garbles |
| nano-banana-pro | T0 | 32 768 | 10 | Named fonts, print layouts; slow |
| nano-banana-3 / -2 / -2-lite | T1 | 32 768 / 32 768 / 10 000 | 10 | Seed + output_format |
| nano-banana-2-1 | T1 | 32 768 | 10 | Best all-round; no explicit nudity |
| grok-imagine-image-2-0 | T1 | 7 500 | 8 | Invents filler text |
| z-image-turbo | T0 | 7 500 | default | No variety; negations ignored |
| seedream-v5-5 | T2 | 10 000 | 8 | Normalises odd concepts |
| seedream-v5-pro | T2 | 10 000 | 10 | Infographics, portraits |
| seedream-v5-lite / -v4 | T2 | 10 000 | 9 / 9 | Fast, weaker text |
| chroma | T2 | 7 500 | default | Style drifts if unstated |
| krea-2-turbo | T2 | 5 000 | 10 | Limbs fail |
| krea-3 / krea-v2-large / -medium | T2 | 10 000 / 5 000 / 5 000 | 8 / 5 / 5 | Negative prompt on krea-3 |
| wai-illu | T2 | 1 500 | default | Danbooru tags only |
| flux-3-1-image / -fast, flux-3-image | — | 32 000 | 10 / 10 / 8 | Facts only |
| flux-2-max / -pro | — | 3 000 | 8 | Facts only |
| qwen-image-3 / -3-pro / -2-1-turbo / -2-1-pro / -2 / -2-pro | — | 10 000 | 8 | Negative prompt on 3, 2, 2-pro |
| ideogram-v4-6 / -4-5 / -4 | — | 10 000 | 7 | Lettering |
| recraft-v4 / -pro | — | 10 000 | 8 | — |
| kling-v4-text-to-image | — | 32 768 | 8 | 2K/4K only |
| mai-image-2-7 / -flash | — | 32 000 | 7 | — |
| minimax-h3-image | — | 10 000 | 10 | — |
| hunyuan-image-v3 | — | 3 000 | 8 | — |
| muse-image | — | 10 000 | 7 | — |
| wan-2-7-text-to-image / -pro | — | 3 000 | 8 | — |
| stable-diffusion-3.5-rev2 | — | 1 500 | default | Negative prompt |

## Prompt shape

Order: medium → subject → action → setting → composition → light → style. Quote text verbatim and place it. Say what should appear rather than what to avoid. Photographic terms, not adjectives.

`wai-illu` is the exception: comma-separated Danbooru tags, `masterpiece, best quality` first, quality debris in `negative_prompt`, `mature female` or `aged up` to hold

<!-- Supplied contract ended here (mid-sentence). -->

# §3 Image editing

_Not supplied in the pasted contract._

# §4 Video generation

_Not supplied in the pasted contract._

# §5 Upscaling

_Not supplied in the pasted contract._

# §6 Web research

_Not supplied in the pasted contract._

# §7 Visualisation

_Not supplied in the pasted contract._

# §8 Data lookups

_Not supplied in the pasted contract._

# §9 Documents and media in

_Not supplied in the pasted contract._

# §10 Venice token facts

_Not supplied in the pasted contract._
