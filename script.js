let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#reset");
let message = document.querySelector(".msg");
//let hide = document.querySelector(".hide"); optional 
let currentplayer = "O";
let count = 0;
let winner = false;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [1,4,7],
    [2,5,8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(currentplayer==="X")
        {
            box.innerText = "X";
            //box.style.color = "red";
            box.classList.add("x");
            currentplayer = "O";
            box.disabled = true;
            count++;
        }
        else{
            box.innerText = "O";
            //box.style.color = "blue";
            box.classList.add("o");
            currentplayer = "X";
            box.disabled = true;
            count++;
        }
        checkwinner();
    });
});

const showwinner = (pos1) =>{
    message.innerText = "Congratulations! Winner is : " + pos1;
    message.classList.remove("hide");
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const showdraw = () =>
{
    if(winner == false && count == 9)
    {
        message.innerText = "Nice Attempt! but it is a draw reset to play again";
        message.classList.remove("hide"); // same name as in css file hide 
    }
}

const checkwinner = () =>
{
    for(let i of winPatterns)
    {
        let pos1 = boxes[i[0]].innerText;
        let pos2 = boxes[i[1]].innerText;
        let pos3 = boxes[i[2]].innerText;

        if(pos1 !="" && pos1 === pos2 && pos2 === pos3)
        {
            console.log("Winner is :" + pos1);
            winner = true;
            showwinner(pos1);
            break;
        }
    }
    if(winner == false)
    {
        showdraw();
    }
};

const boxenabled = () =>
{
    boxes.forEach((box) =>
        {
            box.disabled = false;
            box.innerText = "";
        }
)
}

const resetgame = () =>
{
    currentplayer = "O";
    boxenabled();
    message.classList.add("hide");
}

resetbutton.addEventListener("click",resetgame);
//click c should be in lower case 

