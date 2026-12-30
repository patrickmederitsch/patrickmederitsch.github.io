---
title: Behavior-Based Artificial Intelligence Inspired by Phylogenetic Refinement
description: Why can a machine explain how to load a dishwasher yet struggle to load one? I explore how the evolution of behavior might guide the way we build and train AI.
date: 2026-12-30
bylineNote: Adapted from a research proposal I wrote in October 2024
tags: [Artificial intelligence, Neuroscience, Reinforcement learning]
seo:
  image: /images/og/phylogenetic-refinement-v1.jpg
  imageAlt: Does Artificial Intelligence Need to Retrace Evolution? A worm, fish, mouse, chimpanzee, human profile and artificial neural network.
draft: false
---

## Introduction

Why did we manage to build a machine that could beat the world chess champion before we could build one that could reliably load a dishwasher in an unfamiliar kitchen?

Since the early days of artificial intelligence, we have been particularly interested in building machines capable of doing things we consider a sign of intelligence. We taught computers to play checkers, prove mathematical theorems and eventually beat some of the best human players at chess and Go. With the advent of large language models, we can even discuss with a machine how we might go about loading the dishwasher.

I find it curious that I can ask a machine to explain to me how to do something I would have considerable difficulty teaching it to do.

In *Mind Children* (1988, pp. 15-16), Hans Moravec offered an evolutionary explanation for this apparent discrepancy. The difficulties we encounter when trying to reproduce a particular ability in a machine bear little relation to the effort we experience when exercising that ability ourselves. Much of the work involved in seeing, moving and manipulating objects has already been done for us over the course of our evolutionary history.

Consider what happens when I pick up a glass. I have to estimate its position and orientation, adjust my grip to its shape and apply enough force to prevent it from slipping. I can do all of this while thinking about my next move in a game of chess. If you were to ask me afterwards what I found difficult, I would probably tell you about the chess position.

This observation, commonly referred to as *Moravec’s paradox*, made me wonder what else I had overlooked when thinking about intelligence. Even in the case of the dishwasher, I had taken for granted that the machine knew what I wanted it to do.

### Two long-standing problems

Suppose I ask someone to load the dishwasher. How much information have I actually provided?

I haven’t mentioned the glass I’m still drinking from, the wooden cutting board I usually wash by hand or the fact that I’ll need the frying pan again in a few minutes. Some of this the other person might know from experience. Some of it they might infer from watching me prepare dinner. If they’re unsure, they can ask.

I could try to make my request more precise. But in order to do so, I would first have to anticipate which of my assumptions the other person doesn’t share. One reason language is so convenient is that I rarely have to do this exhaustively.

This is the aspect of alignment that first interested me. **How can an artificial system infer what I intend when so much of what I mean is left unsaid?**

Now suppose the system has understood my request perfectly. It still has to learn how to carry it out.

In reinforcement learning, an agent can learn to perform a task by interacting with its environment and receiving feedback on the consequences of its actions. For a robot, each attempt takes time. It may also cost us a glass. How much of this experience does the agent have to acquire for itself?

