function sumOfDistinctElements(set1, set2) {
    let sum = 0;

    // Step 1: Add elements from set1 not in set2
    for (let i = 0; i < set1.length; i++) {
        if (!set2.includes(set1[i])) {
            sum += set1[i];
        }
    }

    // Step 2: Add elements from set2 not in set1
    for (let j = 0; j < set2.length; j++) {
        if (!set1.includes(set2[j])) {
            sum += set2[j];
        }
    }

    return sum;
}

// Example usage
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log("Sum of distinct elements:", sumOfDistinctElements(set1, set2));  // Output: 13


function dotProductProcedure(v1, v2, psObj) {
    psObj.value = 0;
    for (let i = 0; i < v1.length; i++) {
        psObj.value += v1[i] * v2[i];
    }
}

function checkOrthogonalityProcedure(vectorPairs) {
    for (let i = 0; i < vectorPairs.length; i++) {
        const { v1, v2 } = vectorPairs[i];
        const ps = { value: 0 };
        dotProductProcedure(v1, v2, ps);

        if (ps.value === 0) {
            console.log(`Pair ${i + 1} is orthogonal`);
        } else {
            console.log(`Pair ${i + 1} is NOT orthogonal`);
        }
    }
}

// Example usage
const vectorPairs1 = [
    { v1: [1, 2], v2: [-2, 1] },  // Orthogonal (dot = 0)
    { v1: [3, 4], v2: [1, 2] }    // Not orthogonal (dot = 11)
];
checkOrthogonalityProcedure(vectorPairs1);


function dotProductFunction(v1, v2) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

function checkOrthogonalityFunction(vectorPairs) {
    for (let i = 0; i < vectorPairs.length; i++) {
        const { v1, v2 } = vectorPairs[i];
        const ps = dotProductFunction(v1, v2);

        if (ps === 0) {
            console.log(`Pair ${i + 1} is orthogonal`);
        } else {
            console.log(`Pair ${i + 1} is NOT orthogonal`);
        }
    }
}

// Example usage
const vectorPairs2 = [
    { v1: [1, 0], v2: [0, 1] },  // Orthogonal
    { v1: [2, 3], v2: [4, 5] }   // Not orthogonal
];
checkOrthogonalityFunction(vectorPairs2);


// Pair 1 is orthogonal
// Pair 2 is NOT orthogonal

