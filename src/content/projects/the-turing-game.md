---
title: The Turing Game
description: Can two people spot a chatbot in a group chat? I analysed how often they succeeded and how their chances varied with conversation length.
status: Collaborative research
affiliation: SCCH and JKU Linz
startYear: 2024
endYear: 2025
publicationUrl: https://openreview.net/forum?id=YiquAWqFw3
featured: false
draft: false
---

You’re in a group chat with two strangers. One is human. The other is a chatbot. A few messages in, you’re sure you’ve spotted the bot. Then the other human votes for you.

You both lose.

That’s the twist in *The Turing Game*, a collaborative research project I worked on at the Software Competence Center Hagenberg (SCCH) with colleagues from SCCH and Johannes Kepler University Linz. We wanted to see how people decide whom to trust when a language model joins the conversation.

## Two people, one decision

Each human can vote at any point for the player they think is the bot. Both have to identify it correctly to win. A single vote against a fellow human ends the game in the bot’s favour.

<figure>
  <a href="/images/projects/the-turing-game/votes.png" aria-label="Open the voting diagram at full size" style="display: block;">
    <img src="/images/projects/the-turing-game/votes.png" alt="On the left, A and B both vote for the bot and win. On the right, A votes for the bot but B votes for A, so the bot wins." width="1440" height="716" loading="lazy" decoding="async">
  </a>
  <figcaption>A and B are the human players. Each arrow points to the player they suspect.</figcaption>
</figure>

Imagine asking both players to describe the last time they missed a train. You might listen for a detail that sounds spontaneous. Meanwhile, the other human is judging you. Does your carefully worded question sound like something a chatbot would ask?

## Analysing human–AI interactions

We launched the game at the Ars Electronica Festival in September 2024. I analysed the gameplay data and produced the figures for the Results section of our paper. I compared the three chatbots and looked at how often the human pair won across conversations of different lengths.

In games with a clear winner, **the two humans won together about 76% of the time**. The bot won the remaining 24%. This measures how often both people got it right. A player who correctly identified the bot could still be on the losing side.

<figure>
  <a href="/images/projects/the-turing-game/outcomes.png" aria-label="Open the outcomes chart at full size" style="display: block; max-width: 420px; margin-inline: auto;">
    <img src="/images/projects/the-turing-game/outcomes.png" alt="Pie chart showing 452 wins for human pairs and 143 for chatbots." width="1584" height="1026" loading="lazy" decoding="async">
  </a>
  <figcaption>Human and chatbot victories among games with a winner. This excludes surrendered, cancelled and invalid games. Figure 5, centre panel.</figcaption>
</figure>

## How much conversation is enough?

The shortest conversations stood out. In games lasting less than a minute, the human pair won about six times in ten. In games lasting two to three minutes, they won about eight times in ten. I saw a similar pattern when I grouped games by the number of messages exchanged.

<figure>
  <a href="/images/projects/the-turing-game/conversation.png" aria-label="Open the conversation length charts at full size" style="display: block;">
    <img src="/images/projects/the-turing-game/conversation.png" alt="Human win rates rise over the first few minutes and the first 15 to 20 messages, then fluctuate as fewer games reach longer durations." width="1587" height="1407" loading="lazy" decoding="async">
  </a>
  <figcaption>Figure 6. The purple line shows the human win rate. The green and orange bars count human and chatbot wins, grouped by duration above and message count below.</figcaption>
</figure>

Beyond three minutes, longer conversations showed no consistent advantage. The bars also get much shorter, so a handful of outcomes can move the win rate considerably.

Players chose when to vote. That leaves a question the data alone can’t answer. Would the same two people have made a better decision if they had waited another minute?

## Publications and presentations

I presented our work as a poster at the [System-2 Reasoning at Scale workshop at NeurIPS 2024](https://openreview.net/forum?id=YiquAWqFw3) in Vancouver. The project also appeared in the [AAAI 2025 workshop proceedings on Theory of Mind](https://arxiv.org/abs/2505.03770).
