let fahrenheit = 0;

function convertCtoF(temp) {

    if (typeof temp === "string") {
        temp = Number(temp)
    };

    fahrenheit = temp * (9 / 5) + 32;

    return fahrenheit;

}

console.log(convertCtoF("-30"));
console.log(convertCtoF(-10));
console.log(convertCtoF(0));
console.log(convertCtoF(30));
console.log(convertCtoF("34"));

