# Star Catcher

Catch falling stars in a glowing basket and dodge dark rocks beneath a midnight sky. Each star earns 10 points, each rock costs a life, and the falling speed rises with your score. You have three lives.

[![Competition](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/giiordi/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/giiordi/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

## Play

Open `game.html` in a browser. Move with arrow keys or drag/touch. Press **R** to restart; tap after game over to play again. Open `game.html?demo=1` for autopilot.

## How it was made

Built in this session from this exact prompt:

> Build a tiny browser game: catch falling stars in a glowing basket, dodge the dark rocks, 3 lives, +10 per star.

The Canvas browser game and Node simulation share `game.js`. Run `node sim.cjs /tmp/frames.json` to verify 40 seconds of autopilot, star scoring, escalating speed, and three rock collisions. A seeded generator makes runs repeatable. The silent, vertical 30-second video was rendered with PIL from saved simulation states, the actual build log, and the untouched official make.fun referral-card overlay, then encoded with ffmpeg. The prompt is typed character by character, followed by real terminal output and gameplay.

`main.ts` uses only the Node standard library and supports Node 22. Run `MAKEFUN_OUTPUT_DIR=/tmp/star-output node main.ts` to copy `POST.json` byte for byte. Its URL is deliberately a placeholder until the parent supplies the published X post URL.

Session anchor: `makefun anchor 3dee5a323494b9482bceedbf09ae26b66fa69622 round 34436350`.

Referral link: https://make.fun/r/38kkhmva

## Post text

Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
makefun-bedrock-orbit-relay
