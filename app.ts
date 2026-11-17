import sigmoid from './activation functions/sigmoid';


interface Neuron {
    weights: number[];
    bias: number;
    output: number;
    net: number; // the weighted sum before sigmoid — we need this for backprop later
    delta: number;
}

type Layer = Neuron[];

interface Network {
    layers: Layer[];
    inputCount: number;
}

const createNeuron = (inputCount: number) => {
    return {
        weights: Array.from({ length: inputCount }, () => Math.random() * 2 - 1), // Random weights between -1 and 1
        bias: Math.random() * 2 - 1, // Random bias between -1 and 1
        output: 0,
        net: 0,
        delta: 0,
    }// /return 
}// /createNeuron

const createNetwork = (topology: number[]): Network => {

    const layers = []

    for (let i = 1; i < topology.length; i++) {

        const inpoutCount = topology[i - 1];

        const layer = Array.from({ length: topology[i] }, () => createNeuron(inpoutCount));
        layers.push(layer);

    }// /forloop

    return { layers, inputCount: topology[0] }

}// /createNetwork 

const forward = (network: Network, inputs: number[]) => {

    let current = inputs;

    for (const layer of network.layers) {

        const next: number[] = [];

        for (const neuron of layer) {

            let sum = neuron.bias;

            for (let i = 0; i < neuron.weights.length; i++) {

                sum += current[i] * neuron.weights[i];

            }// /for

            neuron.net = sum;
            neuron.output = sigmoid(sum);
            next.push(neuron.output);

        }// /for

        current = next;

    }// /for

    return current;

}// /forward 


// backpropagation function
// هذه هي مشتقة دالة ال sigmiod 
// من خلالها نستطيع معرفة كم سوف تتغير الاوزان

function sigmoidDerivative(net: number): number {
    const s = sigmoid(net);
    return s * (1 - s);
}// /sigmoidDerivative

const backward = (network: Network, inputs: number[], targets: number, learningRate: number) => {

    const { layers } = network;

    const outputLayer = layers[layers.length - 1]

    // Add Delta for output 
    for (const neuron of outputLayer) {

        const drivative = sigmoidDerivative(neuron.net)

        // * here the error is signed error so is very normal be nagtive value
        const error = neuron.output - targets;

        neuron.delta = error * drivative

    }// /for

    // Add deleta for hidden layer
    for (let l = layers.length - 2; l >= 0; l--) {

        const layer = layers[l];
        const nextLayer = layers[l + 1];

        for (let i = 0; i < layer.length; i++) {
            let downstreamBlame = 0;

            for (const nextNeuron of nextLayer) {
                downstreamBlame += nextNeuron.delta * nextNeuron.weights[i];
            }

            layer[i].delta = downstreamBlame * sigmoidDerivative(layer[i].net);
        }
    }// /for

    // update the wieghts and bais for each hidden layer
    for (let i = 0; i < layers.length; i++) {

        const layerInputs = i === 0 ? inputs : layers[i - 1].map((n) => n.output)

        for (const neuronItem of layers[i]) {

            for (let w = 0; w < neuronItem.weights.length; w++) {
                neuronItem.weights[w] = neuronItem.weights[w] - learningRate * neuronItem.delta * layerInputs[w]
            }// /for loop

            neuronItem.bias = neuronItem.bias - learningRate * neuronItem.delta;
        }// /forloop


        // Now calculte the MSE (Mean Squeard Error)
        // متوسط مربع الخطاء

    }// /forloop

    let loss = 0
    for (let i = 0; i < outputLayer.length; i++) {
        const diff = outputLayer[i].output - targets

        // to avoid nagitive value
        loss += diff * diff
    }// /for

    return loss / outputLayer.length


}// /backward

const xorData = [
    { inputs: [0, 0], targets: [0] },
    { inputs: [0, 1], targets: [1] },
    { inputs: [1, 0], targets: [1] },
    { inputs: [1, 1], targets: [0] },
];

const network = createNetwork([2, 4, 1]);
const maxEpoch = 100000;
let intialEpoch = 0

let setIn = setInterval(() => {
    for (var i = 0; i < xorData.length; i++) {
        const inputs = xorData[i].inputs
        const targets = xorData[i].targets

        forward(network, inputs)
        const loss = backward(network, inputs, targets[0], 0.5)
        console.log("loss : ", loss)
    }// /for

    checkEpoch(intialEpoch)
    intialEpoch++

}, 10)

const checkEpoch = (numberOfInteration: Number) => {

    console.log("numberOfInteration : ", numberOfInteration)
    if (numberOfInteration == maxEpoch)
        clearInterval(setIn)
}// /checkEpoch