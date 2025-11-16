//5, 2, 3 дава 21
//n е 5
//n + m е 7 
//n + 2m е 9
//5+7+9 прави 21
function growth(n, m, h) {
    let total = 0;
    for (let i =0;i<h;i++)
    {
        total += n + m * i;
    }
    return total;
}


console.log(growth(5, 2, 3));  // 21
console.log(growth(7, 1, 2));  // 15
console.log(growth(10, -1, 1)); // 10
console.log(growth(8, -2, 3));  // 18