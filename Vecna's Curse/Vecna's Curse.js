function prove(input) {
    let arr = [];   // просто масив

    const pairs = {
        ")": "(",
        "]": "[",
        "}": "{"
    };

    for (let symbol of input) {
        if (symbol === "(" || symbol === "[" || symbol === "{") 
            {
            arr.push(symbol);
            } 
        else if (symbol === ")" || symbol === "]" || symbol === "}") {
            let last = arr[arr.length - 1]; 
            if (last !== pairs[symbol]) {
                return "Прокълната";
            }

            arr.pop(); 
        }
    }
    if(arr.length === 0)
    {
        return  ("Безопасна");
    }
    else
    {
        return ("Прокълната");
    }
}

console.log(prove("()()(()())"));        
