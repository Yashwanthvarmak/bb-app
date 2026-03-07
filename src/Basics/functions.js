export function doSomething(x1 = 0, x2 = 0, x3 = 0) {
    return x1 + x2 + x3;
}

export const doSomething2 = function(x,y) {
    return x * y;
}

export const doSomething3 = (a, b) => {
console.log("12345");
}

export const getSum = (a1, a2) => {
    return a1 + a2;
}


export function getRounded(val) {
    return Math.round(val);
}