One possibility is to learn from someone who already knows how to perform the task. In a particularly impressive [example of learning from demonstration](https://www-cs.stanford.edu/~acoates/papers/AbbeelCoatesNg_IJRR2010.pdf), Pieter Abbeel, Adam Coates and Andrew Ng used demonstrations by an expert pilot to teach an autonomous helicopter to perform aerobatic maneuvers. The pilot could demonstrate what a successful maneuver looked like, sparing the researchers the difficulty of specifying the desired trajectory in detail by hand.

Another possibility is to learn a model of the environment. If the agent can predict the consequences of its actions, it can try out alternatives in simulation before committing to one in the real world.

What fascinates me most is that humans can also benefit from simulations that take place in *someone else’s* head.

Imagine that, as I’m about to close the dishwasher, you tell me that the handle of the frying pan will prevent the spray arm from rotating. You may never have loaded this particular dishwasher. You may simply have looked at the arrangement of the dishes and imagined what would happen once I turned it on. A single sentence allows me to reconsider an action whose consequences neither of us has had to observe.

How much would an artificial agent already have to know to learn from a remark like that?

This brings the two problems together. The same ability that allows us to communicate our intentions with a few words also allows us to share the results of our reasoning. To understand how we acquired that ability, I wanted to take a closer look at the system that makes both possible.

### Reverse engineering the brain

Where does one start when trying to understand how the human brain works?

Imagine a computer science student in her first semester, eager to learn how computers work. We could give her a modern high-performance processor and ask her to figure out the basic principles of computation. I suspect most of us would start with much simpler circuits and eventually work our way up to a microcontroller.

One advantage of this approach is that, by the time we introduce a more sophisticated architecture, the student has encountered some of the problems that motivated its design. It’s much easier to appreciate the purpose of a cache once you’ve had to wait for data from memory.

What would be the equivalent of a microcontroller in neuroscience?

There is an obvious difficulty with this analogy. We can ask an engineer why she added a particular component to a processor. The brain, on the other hand, arrived at its present form through hundreds of millions of years of modifications to structures that already served a purpose. The function we associate with a structure today may tell us very little about the circumstances under which it first appeared.

Perhaps we can turn this difficulty to our advantage. If we could reconstruct some of those circumstances, we might begin to understand why a particular modification was useful in the first place.

### The theory of phylogenetic refinement

Paul Cisek develops this idea in [*Resynthesizing Behavior Through Phylogenetic Refinement*](https://doi.org/10.3758/s13414-019-01760-1). The approach starts with a hypothesis about how an ancestral organism interacted with its environment. We can then ask how successive modifications to the mechanisms underlying its behavior might have given rise to the abilities we observe today.

Take an animal that approaches a source of food whenever it detects a particular chemical. What advantage would there be in learning to respond to a second, initially irrelevant stimulus that reliably precedes the appearance of food?

The animal could begin to approach before it detects the food itself. It already has a means of moving towards a stimulus and a way of responding to food. What we need to explain is how experience with one stimulus could come to influence a behavior previously elicited by another.

I find this a much more approachable question than asking how the brain learns. It gives us a behavior to explain, a mechanism to start with and a reason why modifying it might be advantageous.

How far could we get if we continued in this fashion?

### A first approximation of brain evolution

In [*Five Breakthroughs*](https://doi.org/10.3389/fnana.2021.693346), Max Bennett proposes a way of organizing a selection of changes in the evolutionary history of the human brain around the new behaviors they may have enabled.

<figure>
  <a href="/images/blog/phylogenetic-refinement.webp" aria-label="Open the evolution illustration at full size" style="display: block;">
    <img src="/images/blog/phylogenetic-refinement.webp" alt="From left to right, a worm, a fish, a mouse, a chimpanzee and a human in profile are followed by a teal diagram of an artificial neural network." width="2161" height="728" loading="lazy" decoding="async">
  </a>
  <figcaption>An artistic interpretation of the evolution of behavioral capabilities, inspired by Bennett (2021).</figcaption>
</figure>

1.  **Steering.** An animal can direct its movement towards favorable conditions and away from unfavorable ones.
2.  **Reinforcing.** Experience can change which stimuli the animal approaches and which actions it repeats.
3.  **Simulating.** The animal can consider the possible consequences of an action before performing it.
4.  **Mentalizing.** It can form expectations about the behavior of others by taking into account what they know, want or believe.
5.  **Speaking.** Individuals can communicate ideas, including events they have imagined and experiences their listeners have never had.

What interested me about Bennett’s account was the possibility that a mechanism which evolved to solve one problem could subsequently be put to an entirely different use.

Consider the transition from simulating to mentalizing. Suppose I can predict what I would do in a particular situation. How much of that machinery could I reuse to predict what *you* would do? How would I have to adapt my simulation to account for the fact that you might have access to different information or be pursuing a different goal?

I had started with the question of how we understand a request. I now had a possible route back to it.

### Coming full circle

When you warned me about the frying pan, you anticipated how the spray arm would move. You also had some idea of what I was trying to accomplish and suspected that I had overlooked something. Otherwise, why mention it to me?

I, in turn, had to reconstruct enough of what you had imagined to understand why I should move the pan. In this sense, language gave me access to a prediction that you had made using your model of the world.

In my original proposal, I followed this line of reasoning backwards. If understanding what someone means depends in part on our ability to reason about other minds, could that ability have developed from mechanisms we use to simulate our own actions? Could simulation, in turn, have extended our capacity to learn by trial and error? And what makes an outcome worth repeating or avoiding in the first place?

That last question takes us all the way back to an animal approaching food.

The appeal of this account is that it suggests an order in which we might try to build an artificial agent. There is, however, a considerable distance between explaining how a capability might have evolved and demonstrating that a machine benefits from acquiring it in the same order. That distance is where I would begin the research.

## Key research questions

Two questions motivated the proposal.

**How should we build and train artificial systems to understand and act in accordance with human intentions?**

In 2024, I went so far as to suggest that alignment boiled down to having a sufficiently developed theory of mind. I had already distinguished between inferring a goal and pursuing it, but I failed to carry that distinction through to my conclusion.

A system could correctly predict that I would object to its behavior and use that knowledge to decide when to conceal it. The ability to infer my intentions tells us something about what the system knows. We still have to investigate how that knowledge influences its actions, particularly when respecting my preferences comes at a cost.

**How can we build resource-efficient autonomous systems capable of increasingly complex behavior?**

I had in mind an agent performing its computations locally while continually interacting with its surroundings. It might spend several seconds evaluating a difficult decision, but it should remain capable of reacting to an immediate change in its environment. I can think about where to put the glass and still tighten my grip if it starts to slip.

This places a practical constraint on the proposed sequence of abilities. As we introduce more elaborate forms of reasoning, what happens to the behaviors the agent already depends on?

## Research design

One idea I wanted to retain from Rodney Brooks’s [work on behavior-based AI](https://people.csail.mit.edu/brooks/papers/representation.pdf) was to build a complete, functioning agent at each stage. If I stopped after the first experiment, I should already have an agent whose behavior I could study.

### Steering - navigating the world without a map

For the first experiment, I proposed starting with *taxis*, directed movement in response to a stimulus. The agent would have simple rules for approaching favorable stimuli and avoiding harmful ones. The interesting case arises when both rules are activated at the same time.

A [2016 study of the nematode *Caenorhabditis elegans*](https://pmc.ncbi.nlm.nih.gov/articles/PMC5147516/) illustrates the problem beautifully. To reach the source of a food odor, the worms had to cross a barrier that exposed them to a risk of dehydration. Food-deprived worms were more likely to cross it.

What I like about this experiment is how little we have to change to elicit a different decision. We can keep the food odor and the barrier the same and change how long the animal has gone without food.

In a simulated agent, I would start by varying the strength of the attractive stimulus, the cost of crossing the barrier and the agent’s internal energy reserves. I’d then measure under which conditions it approaches or retreats. With hand-written rules, much of the result would follow from my own design. The value of this first agent would be to establish exactly what it could do before it had learned anything.

### Reinforcing - learning from the environment

Now suppose the barrier appears repeatedly in the same location. An agent that learns from previous encounters might begin to avoid that location before it can sense the barrier. If the barrier is subsequently removed, how long does it take the agent to return?

This was where I wanted to investigate how an agent might acquire a cognitive map. A useful first comparison would be to give the agent a new starting position. Has it learned where the barrier is, or simply when to turn along a familiar route?

### Simulating - learning from possible outcomes

Once the agent has acquired some knowledge of the layout, we can ask whether it can use that knowledge to evaluate a route it has never taken.

In my master’s thesis, [*Action Field Learning*](/projects/action-field-learning/), I studied one part of this problem. Given an initial observation and a sequence of movements, could a model predict what a simulated agent would see along the way? On unfamiliar routes, the predictions often preserved the shape of nearby obstacles while their apparent direction gradually drifted.

For an agent choosing between two routes, that distinction matters. How far ahead can it usefully simulate before it needs to look again?

### Mentalizing - modeling other agents

Introduce a second agent that has been away while the barrier was removed. The first agent has seen the change. The second has not.

Where will the first agent expect the second one to go? We could vary which events the second agent witnessed while keeping the present layout identical. This would help us investigate whether the first agent takes the other’s access to information into account when predicting its behavior.

### Speaking - learning from others’ simulations

Finally, what happens if one agent can tell the other that the barrier is gone?

The simplest solution might be a signal that triggers a familiar movement. A more demanding test would place the listener at a new starting position, where reaching the opening requires a different movement. Can it use the message to revise its own prediction about which routes are available?

Here we arrive at a small part of what interested me about the dishwasher. Someone else has drawn my attention to a consequence of the current arrangement. What I do with that information depends on what I already know and what I’m trying to achieve.

## Implications

An advantage of building complete agents at every stage is that we can revisit an earlier design decision in light of what the agent subsequently has to learn. A navigation system that gets an agent to its destination most efficiently might also provide an excellent basis for planning. Or it might discard information that becomes useful later. We can only tell by asking it to do both.

Since writing the proposal, I’ve become particularly interested in a possibility that cuts across the whole sequence. How much of the experience I wanted the agent to acquire for itself is already present in language?

A language model trained exclusively on text can encounter thousands of descriptions of people manipulating objects without ever having held one. Consider how much of the geometry of a dishwasher survives in the sentence *“The handle of the frying pan will prevent the spray arm from rotating.”* Even the names we give the parts tell us something about what they do.

There is some evidence that aspects of perception leave measurable traces in language. [Mostafa Abdou and colleagues](https://aclanthology.org/2021.conll-1.9/) found a correspondence between the way language models represent color terms and the relationships between colors in a space based on human perception. How much information about the consequences of our actions survives in a similar way?

That question is one reason I’m interested in building language models today. I’d like to know what a model can learn from descriptions of other people’s experiences, where those descriptions leave gaps and which gaps it could fill by acting in the world itself.

I started out wondering why a machine could explain how to load a dishwasher long before it could reliably load one. I’m now just as curious about the other half of that observation. **How did it learn so much about loading a dishwasher in the first place?**
