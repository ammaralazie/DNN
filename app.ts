import sigmoid from './activation functions/sigmoid';


const neuron = (inputs: number[], weights: number[], bias: number): number => {

    let sum = 0;

    if (inputs.length !== weights.length) {
        throw new Error('Inputs and weights must have the same length');
    }// / Check if inputs and weights have the same length

    for (let i = 0; i < inputs.length; i++) {
        sum += inputs[i] * weights[i];
    }// / Calculate the weighted sum of inputs and weights

    sum += bias; // Add the bias term to the weighted sum

    return sigmoid(sum); // Apply the sigmoid activation function to the weighted sum
}// /neuron


const createNeuron = (inputCount: number) => {
    return {
        weights: Array.from({ length: inputCount }, () => Math.random() * 2 - 1), // Random weights between -1 and 1
        bias: Math.random() * 2 - 1, // Random bias between -1 and 1
        output: 0,
        net: 0,
    }// /return 
}// /createNeuron



const createNetwork = (topology:number[])=>{

    const layers = []

    for (let i = 1; i < topology.length; i++) {
        const inpoutCount = topology[i - 1];
        const layer = Array.from({ length: topology[i] }, () => createNeuron(inpoutCount));
        layers.push(layer);
    }// /forloop

    return {layers , inputs: topology[0]}

}// /createNetwork 



console.log(createNetwork([2, 3, 1]).layers); // Example usage of the network function