function reverseString(str) {
    // Empty string to store reversed result
    var result = "";

    // Loop from last character to first
    for (var i = str.length - 1; i >= 0; i--) {
        result += str[i];   // Add each character in reverse order
    }

    return result; // Return the reversed string
}

function countCharacters(str) {
    // Counter variable
    var count = 0;

    // Loop through each character
    for (var i = 0; i < str.length; i++) {
        count++;  // Increase counter
    }

    return count; // Return total number of characters
}

function capitalizeWords(sentence) {
    // Split sentence into an array of words
    var words = sentence.split(" ");

    // Loop through each word
    for (var i = 0; i < words.length; i++) {

        // Ensure word is not empty
        if (words[i].length > 0) {
            // Capitalize first letter and keep rest same
            words[i] = words[i][0].toUpperCase() + words[i].slice(1);
        }
    }

    // Join words back into a sentence
    return words.join(" ");
}

function findMax(arr) {
    // Start by assuming first element is the maximum
    var max = arr[0];

    // Loop through array starting from second element
    for (var i = 1; i < arr.length; i++) {
        // If current element is greater, update max
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max; // Return the maximum value
}

function findMin(arr) {
    // Start by assuming first element is the minimum
    var min = arr[0];

    // Loop through array
    for (var i = 1; i < arr.length; i++) {
        // If current element is smaller, update min
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min; // Return the minimum value
}

function sumArray(arr) {
    // Variable to store sum
    var sum = 0;

    // Add each element to sum
    for (var i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum; // Return total sum
}

function filterArray(arr, conditionFn) {
    // New array to store filtered values
    var newArr = [];

    // Loop through original array
    for (var i = 0; i < arr.length; i++) {
        // Check if element meets condition
        if (conditionFn(arr[i])) {
            newArr.push(arr[i]); // If yes, add to new array
        }
    }

    return newArr; // Return filtered array
}


function factorial(n) {
    // Start with result = 1 (factorial of 0 or 1 is 1)
    var result = 1;

    // Multiply numbers from 1 to n
    for (var i = 1; i <= n; i++) {
        result *= i;
    }

    return result; // Return factorial value
}

function isPrime(n) {
    // 0 and 1 are not prime numbers
    if (n <= 1) return false;

    // Check from 2 up to n-1
    for (var i = 2; i < n; i++) {
        // If divisible by any number, not prime
        if (n % i === 0) {
            return false;
        }
    }

    return true; // Number is prime
}

function fibonacci(n) {
    // Array to store Fibonacci numbers
    var seq = [];

    // Starting values
    var a = 0;
    var b = 1;

    // Loop to generate n terms
    for (var i = 0; i < n; i++) {
        seq.push(a); // Add current value to sequence

        // Generate next value
        var temp = a + b;
        a = b;
        b = temp;
    }

    return seq; // Return the sequence
}
