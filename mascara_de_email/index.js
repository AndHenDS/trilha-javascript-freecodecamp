function maskEmail(email) {

    const atSymbol = email.indexOf("@");
    const userName = email.slice(0, atSymbol);
    const domain = email.slice(atSymbol);
    const firstLetter = userName.slice(0, 1);
    const lastLetter = userName.slice(userName.length - 1);
    const middleLetters = userName.slice(1, userName.length - 1);
    const mask = middleLetters.replaceAll(middleLetters, "*".repeat(middleLetters.length));

    return firstLetter + mask + lastLetter + domain;

}

const email = "apple.pie@example.com"
console.log(maskEmail(email))