
function checkAnswer() {

    var response = document.getElementById("answer");
    var answer = response.value;
    var correctAnswer = 32;
    var x = document.getElementById("result");
    if (answer == correctAnswer) {
        x.innerHTML = "恭喜你! 回答正确!";
    }
    else {
        x.innerHTML = "很遗憾回答错误! 再尝试一次吧!";
    }

}