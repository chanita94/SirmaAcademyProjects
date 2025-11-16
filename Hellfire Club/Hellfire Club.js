function hellfireDecision(votes) {
    let yes = 0; 
    let no = 0;
    let abstain = 0;

    for (let vote of votes) {
        if (vote === "Yes") 
        {
          yes++;
        }
        else if (vote === "No") 
        {
          no++;
        }
        else if (vote === "Abstain") 
        {
          abstain++;
        }
    }

    if (yes > no && yes > abstain) 
    {
      return "Yes";
    }
    else if (no > yes && no > abstain) 
    {
      return "No";
    }
    else if (abstain > yes && abstain > no) 
    {
      return "Abstain";
    }
    else
    {
      return "Tie";
    }
}
console.log(hellfireDecision(["Abstain", "Yes", "Yes"]))