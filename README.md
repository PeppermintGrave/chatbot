# JARVIS

I wanted my own JARVIS, like the one in Iron Man, so I made this. I tap the glowing orb, talk, and it talks back while the orb moves with the sound.

## What I used

- Groq for the brain
- Fish Audio for the voice
- My browser's speech recognition to hear me (I use Chrome or Edge)
- GitHub Pages for the page, and a Cloudflare Worker to keep my API keys hidden

I wanted it to cost me nothing, so I stick to free plans.

## How my files are laid out

- `index.html`, `favicon.svg`: the page
- `css/`: my styles
- `js/`: the orb, mic, speech and chat code
- `worker/`: the server part that talks to Groq and Fish Audio
- `wrangler.toml`: tells Cloudflare how to run the Worker

## How I set it up

1. I upload everything to a GitHub repo.
2. In Cloudflare, I create a Worker from that repo and name it `ai-jarvis`.
3. In the Worker's settings, I add the secrets `GROQ_API_KEY` and `FISH_API_KEY`. I never put them in my files.
4. Set `WORKER_URL` in `js/config.js` to the deployed Worker address.
5. In GitHub, go to Settings -> Pages and publish from the main branch, root folder.

## Things I know

- My page is public, so everyone shares my free limits. When they run out, JARVIS stops until they reset.
- It remembers the chat only until the page is refreshed.
- If something breaks, the error shows under the orb.
