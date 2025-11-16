function decode(input, n) {
    let result = "";

    for (let char of input) {
        if(n>=0)
        {
            let decodedChar = String.fromCharCode(char.charCodeAt(0) - n);
            result += decodedChar;
        }
        else
        {
            let decodedChar = String.fromCharCode(char.charCodeAt(0) + n);
            result += decodedChar;
        }
        
    }

    return result;
}

console.log(decode('Feejf!Nvotpo', -1));
