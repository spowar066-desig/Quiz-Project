let questionbook=[
    {
        id:"ga-1",
        question:"what is the full form of dom?",
        option:["document oriented model",
            "document object machinsm",
            "desi object model",
            "document object model"],
    currectAnswer:"document object model"
     },
       {
        id:"ga-2",
        question:"what is the full form of bom?",
        option:["book oriented model",
            " browser object machinsm",
            "book object model",
            "browser object model"],
    currectAnswer:"browser object model"
     },
       {
        id:"ga-1",
        question:"what is the full form of js?",
        option:[" just secure",
            "just in second",
            "javascript",
            "javascope"],
    currectAnswer:"javascript"
     }
];
let questionelement=document.getElementById("question")
let optionelement=document.getElementById("option")
let scoreelement=document.getElementById("score")
let skipelement=document.getElementById("btnskip")

let score=0;
let currentquestion=0;


function showquestion(){
    skip();
    let {question,option,currectAnswer}=questionbook[currentquestion];
    questionelement.textContent=question;

option.map((opt)=>{
    let btn=document.createElement("button")
    btn.setAttribute("id","btn")
    btn.textContent=opt;
    optionelement.append(btn)

    scoreelement.textContent=`score:${score}/${questionbook.length}`;
    btn.addEventListener("click",()=>{
        if (opt== currectAnswer){
            score += 1;
            btn.style.backgroundColor="green"
        }else{
            btn.style.backgroundColor="red"
            score -= 0.25;
        }
        console.log(score)
        setTimeout(()=>{
        nextquestion();
        },500)

    })


})

}
showquestion()

function nextquestion(){
     document.getElementById("skipbtn").style.display="none"
    currentquestion++;
    optionelement.textContent="";
    if(currentquestion==questionbook.length){
        questionelement.textContent="quiz completed"
          scoreelement.textContent=`score:${score}/${questionbook.length}`;
    }else{
        showquestion()
    }


}
function skip(){
     if(currentquestion < questionbook.length-1){
    let skip=document.createElement("button")
    skip.setAttribute("id","skipbtn")

    skip.textContent="skip"
    skipelement.append(skip)

    skip.addEventListener("click",()=>{

        nextquestion();
        document.getElementById("skipbtn").style.display="none"


    })
}
}