
let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
let msg_container=document.querySelector(".msg-container");
let user_score=document.querySelector("#user_score");
let comp_score=document.querySelector("#comp_score");
let userScore=0;
let compScore=0;
choices.forEach(choice =>
{
   //  console.log(choice);
   choice.addEventListener("click",()=>
   {
       const user_choice=choice.getAttribute("id");
     //  console.log("choise was clicked",user_id);
       playGame(user_choice);
   })
});

const playGame=(user_choice)=>
{
    // Math.random();
     let option=["rock","paper","scissors"];
     let comp_choice=option[Math.floor(Math.random()*3)]; // 0,1,2 asbe sathe round value
    // console.log(comp_choice);

    if(user_choice===comp_choice)
    {
       msg.innerText=`Game was draw.Paly Again`;
       msg.style.backgroundColor="black";
    }
    else 
    {
         let userwin=true;

         if(user_choice==="rock")
         {
             //paper,,scissors
             userwin =comp_choice==="paper" ?   false:true; 
         }
         else if(user_choice==="paper")
         {
            //rock,scissors
            userwin =comp_choice==="scissors" ? false:true;
         }
        else 
        {
            //rock, papper
            userwin =comp_choice==="rock" ?  false:true;
        }
        
        showWinner(userwin,user_choice,comp_choice);
    }
}


const showWinner=(userwin,user_choice,comp_choice)=>
{
   if(userwin)
   {
      userScore++;
      user_score.innerText=userScore;
      let youWin=`YouWin! Your ${user_choice} beats ${comp_choice}`;
      msg.innerText=youWin;
      msg.style.backgroundColor="green";
   }
   else
   {
      compScore++;
      comp_score.innerText=compScore;
      let compWin=`CompWin! ${comp_choice} beats your${user_choice}`;
      msg.innerText=compWin;
      msg.style.backgroundColor="red";
   }
}