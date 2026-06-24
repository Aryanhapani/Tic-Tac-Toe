let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector(".new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector(".msg");

// console.log(msgcontainer,msg);


let count=0;
let turn0=true;

let winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,6],
    [2,4,6],
    [3,4,5],
    [6,7,8],
    
]



// console.log(winpattern);

let rsetgame=()=>{
    turn0=true;
    count=0;
    anabled();
    msgcontainer.classList.add("hide");

}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
      //  console.log("hello bro");
      
      
      
      // console.log(count);
      
      
      if(turn0){
          box.innerHTML="O";
          turn0=false;
        }else{
            box.innerHTML="X";
            turn0=true;
        }
        
        box.disabled=true;
        count=count+1;


        let iswinner=checkwinner();
        if(count == 9 && !iswinner){
            gamedraw();
        }

        
        //console.log(count);
    })


})

let gamedraw=()=>{
    msg.innerText=`no winnner`;
    msgcontainer.classList.remove("hide");
    disabled();
}



let disabled=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

let anabled=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerHTML="";
    }
}


let showwinner=(winner)=>{

    
    
    
    msg.innerText=`congratulations your winner is player ${winner}`;
    msgcontainer.classList.remove("hide");
    disabled();
    
}


let checkwinner=(count)=>{
    
    for(let pattern of winpattern){
       // console.log(boxes[pattern[0]].innerHTML,boxes[pattern[1]].innerHTML,boxes[pattern[2]].innerHTML);

       let pos1val=boxes[pattern[0]].innerHTML;
       let pos2val=boxes[pattern[1]].innerHTML;
       let pos3val=boxes[pattern[2]].innerHTML;
        
       //console.log(pos1val,pos2val,pos3val);

       if(pos1val != "" && pos2val != "" && pos3val != ""){

        if(pos1val === pos2val && pos2val === pos3val){
            if(count == 9){
               //console.log("no winner");
               msg.innerText=`no winner game was tie`
               msgcontainer.classList.remove("hide");
               
            }else{

                showwinner(pos1val,count);
            }
            // console.log(pos1val,count);
           
            
            
            
        }
       }
       
    }
}

resetbtn.addEventListener("click",rsetgame);
newgamebtn.addEventListener("click",rsetgame);