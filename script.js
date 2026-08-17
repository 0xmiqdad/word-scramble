const wordText = document.querySelector(".word");
const hintText = document.querySelector(".hint span");
const timeText = document.querySelector(".time b");
const inputField = document.querySelector(".input");
const refreshBtn = document.querySelector(".refresh");
const checkwordBtn = document.querySelector(".checkword");

let correctWord, timer;

const initTimer = (maxTime) => {
  clearInterval(timer);
  timeText.innerText = maxTime;
  timer = setInterval(() => {
    if (maxTime > 0) {
      maxTime--;
      return (timeText.innerText = maxTime);
    }
    clearInterval(timer);
    alert(`Time up! ${correctWord.toUpperCase()} was the correct word`);
  }, 1000);
};

const initGame = () => {
  initTimer(30);
  let randomObj = words[Math.floor(Math.random() * words.length)];
  let wordArray = randomObj.word.split("");
  for (let i = wordArray.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [wordArray[i], wordArray[j]] = [wordArray[j], wordArray[i]];
  }
  wordText.innerText = wordArray.join("");
  hintText.innerText = randomObj.hint;
  correctWord = randomObj.word.toLowerCase();
  inputField.value = "";
  inputField.setAttribute("maxlength", correctWord.length);
};

initGame();

const checkWord = () => {
  let userWord = inputField.value.toLowerCase();

  if (!userWord) return alert("Please enter a word");

  if (userWord !== correctWord)
    return alert(`Omo... ${userWord} is not the correct word`);

  alert(`Congrats! ${userWord.toUpperCase()} is the correct word`);
};

refreshBtn.addEventListener("click", initGame);
checkwordBtn.addEventListener("click", checkWord);
