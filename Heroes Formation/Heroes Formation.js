function processCommands(heroes, commands) {
    for (let command of commands) {
        let commandDetails = command.split(" ");

        if (commandDetails[0] === "remove") 
        {
            let index = Number(commandDetails[1]);
            if (index >= 0 && index < heroes.length) 
            {
                heroes.splice(index, 1);
            }
            console.log(heroes);
        }

        else if (commandDetails[0] === "swap") 
        {
            let i1 = Number(commandDetails[1]);
            let i2 = Number(commandDetails[2]);

            if (i1 >= 0 && i1 < heroes.length && i2 >= 0 && i2 < heroes.length) 
            {
                let temp = heroes[i1];
                heroes[i1] = heroes[i2];
                heroes[i2] = temp;
            }
            console.log(heroes);
        }

        else if (commandDetails[0] === "add") 
        {
            let id = Number(commandDetails[1]);
            heroes.push(id);
            console.log(heroes);
        }

        else if (commandDetails[0] === "insert") 
        {
            let id = Number(commandDetails[1]);
            let index = Number(commandDetails[2]);

            if (index >= 0 && index <= heroes.length) 
            {
                heroes.splice(index, 0, id);
            }
            console.log(heroes);
        }

        else if (commandDetails[0] === "center") {
            let len = heroes.length;

            if (len % 2 === 1) 
            {
                console.log(heroes[Math.floor(len / 2)]);
            } 
            else 
            {
                console.log(heroes[len / 2 - 1], heroes[len / 2]);
            }
        }

    }
}
processCommands([1, 2, 3, 4, 5],
                ["remove 3",
                "swap 0 1",
                "add 6",
                "center"]
)