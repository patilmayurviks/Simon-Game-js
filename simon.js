let gameseq=[];
let userseq=[];
let butns=["red","green","orange","yellow"];

let started=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    
if(started==false){
        console.log("game is start");
        started=true;
        levelup();

    }
})
function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){ 
        btn.classList.remove("flash")},500)
    
    
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){ 
        btn.classList.remove("userflash")},500)
    
    
}
function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randomIn=Math.floor(Math.random()*3);
    let randomcolor=butns[randomIn];
    let randombtn=document.querySelector(`.${randomcolor}`);
    gameseq.push(randomcolor);
    console.log(gameseq);

    btnflash(randombtn);
}
function checkAns(idx){
    //console.log("current level",level);
    //let idx=level-1;
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
            //levelup();
        }
    }else{
        h2.innerHTML=`game over! Your Score is<b>${level*100}</b><br> press any key to start`
        reset();
    }
}

function btnPress(){
    let btn=this;
    userflash(btn);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);

    checkAns(userseq.length-1);

}
let allbtns=document.querySelectorAll(".box");
for(btn of allbtns){
    btn.addEventListener("click",btnPress)
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}