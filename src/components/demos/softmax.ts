export function softmax(logits: number[], temperature: number) {
	const maximum = Math.max(...logits);
	const weights = logits.map(value => Math.exp((value - maximum) / temperature));
	const total = weights.reduce((sum, weight) => sum + weight, 0);
	return weights.map(weight => weight / total);
}
