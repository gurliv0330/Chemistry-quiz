const chemistryQuestions = [
    {
        prompt: "Which gas is evolved when hydrochloric acid reacts with zinc granules?",
        choices: ["Hydrogen", "Oxygen", "Carbon Dioxide", "Nitrogen"],
        correctIndex: 0,
        explanation: "When hydrochloric acid reacts with zinc, hydrogen gas is evolved as a result of the reaction with a pop sound."

    },

    {
        prompt: "What is the chemical formula of plaster of paris?",
        choices: ["CaSO4·2H2O", "CaSO4·0.5H2O", "CaCO3", "Ca(OH)2"],
        correctIndex: 1,
        explanation: "Plaster of Paris is chemically known as calcium sulfate hemihydrate, with the formula CaSO4·0.5H2O."
    },

    {
        prompt: "Which functional group is present in ethanoic acid? (CH3COOH)",
        choices: ["Hydroxyl group", "Carboxyl group", "Amino group", "Carbonyl group"],
        correctIndex: 1,
        explanation: "Ethanoic acid contains the carboxyl functional group (-COOH), which is characteristic of carboxylic acids."

    },
]

let questionIndex = 0;
let score = 0;
let wrongCount = 0;


const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startButton = document.getElementById("start-btn");
const questionCounter = document.getElementById("status");
const questionHeading = document.getElementById("question-text");
const choiceContainer = document.getElementById("choices");
const noteDisplay = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score-display");

startButton.addEventListener("click", () => {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    loadQuestion();
});

function resetQuestionView() {
    choiceContainer.innerHTML = "";
    noteDisplay.textContent = "";
    nextButton.disabled = true;
}

function loadQuestion() {
    resetQuestionView();

    const currentQuestion = chemistryQuestions[questionIndex];
    questionHeading.textContent = currentQuestion.prompt;
    questionCounter.textContent = `Question ${questionIndex + 1} of ${chemistryQuestions.length}`;

    currentQuestion.choices.forEach((choiceText, choiceIdx) => {
    const optionBtn = document.createElement("button");
    optionBtn.type = "button";
    optionBtn.className = "choice-btn";
    optionBtn.textContent = choiceText;
    optionBtn.addEventListener("click", () => handleChoiceClick(choiceIdx, optionBtn));
    choiceContainer.appendChild(optionBtn);
  });
}

function handleChoiceClick(selectedIndex, button) {
    const currentQuestion = chemistryQuestions[questionIndex];
    const allButtons = choiceContainer.querySelectorAll("button");

    allButtons.forEach((btn) => {
        btn.disabled = true;
    });

    if (selectedIndex === currentQuestion.correctIndex) {
        score += 1;
        button.classList.add("correct");
        noteDisplay.textContent = `Correct! ${currentQuestion.explanation}`;
    } else {
        wrongCount += 1;
        // Highlight the wrong choice the user clicked
        button.classList.add("wrong");
        // Highlight the actual right choice so they see the answer
        allButtons[currentQuestion.correctIndex].classList.add("correct");
        noteDisplay.textContent = `Incorrect. ${currentQuestion.explanation}`;
    }

    scoreDisplay.textContent = `Right: ${score} | Wrong: ${wrongCount}`;
    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    questionIndex += 1;
    scoreDisplay.textContent = `Right: ${score} | Wrong: ${wrongCount}`;

    if (questionIndex < chemistryQuestions.length) {
        loadQuestion();
    } else {
        questionCounter.textContent = "Quiz Completed!";
        questionHeading.textContent = `Your final score is ${score} out of ${chemistryQuestions.length}.`;
        choiceContainer.innerHTML = "";
        noteDisplay.textContent = "";
        nextButton.disabled = false;
        nextButton.textContent = "Restart Quiz";    
        nextButton.onclick = () => location.reload();

    }
});
