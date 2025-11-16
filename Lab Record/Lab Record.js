function findOccurrences(records, target) {
    let first = -1;
    let last = -1;

    for (let i = 0; i < records.length; i++) {
        if (records[i] === target) {
            if (first === -1)
                {
                    first = i;
                } 
            last = i;
        }
    }

    if (first === -1) 
    {
        console.log("Record not found");
    } 
    else 
    {
        console.log("First Occurrence:", first);
        console.log("Last Occurrence:", last);
    }
}

findOccurrences(["Mike", "El", "Dustin", "Max"], "Max");