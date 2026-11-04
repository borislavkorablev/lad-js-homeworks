/* --- TASK #1 map, filter, reduce --- */

// #1.1
let arr = ["JS", "HTML", "CSS"];

function getLengths(arr) {
    let newArr = arr.map((item) => item.length);
    return newArr;
}
console.log(`Задание 1.1\nИсходный массив: ["JS", "HTML", "CSS"]\nРезультат:`, getLengths(arr));


// #1.2
let numbers = [2, 3, 5, 7, 11, 13, 17, 19];
function currentSums(numbers) {
    return numbers.reduce((accum, current) => {
        let prevSum = accum.length > 0 ? accum[accum.length - 1] : 0;
        accum.push(prevSum + current);
        return accum;
    }, []);
}
console.log(`Задание 1.2\nИсходный массив: [2, 3, 5, 7, 11, 13, 17, 19]\nРезультат:`, currentSums(numbers));


// #1.3
function getPairsOfSeven(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        for (let k = i + 1; k <= arr.length; k++) {
            if (arr[i] + arr[k] === 7) newArr.push([arr[i], arr[k]]);
        }
    }
    return newArr;
}
console.log(`Задание 1.3\nИсходный массив: [0, 1, 2, 3, 4, 5, 6, 7]\nРезультат: `, getPairsOfSeven([0, 1, 2, 3, 4, 5, 6, 7]));


// #1.4
function sumMatrix(matrix) {
    let sum = 0;
    for (let i = 0; i < matrix.length; i++) {
        let sumArr = matrix[i].reduce((accum, current) => accum + current, 0);
        sum = sum + sumArr;
    }
    return sum;
}
console.log(`Задание 1.4\nИсходный массив: [[1, 2, 3], [4, 5], [6]]\n Результат: ${sumMatrix([[1, 2, 3], [4, 5], [6]])}`);
console.log();



/* --- TASK #2 Strings and arrays --- */

// #2.1
function getFirstLetters(str) {
    return str.split(' ').map((item) => item[0]);
}
console.log(`Задание 2.1\nИсходная строка: "Каждый охотник желает знать"\nРезультат:`, getFirstLetters("Каждый охотник желает знать"));


// #2.2
function getTriples(str) {
    let arr = [];
    for (let i = 1; i < str.length - 1; i++) {
        arr.push(str[i - 1] + str[i] + str[i + 1]);
    }
    return arr;
}
console.log(`Задание 2.2\nИсходная строка: "hello"\nРезультат:`, getTriples("hello"));


// #2.3
function sortDesc(digits) {
    return digits.sort((a, b) => b - a);
}
console.log(`Задание 2.3\nИсходная строка: [3, 1, 4, 1, 5, 9, 2, 6]\nРезультат:`, sortDesc([3, 1, 4, 1, 5, 9, 2, 6]));


// #2.4
function mergeDesc(arr1, arr2, arr3) {
    return sortDesc(arr1.concat(arr2, arr3)).join(', ');
}
console.log(`Задание 2.4\nИсходные массивы: [3, 1], [4, 1, 5], [9, 2]\nРезультат:`, mergeDesc([3, 1], [4, 1, 5], [9, 2]));
console.log();



/* --- TASK #3 Loops through arrays --- */

// #3.1
function reverseArray(arr) {
    let newArr = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        newArr.push(arr[i]);
    }
    return newArr;
}
console.log(`Задание 3.1\nИсходный массив: [1, 2, 3, 4]\nРезультат:`, reverseArray([1, 2, 3, 4]));


// #3.2
function countToExceed(arr) {
    let sum = 0;
    let counter = 0;
    if (arr.length !== 0) {
        for (let i = 0; i < arr.length; i++) {
            sum = sum + arr[i];
            counter += 1;
            if (sum > 10) {
                return counter;
            }
        }
    } else {
        return -1;
    }
    return -1;
}
console.log(`Задание 3.2\nИсходный массив #1: [2, 3, 4, 5, 6]\nРезультат: ${countToExceed([2, 3, 4, 5, 6])}\nИсходный массив #2: [1, 2, 3]\nРезультат: ${countToExceed([1, 2, 3])}`);


// #3.3
function arrayFill(value, length) {
    let arr = [];
    for (let i = 0; i < length; i++) {
        arr.push(value);
    }
    return arr;
}
console.log(`Задание 3.3\nИсходные значения: "x", 5\nРезультат:`, arrayFill("x", 5));
console.log();



/* --- TASK #4 Loops through arrays --- */

// #4.1
function isEqualArrays(arr1, arr2) {
    if (arr1.length !== arr2.length) {
        return false;
    } else {
        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i] !== arr2[i]) {
                return false;
            }
        }
    }
    return true;
}
console.log(`Задание 4.1\nИсходные массивы #1: [1, 2, 3], [1, 2, 3]\nРезультат: ${isEqualArrays([1, 2, 3], [1, 2, 3])}\nИсходные массивы #2: [1, 2, 3], [3,
2, 1]\nРезультат: ${isEqualArrays([1, 2, 3], [3,
    2, 1])}`);


// #4.2 
function sumEven(...numbers) {
    let newArr = [];
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        newArr.push(numbers[i]);
    }
    for (let item of newArr) {
        if (item % 2 === 0) {
            sum = sum + item;
        }
    }
    return sum;
}
console.log(`Задание 4.2\nИсходные значения #1: 1, 2, 3, 4, 5, 6\nРезультат: ${sumEven(1, 2, 3, 4, 5, 6)}\nИсходные значения #2: -\nРезультат: ${sumEven()}`);


// #4.3
function getIntersection(arr1, arr2) {
    let newArr = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let k = 0; k < arr2.length; k++) {
            if (arr1[i] === arr2[k]) {
                if (!newArr.includes(arr1[i])) {
                    newArr.push(arr1[i]);
                }
            }
        }
    }
    return newArr;
}
console.log(`Задание 4.3\nИсходные массивы: [1, 2, 2, 3], [2, 3, 4]\nРезультат:`, getIntersection([1, 2, 2, 3], [2, 3, 4]));
console.log();