let count = 0;

function cardCounter(card) {

    if (typeof card === "string") {
        card = card.toUpperCase()
    }

    if (card >= 2 && card <= 6) {
        count++
    }

    if (card === 10 || card === "J" || card === "Q" || card === "K" || card === "A") {
        count--
    }

    if (count > 0) {
        return `${count} Bet`
    } else {
        return `${count} Hold`
    }

}

console.log(cardCounter(2));
console.log(cardCounter(3));
console.log(cardCounter(4));
console.log(cardCounter(7));
console.log(cardCounter("Q"));
console.log(cardCounter("a"));
console.log(cardCounter("k"));
console.log(cardCounter("J"));