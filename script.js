const chemistryQuestions = [
    // quetion 1
    {
        prompt: "Which gas is evolved when hydrochloric acid reacts with zinc granules?",
        choices: ["Hydrogen", "Oxygen", "Carbon Dioxide", "Nitrogen"],
        correctIndex: 0,
        explanation: "When hydrochloric acid reacts with zinc, hydrogen gas is evolved as a result of the reaction with a pop sound."

    },

    // question 2
    {
        prompt: "What is the chemical formula of plaster of paris?",
        choices: ["CaSO4·2H2O", "CaSO4·0.5H2O", "CaCO3", "Ca(OH)2"],
        correctIndex: 1,
        explanation: "Plaster of Paris is chemically known as calcium sulfate hemihydrate, with the formula CaSO4·0.5H2O."
    },

    //question 3
    {
        prompt: "Which functional group is present in ethanoic acid? (CH3COOH)",
        choices: ["Hydroxyl group", "Carboxyl group", "Amino group", "Carbonyl group"],
        correctIndex: 1,
        explanation: "Ethanoic acid contains the carboxyl functional group (-COOH), which is characteristic of carboxylic acids."

    },
    // ques 4
    {
        prompt: "Which of the following is an example of a redox reaction?",
        choices: ["NaOH + HCl -> NaCl + H20", "Fe + CuSO4 -> FeSO4 + Cu", "AgNO3 + NaCl -> AgCl + NaNO3", "H2SO4 + NaOH -> Na2SO4 + H2O"],
        correctIndex: 1,
        explanation: "The reaction between iron (Fe) and copper sulfate (CuSO4) is a redox reaction, where iron is oxidized to Fe2+ and copper is reduced to Cu."

    },

    // ques 5
    {
        prompt: "What type of reaction is represented by the equation: 2AgBr -> 2Ag + Br2?",
        choices: ["Combination reaction", "Decomposition reaction", "Displacement reaction", "Double displacement reaction"],
        correctIndex: 1,
        explanation: "The given equation represents a decomposition reaction, where silver bromide (AgBr) breaks down into silver (Ag) and bromine (Br2)."

    },
    // 6
    {
        prompt: "In the reaction: Zn + CuSO4 -> ZnSO4 + Cu, which element is oxidized and which is reduced?",
        choices: ["Zn is oxidized, Cu is reduced", "Cu is oxidized, Zn is reduced", "Both Zn and Cu are oxidized", "Both Zn and Cu are reduced"],
        correctIndex: 0,
        explanation: "In this reaction, zinc (Zn) loses electrons and is oxidized to Zn2+, while copper (Cu2+) gains electrons and is reduced to Cu."
    },
    
    // question 7
    {
        prompt: "Identify the product formed when calcium hydroxide reacts with carbon dioxide:",
        choices: ["Calcium carbonate and water", "Calcium oxide and water", "Calcium sulfate and water", "Calcium chloride and water"],
        correctIndex: 0,
        explanation: "When calcium hydroxide (Ca(OH)2) reacts with carbon dioxide (CO2), it forms calcium carbonate (CaCO3) and water (H2O)."
    },

    // question 8
    {
        prompt: "Which of the following is a balanced chemical equation?",
        choices: ["Na + O2 -> Na20", "4Na + O2 -> 2Na2O", "2Na + O2 -> Na2O", "Na + O2 -> NaO"],
        correctIndex: 1,
        explanation: "The balanced chemical equation is 4Na + O2 -> 2Na2O, where the number of atoms of each element is equal on both sides of the equation."
    },

    // question 9
    {
        prompt: "The pH of a solution changes from 5 to 3. What is the change of H+ ion concentration in the solution?",
        choices: ["Increased by 10 times", "Increased by 100 times", "Decreased by 10 times", "Decreased by 100 times"],
        correctIndex: 1,
        explanation: "A decrease in pH from 5 to 3 indicates an increase in H+ ion concentration by a factor of 100, as pH is a logarithmic scale."
    },


    // question 10
    {
        prompt: "Which gas is evolved when dilute hdrochloric acid reacts with zinc?",
        choices: ["Hydrogen", "Oxygen", "Carbon Dioxide", "Nitrogen"],
        correctIndex: 0,
        explanation: "When dilute hydrochloric acid reacts with zinc, hydrogen gas is evolved as a result of the reaction."
    },


    // question 11
    {
        prompt: "A solution turns blue litmus paper red. What is the nature of the solution?",
        choices: ["Acidic", "Basic", "Neutral", "Amphoteric"],
        correctIndex: 0,
        explanation: "A solution that turns blue litmus paper red is acidic in nature, indicating the presence of hydrogen ions (H+)."
    },


    // question 12
    {
        prompt: "Which salt is formed sodium hydroxide reacts with hydrochloric acid?",
        choices: ["Sodium chloride", "Sodium sulfate", "Sodium carbonate", "Sodium nitrate"],
        correctIndex: 0,
        explanation: "When sodium hydroxide (NaOH) reacts with hydrochloric acid (HCl), it forms sodium chloride (NaCl) and water (H2O)."
    },


    // question 13
    {
        prompt: "Which of the following is a strong acid?",
        choices: ["Hydrochloric acid (HCl)", "Acetic acid (CH3COOH)", "Citric acid (C6H8O7)", "Formic acid (HCOOH)"],
        correctIndex: 0,
        explanation: "Hydrochloric acid (HCl) is a strong acid, meaning it completely dissociates in water to release hydrogen ions (H+)."

    },

    // question 14
    {
        prompt: "Which of the following is a weak base?",
        choices: ["Sodium hydroxide (NaOH)", "Ammonia (NH3)", "Potassium hydroxide (KOH)", "Calcium hydroxide (Ca(OH)2)"],
        correctIndex: 1,
        explanation: "Ammonia (NH3) is a weak base, as it only partially reacts with water to produce hydroxide ions (OH-)."

    },


    // question 15
    {
        prompt: "Which metal is extracted from bauxite ore?",
        choices: ["Aluminum", "Iron", "Copper", "Zinc"],
        correctIndex: 0,
        explanation: "Aluminum is extracted from bauxite ore through the Bayer process, which involves refining bauxite to obtain alumina (Al2O3) and then electrolytically reducing it to produce aluminum metal."
    },

    // question 16
    {
        prompt: "Which of the following is a strong base?",
        choices: ["NH4OH", "Ca(OH)2", "NaOH", "Mg(OH)2"],
        correctIndex: 2,
        explanation: "Sodium hydroxide (NaOH) is a strong base, meaning it completely dissociates in water to release hydroxide ions (OH-)."
    },

    // question 17
    {
        prompt: "Which of the following is the most reactive metal?",
        choices: ["Sodium", "Calcium", "Potassium", "Magnesium"],
        correctIndex: 2,
        explanation: "Potassium is the most reactive metal among the options provided, as it readily reacts with water and oxygen due to its low ionization energy."
    },

    // question 18
    {
       prompt: "What is the anode in the electrolytic refining of copper?",
       choices: ["Pure copper", "Impure copper", "Graphite rod", "Platinum electrode"],
       correctIndex: 1,
       explanation: "In the electrolytic refining of copper, the anode is made of impure copper, which dissolves into the electrolyte solution and deposits pure copper onto the cathode."
    },

    // question 19
    {
        prompt: "Which non-metal is used in the manufacture of ammonia (NH3)?",
        choices: ["Nitrogen", "Sulphur", "Phosphorus", "Carbon"],
        correctIndex: 0,
        explanation: "Nitrogen is a key non-metal used in the manufacture of ammonia (NH3) through the Haber process, where nitrogen gas (N2) reacts with hydrogen gas (H2) under high pressure and temperature in the presence of a catalyst."

    },

    // 20
    {
        prompt: "Which metal does not react with water at all?",
        choices: ["Sodium", "Calcium", "Copper", "Potassium"],
        correctIndex: 2,
        explanation: "Copper does not react with water at all under normal conditions, as it is a relatively unreactive metal compared to sodium, calcium, and potassium."
    },


    //21
    {
        prompt: "Which of the following compounds has the general formula CnH2n?",
        choices: ["Alkanes", "Alkenes", "Alkynes", "Alcohol"],
        correctIndex: 1,
        explanation: "Alkenes have the general formula CnH2n, where n is the number of carbon atoms in the molecule."
    },

    //22
    {
        prompt: "Which catalyst is used during the hydrogenation of oils?",
        choices: ["Copper", "Platinum", "Palladium", "Nickel"],
        correctIndex: 3,
        explanation: "Platinum is used as a catalyst during the hydrogenation of oils, where it facilitates the addition of hydrogen to unsaturated fats."
    },

    //23
    {
        prompt: "What happens when ethanol reacts with sodium metal?",
        choices: ["Sodium hydroxide is formed", "Hydrogen gas is released", "Sodium ethoxide is formed", "Both B and C"],
        correctIndex: 3,
        explanation: "When ethanol reacts with sodium metal, hydrogen gas is released and sodium ethoxide (C2H5ONa) is formed as a result of the reaction."
    },

    //24
    {
        prompt: "Which of the following functional groups is present in acetic acid?",
        choices: ["-OH", "-COOH", "-COO-", "-CHO"],
        correctIndex: 1,
        explanation: "Acetic acid contains the -COOH functional group, which is characteristic of carboxylic acids."
    },

    //25
    {
        prompt: "How many covalent bonds are present in ethyne?",
        choices: ["3", "5", "7", "9"],
        correctIndex: 1,
        explanation: "Ethyne (C2H2) has a triple bond between the two carbon atoms, resulting in a total of 5 covalent bonds (3 from the triple bond and 1 from each C-H bond)."


    },

    //26

    {
        prompt: "Who proposed the modern periodic law?",
        choices: ["Mendeleev", "Moseley", "Dobdereiner", "Newlands"],
        correctIndex: 1,
        explanation: "Moseley proposed the modern periodic law, which states that the properties of elements are a periodic function of their atomic numbers."
    },

    //27
    {
        prompt: "Which of the following elements belongs to group 2 in periodic table?",
        choices: ["Calcium", "Sodium", "Aluminum", "Chlorine"],
        correctIndex: 0,
        explanation: "Calcium (Ca) belongs to group 2 in the periodic table, which is also known as the alkaline earth metals."
    },

    //28

    {
        prompt: "Elements in the same group of the periodic table have similar chemical properties because they:",
        choices: ["Have the same atomic", "Same number of valence electrons", "Same physical properties", "None of these"],
        correctIndex: 1,
        explanation: "Elements in the same group of the periodic table have similar chemical properties because they have the same number of valence electrons, which determines their chemical reactivity."
    },

    //29
    {
        prompt: "What happens to the atomic radius as we move from left to right in period?",
        choices: ["Increases", "Decreases", "Remains the same", "None of these"],
        correctIndex: 1,
        explanation: "As we move from left to right in a period, the atomic radius decreases due to the increase in effective nuclear charge, which pulls the electrons closer to the nucleus."
    },

    //30
    {
        prompt: "Which of the following is the most electronegative element?",
        choices: ["Fluorine", "Oxygen", "Chlorine", "Nitrogen"],
        correctIndex: 0,
        explanation: "Fluorine is the most electronegative element, meaning it has the highest tendency to attract electrons towards itself in a chemical bond."
    },

    // 31
    {
        prompt: "Which of the following metals reacts with cold water?",
        choices: ["Aluminum", "Calcium", "Sodium", "Copper"],
        correctIndex: 2,
        explanation: "Sodium reacts with cold water to form sodium hydroxide and hydrogen gas, while aluminum, calcium, and copper do not react with cold water."

    },

    //32

    {
        prompt: "Which acid is used in car batteries?",
        choices: ["Sulfuric acid", "Hydrochloric acid", "Nitric acid", "Acetic acid"],
        correctIndex: 0,
        explanation: "Sulfuric acid (H2SO4) is used in car batteries as the electrolyte, which facilitates the flow of electric current between the battery's electrodes."
    },

    //33
    {
        prompt: "What is the pH value of a neutral solution?",
        choices: ["0", "7", "14", "1"],
        correctIndex: 1,
        explanation: "A neutral solution has a pH value of 7, indicating that the concentration of hydrogen ions (H+) is equal to the concentration of hydroxide ions (OH-)."
    },

    //34
    {
        prompt: "Which metal is obtained from cinnibar ore?",
        choices: ["Silver", "Gold", "Mercury", "Copper"],
        correctIndex: 2,
        explanation: "Mercury is obtained from cinnibar ore, which is the primary source of mercury in the industry."

    },

    //35
    {
        prompt: "What is the molecular formula of glucose?",
        choices: ["C6H12O6", "C12H22O11", "C2H5OH", "CH3COOH"],
        correctIndex: 0,
        explanation: "The molecular formula of glucose is C6H12O6, which indicates that it contains 6 carbon atoms, 12 hydrogen atoms, and 6 oxygen atoms."

    },

    //36
    {
        prompt: "What is the molecular formula of ethanol?",
        choices: ["C2H5OH", "C6H12O6", "CH3COOH", "C12H22O11"],
        correctIndex: 0,
        explanation: "The molecular formula of ethanol is C2H5OH, which indicates that it contains 2 carbon atoms, 6 hydrogen atoms, and 1 oxygen atom."
    },

    //37
    {
        prompt: "What is the molecular formula of acetic acid?",
        choices: ["C2H4O2", "C6H12O6", "C2H5OH", "C12H22O11"],
        correctIndex: 0,
        explanation: "The molecular formula of acetic acid is C2H4O2, which indicates that it contains 2 carbon atoms, 4 hydrogen atoms, and 2 oxygen atoms."

    },


    //38
    {
        prompt: "Which type of bonding is present in diamond?",
        choices: ["Ionic bonding", "Covalent bonding", "Metallic bonding", "Hydrogen bonding"],
        correctIndex: 1,
        explanation: "Diamond exhibits covalent bonding, where each carbon atom is bonded to four other carbon atoms in a tetrahedral structure, resulting in a strong and rigid lattice."

    },

    //39
    {
        prompt: "What is the IUPAC name of CH3-CH=CH2?",
        choices: ["Propane", "Propene", "Propyne", "Butene"],
        correctIndex: 1,
        explanation: "The IUPAC name of CH3-CH=CH2 is Propene, which indicates that it is an alkene with three carbon atoms and a double bond between the second and third carbon atoms."
    },

    //40
    {
        prompt: "Which of the following compounds is saturated?",
        choices: ["C2H4", "CH4", "C2H2", "C3H4"],
        correctIndex: 1,
        explanation: "C2H6 (ethane) is a saturated hydrocarbon, meaning it contains only single bonds between carbon atoms and has the maximum number of hydrogen atoms bonded to the carbon skeleton."
    },

    //41

    {
        prompt: "Which gas is evolved during the reaction of acetic acid with baking soda?",
        choices: ["Carbon dioxide", "Oxygen", "Hydrogen", "Nitrogen"],
        correctIndex: 0,
        explanation: "When acetic acid (CH3COOH) reacts with baking soda (sodium bicarbonate, NaHCO3), carbon dioxide (CO2) gas is evolved as a result of the reaction."    

    },

    //42
    {
        prompt: "Which of the following forms an amphoteric oxide?",
        choices: ["Sodium", "Aluminum", "Calcium", "Magnesium"],
        correctIndex: 1,
        explanation: "Aluminum oxide (Al2O3) is an amphoteric oxide, meaning it can react with both acids and bases to form salts and water."
    },

    //43
    {
      prompt: "What is the product formed when methane burns in the presence of oxygen?",
      choices: ["Carbon dioxide and water", "Carbon monoxide and water", "Methanol and water", "Carbon and water"],
      correctIndex: 0,
      explanation: "When methane (CH4) burns in the presence of oxygen (O2), it undergoes complete combustion to form carbon dioxide (CO2) and water (H2O)."

    },

    //44
    {
        prompt: "Which process is used to refine petroleum?",
        choices: ["Fractional distillation", "Electrolysis", "Crystallization", "Filtration"],
        correctIndex: 0,
        explanation: "Fractional distillation is used to refine petroleum, separating its components based on their boiling points."
    },

    //45
    {
        prompt: "Which process is used to refine petroleum?",
        choices: ["Fractional distillation", "Electrolysis", "Crystallization", "Filtration"],
        correctIndex: 0,
        explanation: "Fractional distillation is used to refine petroleum, separating its components based on their boiling points."

    },

    //46
    {
        prompt: "Which alloy is used for making aircraft parts?",
        choices: ["Brass", "Duralumin", "Bronze", "Steel"],
        correctIndex: 1,
        explanation: "Duralumin is an alloy of aluminum, copper, manganese, and magnesium, known for its high strength-to-weight ratio, making it suitable for aircraft parts."
    },

    //47
    {
        prompt: "Which element has the electronic configuration 2, 8, 6?",
        choices: ["Oxygen", "Sulfur", "Chlorine", "Phosphorus"],
        correctIndex: 1,
        explanation: "Sulfur has the electronic configuration 2, 8, 6, indicating that it has 16 electrons distributed in its energy levels."
    },

    //48
    {
        prompt: "When a clean strip of magnesium ribbon is burnt in air, the ash formed is dissolved in water. What is the nature of this aqueous solution?",
        choices: ["Acidic", "Basic", "Neutral", "Amphoteric"],
        correctIndex: 1,
        explanation: "When magnesium burns in air, it forms magnesium oxide (MgO), which is a basic oxide. When dissolved in water, it forms magnesium hydroxide (Mg(OH)2), resulting in a basic aqueous solution."

    },

    //49
    {
        prompt: "Which of the following gases can be used for the storage of a fresh sample of an oil for a long time?",
        choices: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        correctIndex: 1,
        explanation: "Nitrogen is an inert gas that can be used to displacing oxygen in the container, preventing the oxidation of the oil and extending its shelf life."

    },

    //50
    {
        prompt: "A student drops a few pieces of marble (CaCO3) into dilute hydrochloric acid contained in a test tube. The evolved gas is passed through freshly prepared lime water. What change is observed in lime water?",
        choices: ["It turns milky", "It turns red", "It turns blue", "No change is observed"],
        correctIndex: 0,    
        explanation: "When marble (CaCO3) reacts with dilute hydrochloric acid (HCl), carbon dioxide (CO2) gas is evolved. When this gas is passed through lime water (Ca(OH)2), it reacts to form calcium carbonate (CaCO3), which turns the lime water milky."

    },

    //51
    {
        prompt: "An aqueous solution 'X' turns phenolphthalein solution pink. On the addition of an aqueous solution 'Y' to 'X', the pink colour disappears. Which of the following statements is true for solution 'Y'?",
        choices: ["'Y' is an acid", "'Y' is a base", "'Y' is neutral", "'Y' is amphoteric"],
        correctIndex: 0,
        explanation: "Phenolphthalein turns pink in basic solutions. When solution 'Y' is added to 'X', the pink color disappears, indicating that 'Y' is an acid that neutralizes the base in 'X'."
    },

    //52
    {
        prompt: "Which one of the following will turn red litmus paper blue?",
        choices: ["Vinegar", "Lemon juice", "Sodium hydroxide solution", "Carbon dioxide"],
        correctIndex: 2,
        explanation: "Sodium hydroxide (NaOH) is a strong base that will turn red litmus paper blue, indicating its basic nature."

    },

    //53
    {
        prompt: "Methyl orange is:",
        choices: ["Pink in acidic solution and yellow in a basic solution", "Yellow in an acidic solution and pink in a basic solution", "Colorless in an acidic solution and pink in a basic solution", "Pink in both acidic and basic solutions"],
        correctIndex: 0,
        explanation: "Methyl orange is a pH indicator that is pink in acidic solutions (pH < 3.1) and yellow in basic solutions (pH > 4.4)."
    },

    //54
    {
        prompt: "Lime Water is:",
        choices: ["CaO", "Ca(OH)2", "CaCO3", "CaSO4"],
        correctIndex: 1,
        explanation: "Lime water is a saturated solution of calcium hydroxide (Ca(OH)2) in water, which is used to test for the presence of carbon dioxide gas."

    },

    //55
    {
        prompt: "The nature of calcium phosphate in tooth enamel is:",
        choices: ["Acidic", "Basic", "Neutral", "Amphoteric"],
        correctIndex: 2,
        explanation: "Calcium phosphate in tooth enamel is neutral in nature, as it does not exhibit acidic or basic properties under normal conditions."

    },

    //56
    {
        prompt: "Which of the following salts has no water of crystallization?",
        choices: ["Blue vitriol", "Washing Soda", "Baking Soda", "Gypsum"],
        correctIndex: 2,
        explaination: "Its chemical formula is NaHCO₃ (sodium bicarbonate)",

    },

    //57
    {
        prompt: "The fuction of quick lime in soda lime mixture is to?",
        choices: ["Absorb moisture present in soda lime", "Increase the efficiency of soda lime", "Increase the pH fo soda lime", "Take part in reaction with NaOH"],
        correctIndex: 0,
        explaination: "Sodium hydroxide (NaOH), the other key component of soda lime, is hygroscopic and easily absorbs water. Quick lime soaks up excess moisture so the mixture does not get wet, clump, or break down."

    },

    //58
    {
        prompt: "Which of the following does not form an acidic salt?",
        choices: ["Phosphoric acid", "Carbonic acid", "Hydrochloric acid", "Sulphuric acid"],
        correctIndex: 1,
        explaination: "It does not form a salt whose pH is below 7 because it is a weak acid."
    },

    //59
    {
        prompt: "The isomeric pair is:",
        choices: ["ethane and propane", "propane and butane", "ethane and ethane", "butane and 2-methylpropane"],
        correctIndex: 3,
        explaination: "Butane and 2-methylpropane are isomers because they share the exact same molecular formula (C₄H₁₀) but have different carbon-chain structures."

    },

    //60
    {
      prompt: "Which of the following is a noble gas?",
      choices: ["Hydrogen", "Helium", "Nitrogen", "Oxygen"],
      correctIndex: 1,
      explaination: "Helium is a noble gas, which is chemically inert and doesn’t readily form compounds with other elements due to its stable electron configuration."

    },

    //61
    {
        prompt: "What is the common name of sodium hydroxide?",
        choices: ["Vineger", "Ammonia", "Baking soda", "Caustic soda"],
        correctectIndex: 3,
        explaination: "Sodium hydroxide is commonly known as caustic soda. It is a strong alkaline substance used in many industrial processes, such as soap making and water treatment."
    },

    //62
    {
        prompt: "Which of the following is a property of acids?",
        choices: ["They feel slippery", "They release hydrogen ions in water", "they turn litmus paper blue", "they taste bitter"],
        correctIndex: 1,
        explaination: "Acids release hydrogen ions (H+) when dissolved in water. This characteristic is what makes them acidic and gives them their typical properties, such as sour taste and the ability to turn litmus paper red."

    },

    //63
    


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
