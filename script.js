'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  //获取guess的输入值  并转换成数字格式
  console.log();

  //若输入值为空  将会返回假值 0 相当于布尔值false

  if (!guess) {
    // document.querySelector('.message').textContent = '🫥 No number!';
    displayMessage('🫥 No number!');
  }
  //正确的数字
  else if (guess === secretNumber) {
    // document.querySelector('.message').textContent = '🤙 Correct number!';
    displayMessage('🤙 Correct number!');
    //设置答案正确时 界面的样式 更改css
    document.querySelector('.number').textContent = guess;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
    //错误的数字
  } else if (guess !== secretNumber) {
    if (score > 1) {
      // document.querySelector('.message').textContent =
      //   guess > secretNumber ? '🥵 Too high!' : '🥶 Too low!';
      score--;
      displayMessage(guess > secretNumber ? '🥵 Too high!' : '🥶 Too low!');
      document.querySelector('.score').textContent = score;
    } else {
      // document.querySelector('.message').textContent = '♾️ You lost the game!';
      displayMessage('♾️ You lost the game!');
      document.querySelector('.score').textContent = 0;
    }
  }
  // } else {
  //   if (score > 1) {
  //     document.querySelector('.message').textContent = ;
  //     score--;
  //     document.querySelector('.score').textContent = score;
  // else {
  //   document.querySelector('.message').textContent = '♾️ You lost the game!';
  //   document.querySelector('.score').textContent = 0;
  // }
  // }
});

document.querySelector('.again').addEventListener('click', function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});
