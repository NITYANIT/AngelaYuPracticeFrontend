// alert("Working!");
// var myint1= Math.floor(Math.random() * 6)+1;
// console.log(myint1);
// if(myint1==1)
// {
//     console.log("player1 thrown a dice");
//     document.querySelector(".img1").src="dice1.png";
    
// }
// else if(myint1==2){
//     console.log("player1 thrown a dice");
//     document.querySelector(".img1").src="dice2.png";
// }
// else if(myint1==3){
//     console.log("player1 thrown a dice");
//     document.querySelector(".img1").src="dice3.png";
// }
// else if(myint1==4){
//     console.log("player1 thrown a dice");
//     document.querySelector(".img1").src="dice4.png";
// }
// else if(myint1==5){
//     console.log("player1 thrown a dice");
//     document.querySelector(".img1").src="dice5.png";
// }
// else {
//     console.log("player1 thrown a dice");
//     document.querySelector(".img1").src="dice6.png";
// }
// var myint2= Math.floor(Math.random() * 6)+1;
// console.log(myint2);
// if(myint2==1)
// {
//     console.log("player2 thrown a dice");
//     document.querySelector(".img2").src="dice1.png";
    
// }
// else if(myint2==2){
//     console.log("player2 thrown a dice");
//     document.querySelector(".img2").src="dice2.png";
// }
// else if(myint2==3){
//     console.log("player2 thrown a dice");
//     document.querySelector(".img2").src="dice3.png";
// }
// else if(myint2==4){
//     console.log("player2 thrown a dice");
//     document.querySelector(".img2").src="dice4.png";
// }
// else if(myint2==5){
//     console.log("player2 thrown a dice");
//     document.querySelector(".img2").src="dice5.png";
// }
// else {
//     console.log("player2 thrown a dice");
//     document.querySelector(".img2").src="dice6.png";
// }
// //conclude
// if(myint1>myint2)
// {
//   document.getElementsByTagName("h1")[0].innerHTML="Player1 Wins!";
//   console.log("Player 1 wins!"+myint1);
// }
// else if(myint1<myint2)
// {
//     document.getElementsByTagName("h1")[0].innerHTML="Player2 Wins!";  
//     console.log("Player 2 wins!"+myint2);
// }
// else{
//     document.getElementsByTagName("h1")[0].innerHTML="Draw!";
//     console.log("Tie");
// }

alert("Working!");
var randomnumber1=Math.floor(Math.random()*6)+1;
var ImageSource1="dice"+randomnumber1+".png";
image1=document.querySelectorAll("img")[0];
image1.setAttribute("src",ImageSource1);

var randomnumber2=Math.floor(Math.random()*6)+1;
var ImageSource2="dice"+randomnumber2+".png";
image2=document.querySelectorAll("img")[1];
image2.setAttribute("src",ImageSource2);

if(randomnumber1>randomnumber2)
{
    document.querySelector("h1").innerHTML="Player1 Wins!";
}

else if(randomnumber1<randomnumber2)
    {
        document.querySelector("h1").innerHTML="Player2 Wins!";
    }
else{
        document.querySelector("h1").innerHTML="Draw!";
    }
    
    
