let emojis = 0;
let emojiRNG = document.getElementById("emojiRNG");
let emojiList = [
    "😊", "😂", "🤣", "😎", "😍",
    "🥳", "🤔", "😴", "😭", "😈",
    "👻", "💀", "🤖", "👽", "🎃",
    "🐶", "🐱", "🐸", "🐼", "🦊",
    "🦁", "🐵", "🐧", "🦄", "🐢",
    "🍕", "🍔", "🍟", "🌮", "🍩",
    "🍉", "🍓", "🍌", "🍍", "🍪",
    "⚽", "🏀", "🎮", "🎯", "🎲",
    "🎸", "🎧", "🎹", "🚀", "🚗",
    "✈️", "🚁", "🏎️", "🚂", "🚲",
    "🔥", "💧", "⭐", "🌈", "⚡",
    "🌙", "☀️", "🌍", "🌸", "🍀",
    "💎", "💰", "💵", "❤️", "💜",
    "💙", "💚", "🖤", "💯", "✨",
    "👑", "🎉", "🎁", "🏆", "🔑",
    "📱", "💻", "⌨️", "🖱️", "📷"
];
let specialRolls = 0
let numberList = [];

// lastFromArray.innerHTML = favs[emojiList.length - 1];

document.getElementById("emojiButton").addEventListener("click", function() {
let randomNumber = Math.floor(
    -Math.log(1 - Math.random()) * 10) + 1;

randomNumber = Math.min(randomNumber, 10000);


document.getElementById("test").innerHTML = randomNumber
 if (randomNumber <=10) {
    emojiRNG.innerHTML = emojiList[0];
 } else if (randomNumber <=20){
    emojiRNG.innerHTML = emojiList[1];
 } else if (randomNumber <=30) {
    emojiRNG.innerHTML = emojiList[2];
 } else if (randomNumber <=30) {
emojiRNG.innerHTML = emojiList[3];
 } else if (randomNumber <=40) {
emojiRNG.innerHTML = emojiList[4];
 } else if (randomNumber <=50) {
emojiRNG.innerHTML = emojiList[5];
 } else if (randomNumber <=60) {
emojiRNG.innerHTML = emojiList[6];
 } else if (randomNumber <=70) {
emojiRNG.innerHTML = emojiList[7];
 } else if (randomNumber <=80) {
emojiRNG.innerHTML = emojiList[8];
 } else if (randomNumber <=90) {
emojiRNG.innerHTML = emojiList[9];
 } else if (randomNumber <=100) {
emojiRNG.innerHTML = emojiList[10];
 }


 emojis++
 document.getElementById("emojiCounter").innerHTML = emojis
 numberList.push(randomNumber);
document.getElementById("lijstje").innerHTML = numberList.join(", ");

if (emojis % 10 === 0) {
 specialRolls++
} else {

}

document.getElementById("specialRoll").textContent = specialRolls
})

// document.getElementById("specialklikker").addEventListener("click", function() {
//     specialrolls--
//     let randomNumber = Math.floor(
//     -Math.log(1 - Math.random()) * 100) + 1;

// randomNumber = Math.min(randomNumber, 10000);


// document.getElementById("test").innerHTML = randomNumber
//  if (randomNumber <=10) {
//     emojiRNG.innerHTML = emojiList[0];
//  } else if (randomNumber <=20){
//     emojiRNG.innerHTML = emojiList[1];
//  } else if (randomNumber <=30) {
//     emojiRNG.innerHTML = emojiList[2];
//  } else if (randomNumber <=30) {
// emojiRNG.innerHTML = emojiList[3];
//  } else if (randomNumber <=40) {
// emojiRNG.innerHTML = emojiList[4];
//  } else if (randomNumber <=50) {
// emojiRNG.innerHTML = emojiList[5];
//  } else if (randomNumber <=60) {
// emojiRNG.innerHTML = emojiList[6];
//  } else if (randomNumber <=70) {
// emojiRNG.innerHTML = emojiList[7];
//  } else if (randomNumber <=80) {
// emojiRNG.innerHTML = emojiList[8];
//  } else if (randomNumber <=90) {
// emojiRNG.innerHTML = emojiList[9];
//  } else if (randomNumber <=100) {
// emojiRNG.innerHTML = emojiList[10];
//  }


//  emojis++
//  document.getElementById("emojiCounter").innerHTML = emojis
//  numberList.push(randomNumber);
// document.getElementById("lijstje").innerHTML = numberList.join(", ");

// if (emojis % 10 === 0) {
//  specialRolls++
// } else {

// }

// document.getElementById("specialRoll").textContent = specialRolls
// })

