---
title: Action Field Learning
description: Can a robot predict what it will see around a corner? I combined simulated laser scans with associative memory to study how an agent learns a model of its surroundings.
status: Master’s thesis
affiliation: Johannes Kepler University Linz
startYear: 2023
credits: "Supervisor: Sepp Hochreiter · Co-supervisor: Bernhard Nessler"
pdfUrl: /publications/ActionFieldLearning.pdf
pdfLabel: Read the thesis (PDF)
featured: false
draft: false
---

Imagine a robot facing a long, blank wall. It moves a metre to the left and scans again. The two scans might look identical. But if the robot is now close to a corner, its next move could bring an entirely different part of the room into view.

In my master’s thesis, I asked how an agent could learn to predict what it would see next when a single observation leaves its location ambiguous.

<figure class="thesis-figure">
  <a href="/images/projects/action-field-learning/sensor.png" aria-label="Open the sensor simulation at full size">
    <img src="/images/projects/action-field-learning/sensor.png" alt="A simulated agent sends green rays towards blue obstacles. Red dots mark where the rays hit." width="1450" height="1495" loading="lazy" decoding="async">
  </a>
  <figcaption>The agent measures the distance to the first obstacle in each direction within its field of view. The yellow arrow shows which way it faces. Thesis figure 5.24.</figcaption>
</figure>

## Learning from overlapping paths

I built a simulated 2D environment and let an agent explore it at random. Each movement connected one LiDAR-like scan to the next. Where paths crossed, the agent could link separate experiences into a graph.

Inspired by how the hippocampus represents places, I paired each scan with a learned vector that helps distinguish locations with similar views. A neural network uses this combined state and the agent’s movement to predict the next state.

What happens when the agent moves somewhere it has never been? This is where the *field* in Action Field Learning comes in. A modern Hopfield network uses the prediction to retrieve a weighted mixture of stored states. By interpolating between familiar states, the model can construct a prediction for a new location. It then uses that prediction as the starting point for the next move.

## Where the predictions drifted

I tested the model on 200 sequences of 30 steps each, all visiting states absent from training. To give the model a chance to locate itself, I adjusted its initial hidden vector using the next four observations. I then replayed the full sequence from the initial scan, giving the model only the movements and letting it predict each successive scan.

<figure class="thesis-figure">
  <a href="/images/projects/action-field-learning/predictions.png" aria-label="Open the predicted scans at full size">
    <img src="/images/projects/action-field-learning/predictions.png" alt="Four simulated routes with predicted scan points spreading away from the blue walls and obstacles." width="1450" height="1495" loading="lazy" decoding="async">
  </a>
  <figcaption>Predicted scans on four unfamiliar routes. The blue shapes show the actual obstacles. Thesis figure 6.39.</figcaption>
</figure>

The model often preserved the shape of an obstacle even as its predicted direction drifted. Over successive steps, that rotation accumulated and prediction error grew. For a robot trying to turn a corner, the distinction matters. It can predict the outline of a wall and still turn too early.

An interesting open question is how frequently an agent needs to incorporate new observations to maintain a consistent internal representation of its environment.
