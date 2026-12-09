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
    {
        prompt: "What is the common name of calcium oxide?",
        choices: ["chalk", "slaked lime", "Quicklime", "marble"],
        correctIndex: 2,
        explaination: "Calcium oxide is commonly known as quicklime. It is a white, caustic substance used in the production of cement and as a drying agent in various industrial processes."
    },

    //64
    {
        prompt: "Which of the following is a property of metals?",
        choices: ["low melting points", "They are ductile and malleable", "They are poor conductors of heat", "they are non-lustrous"],
        correctIndex: 1,
        explaination: "Metals are ductile (they can be drawn into wires) and malleable (they can be hammered or rolled into thin sheets). These properties are due to the arrangement of atoms that allow the metal to change shape without breaking."

    },

    //65
    {
        prompt: "What is the chemical formula for hydrogen peroxide?",
        choices: ["H202", "H2O", "H02", "02H2"],
        correctIndex: 0,
        explaination: " Hydrogen peroxide is represented by the chemical formula H2O2. It consists of two hydrogen atoms and two oxygen atoms, and is commonly used as a disinfectant and bleaching agent.",

    },
    
    //66
    {
        prompt: "What is produced when a fuel burns in oxygen?",
        choices: ["Salt and water", "oxygen and nitrogen", "Hydrogen and carbon", "Water and carbon dioxide"],
        correctIndex: 3,
        explaination: "When a fuel burns in oxygen, the products of combustion are typically water and carbon dioxide. This is a chemical reaction that releases energy, often in the form of heat and light."

    },

    //67
    {
        prompt: "WHich non-metal is used in the manufacture of fertilizers?",
        choices: ["Chlorine", "oxygen", "nitrogen", "sulfur"],
        correctIndex: 2,
        explaination: "Nitrogen is a non-metal that is widely used in the production of fertilizers due to its essential role in plant growth. It is a key component of compounds like ammonium nitrate and urea."

    },


    //68
    {
        prompt: "What does the litmus test determine?",
        choices: ["The temperature of a substance", "Whether a substance is acidic or basic", "the pH of a substance", "the solubility of a substance"],
        correctIndex: 1,
        explaination: "The litmus test is used to determine whether a substance is acidic or basic. Red litmus paper turns blue in a basic solution, and blue litmus paper turns red in an acidic solution."

    },

    //69
    {
        prompt: "Which of these is a saturated hydrocarbon?",
        choices: ["Methane", "ethene", "Propene", "ethyne"],
        correctIndex: 0,
        explaination: "Methane is a saturated hydrocarbon, meaning all the carbon atoms are connected by single bonds. This makes it less reactive than unsaturated hydrocarbons, like ethene and ethyne."

    },

    //70
    {
        prompt: "What is the functional group of alcohols?",
        choices: ["-COOH", "-OH", "-CHO", "-NH2"],
        correctIndex: 1,
        explaination: "Alcohols contain the hydroxyl group (-OH) as their functional group. This group makes alcohols soluble in water and gives them their characteristic properties."

    },


    //71
    {
        prompt: "Which of the following is a property of graphite?",
        choices: ["It does not conduct electricity", "It is a good conductor of electricity", "It is hard and brittle", "It is a good insulator"],
        correctIndex: 1,
        explaination: "Graphite is an excellent conductor of electricity because it has free electrons that can move between layers of carbon atoms. This makes it useful in applications like pencils and electrical conductors."

    },

    //72
    {
        prompt: "Which of the following is a property of carbon monoxide?",
        choices: ["It is used as a refrigerant", "it supports combustion", "It is highly flammable", "it is a colorless, odorless, and poisonous"],
        correctIndex: 3, 
        explaination: "Carbon monoxide is a colorless, odorless, and poisonous gas that is formed during the incomplete combustion of carbon-containing materials. It can be deadly when inhaled in large amounts."

    },

    //73
    {
        prompt: "Which gas is produced when vineger reacts with baking soda?",
        choices: ["Carbon dioxide", "oxygen", "nitrogen", "hydrogen"],
        correctIndex: 0,
        explaination: "When vinegar (acetic acid) reacts with baking soda (sodium bicarbonate), carbon dioxide gas is produced. This reaction is commonly used in science experiments and as a cleaning agent."

    },

    //74

    {
        prompt: "Which of the following is an allotrope of carbon?",
        choices: ["Water", "Diamond", "Methane", "Carbon dioxide"],
        correctIndex: 1,
        explaination: "Diamond is an allotrope of carbon, where carbon atoms are arranged in a crystal lattice structure, making it the hardest natural substance. Other allotropes of carbon include graphite and graphene."

    },

    //75
    {
        prompt: "What is the type of reaction when a substance breaks down into two or more simpler substances?",
        choices: ["Redox reaction", "Decomposition reaction", "Displacement reaction", "Combination reaction"],
        correctIndex: 1, 
        explaination: "A decomposition reaction involves the breakdown of a compound into two or more simpler substances, often requiring heat or light to occur. An example is the breakdown of calcium carbonate into calcium oxide and carbon dioxide."

    },

    //76

    {
        prompt: "Which of the following is a base that is used in cleaning products?",
        choices: ["Sodium biocarbonate", "Hydrochloric acid", "Sodium Hydroxide", "Citric acid"],
        correctIndex: 2,
        explaination: "Sodium hydroxide (NaOH), also known as caustic soda, is commonly used in cleaning products due to it's ability to break down grease and other contaminents."

    },

    //77

    {
        prompt: "Which of the folowing metals reacts with water to produce hydrogen gas?",
        choices: ["gold", "Zinc", "Iron", "Sodium"],
        correctIndex: 3,
        explaination: "Sodium reacts vigorously with water to produce hydrogen gas and sodium hydroxide, which is a characteristic reaction of alkali metals."

    },

    //78

    {
       prompt: "What is the role of a catalyst in a chemical reaction?", 
       choices: ["it speeds up the reaction without being consumed", "It increases activation energy", "it is consumed in the reaction", "It slows down the reaction"],
       correctIndex: 0, 
       explaination: " A catalyst speeds up the rate of a chemical reaction by lowering the activation energy, without being consumed in the process. Catalysts are vital in industrial processes, such as in the production of fertilizers."

    },

    //79
    {
        prompt: "Which of the following is a redox reaction?",
        choices: ["CuSO4 + Zn -> ZnSO4 + Cu", "NaOH + HCl -> NaCl + H2O", "CaCO3 -> CaO + CO2", "2Na + Cl2 -> 2N"],
        correctIndex: 0,
        explaination: "In the reaction CuSO4 + Zn -> ZnSO4 + Cu, zinc is oxidized (loses electrons), and copper is reduced (gains electrons). This is a redox reaction, where oxidation and reduction occur simultaneously."

    },

    //80
    {
        prompt: "Which  metal is most commonly used for coating other metals to prevent corrosion?",
        choices: ["copper", "tin", "Aluminum", "Zinc"],
        correctIndex: 3,
        explaination: "Zinc is commonly used to coat metals like iron through a process called galvanization, which helps prevent rust and corrosion. Zinc forms a protective layer that shields the iron from the elements."

    },

    //81
    {
        prompt: "Which of the following is not a property of non-metals?",
        choices: ["They are poor conductors of heat and electrecity", "They form basic oxides", "They are brittle", "They have low melting points"],
        correctIndex: 0,
        explaination: "Non-metals typically form acidic oxides, not basic ones. For example, carbon dioxide is an acidic oxide, whereas metals like sodium form basic oxides."

    },

    //82

    {
        prompt: "What is the pH of lemon juice?",
        choices: ["7", "3", "14", "10"],
        correctIndex: 1, 
        explaination: "Non-metals typically form acidic oxides, not basic ones. For example, carbon dioxide is an acidic oxide, whereas metals like sodium form basic oxides."

    },

    //83
    {
        prompt: "Which of the following is a characteristic of alkynes?",
        choices: ["They are saturated hydrocarbons", "They contain a triple bond between carbon atoms", "They contain a signle bond between carbon atoms", "they contain double bonds between carbon atoms"],
        correctIndex: 1,
        explaination: "Alkynes are hydrocarbons that contain at least one triple bond between carbon atoms. This makes them unsaturated, as they have fewer hydrogen atoms than alkanes (which contain only single bonds)."

    },

    //84
    {
        prompt: "Which non-metal is essential for respiration?", 
        choices: ["Nitrogen", "Carbon Dioxide", "Hydrogen", "Oxygen"],
        correctIndex: 0,
        explaination: "Oxygen is essential for respiration as it is required by cells to produce energy. During respiration, oxygen is used to break down glucose, releasing energy that cells need to function."

    },

    //85
    {
        prompt: " In the reaction between zinc and hydrochloric acid, what is the gas released?",
        choices: ["Chlorine", "Nitrogen", "Hydrogen", "Oxygen"],
        correctIndex: 2,
        explaination: "When zinc reacts with hydrochloric acid, hydrogen gas is released as a product. This is a typical reaction of metals with acids, where hydrogen gas is produced."

    },

    //86
    {
        prompt: "Which of the following is true about carbon dioxide?",
        choices: ["It is essential for photosynthesis", "It supports combustion", "It is a flammable gas","It is a colorless, odrless, and highly reactive gas"],
        correctIndex: 0,
        explaination: "Carbon dioxide is essential for photosynthesis in plants. During this process, plants use carbon dioxide, water, and sunlight to produce glucose and oxygen."

    },

    //87
    {
        prompt: "Which of the following acids is commonly found in vinegar?",
        choices: ["Nitric acid", "Hydrochloric acid", "Acetic acid", "sulhphuric acid"], 
        correctIndex: 2, 
        explaination: "Acetic acid is the main acid found in vinegar. It gives vinegar its characteristic sour taste and is widely used in cooking and as a preservative."

    },

    //88
    {
        prompt: "Which of the following  metals is liquid at room temperature?",
        choices: ["Methane", "Ethene", "Propane", "Butane"],
        correctIndex: 1,
        explaination: " Ethene is an unsaturated hydrocarbon because it contains a double bond between two carbon atoms. Unsaturated hydrocarbons have fewer hydrogen atoms than saturated ones."

    },

    //89
    {
        prompt: "The chemical formula of lead sulphate is:",
        choices: ["Pb2SO4", "Pb(SO4)2", "PbSO4", "Pb2(SO4)3"],
        correctIndex: 2,
        explaination: "Lead(II) sulfate (PbSO₄) is a heavy, white crystalline solid that is poorly soluble in water and occurs naturally as the mineral anglesite. It is best known for forming on the plates of lead-acid batteries as they discharge."

    },

    //90
    {
        prompt: "Chemically rust is:",
        choices: ["hydrated ferrous oxide", "only ferric oxide", "hydrated ferric oxide", "none of these"], 
        correctIndex: 2,
        explaination: "It forms when iron reacts with oxygen and moisture (water), creating a reddish-brown, flaky coating. Because the amount of water bound to the iron oxide varies, x or n stands for a variable number of water molecules. Rusting also commonly involves related iron(III) oxide-hydroxides like FeO(OH)."

    },

    //91
    {
        prompt: "Which of the following gases can be used for storage of frsh sample of an oil for a long time?",
        choices: ["Carbon dioxide or oxygen", "Nitrogen or helium", "Helium or oxygen", "nitrogen or oxygen"],
        correctIndex: 1,
        explaination: "They prevent rancidity"

    },

    //92
    {
        prompt: "In the decomposition of lead (II) nitrate to give lead (II) oxide, nitrogen dioxide and oxygen gas, the coefficient of nitrogen dioxide (in the balanced equation) is",
        choices: ["1", "2", "3", "4"],
        correctIndex: 3,
        explaination: "2Pb(NO3)2 (s) -> 2PbO (s) + 4NO2 (g) + O2 (g)"
    },

    //93
    {
        prompt: " Fatty foods become rancid due to the process of",
        choices: ["oxidation", "corrosion", "reduction", "hydrogenation"],
        correctIndex: 0,
        explaination: "When fats and oils react with oxygen in the air (often sped up by heat, light, or moisture), they break down and develop an unpleasant smell and taste. This process called rancidity or rancidification."

    },

    //94
    {
        prompt: "We store silver chloride in a dark coloured bottle because it is",
        choices: ["a white solid", "undergoes redox reaction", "to avoid action by sunlight", "none of the above"],
        correctIndex: 2,
        explaination: "When silver chloride (AgCl) is exposed to sunlight, it absorbs light energy and breaks down into grey silver metal and chlorine gas"

    },

    //95
    {
        prompt: " When crystals of lead nitrate are heated strongly in a dry test tube",
        choices: ["crystals immediately melt", "a brown residue is left", "white fumes appear in the tube", "a yellow residue"],
        correctIndex: 3,
        explaination: "When crystals of lead nitrate are heated strongly in a dry test tube, they undergo thermal decomposition, leaving a yellow residue of lead(II) oxide and giving off reddish-brown fumes of nitrogen dioxide along with colourless oxygen gas."

    }, 

    //96
    {
        prompt: "Dilute hydrochloric acid is added to granulated zinc taken in a test tube. The following observations are recorded. Point out the correct observation.",
        choices: ["The surface of metal becomes shining", "THe reaction mixture turns milky", "Odour of a pungent smelling gas is recorded", "A colorless and odourless gas is evolved."],
        correctIndex: 3, 
        explaination: "When dilute hydrochloric acid is added to granulated zinc in a test tube, a colourless and odourless gas (hydrogen) evolves with bubbles"

    },

    //97
    {
        prompt: " When carbon dioxide is passed through lime water,",
        choices: ["calcium hydroxide is formed", "white precipitate of CaO is formed", "lime water turns milky", "color of lime water disappears"],
        correctIndex: 2,
        explaination: "When carbon dioxide is passed through lime water, the solution turns milky due to the formation of insoluble calcium carbonate.",

    },


    //98
    {
        prompt: "Racidity can be prevented by:",
        choices: ["adding antioxidants", "storing food away from light", "keeping food in refrigerator", "all of these"],
        correctIndex: 3,
        explaination: "Rancidity can be prevented by slowing down or stopping the oxidation of fats and oils."

    },

    //99
    {
        prompt: " The reaction in which two compound exchange their ions to form two new compounds is called",
        choices: ["displacement reaction", "combination reaction", "double displacement reaction", "redox reaction"],
        correctIndex: 2,
        explaination: "A reaction in which two compounds exchange their ions to form two new compounds is called a double displacement reaction"

    },

    //100
    {
        prompt: "An element X on exposure to moist air turns reddish-brown and a new compound Y is formed. The substance X and Y are",
        choices: ["X = Fe, Y = Fe2o3", "X = Ag, Y = Ag2S", "X = Cu, Y = CuO", "X = Al, Y = Al2O3"],
        correctIndex: 0, 
        explaination: "• Corrosion (Rusting): When iron is exposed to moist air (oxygen and water vapor) for a prolonged period, it undergoes oxidation to form a reddish-brown flaky coating called rust."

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



function getResultMessage(percentage) {
    if (percentage < 50) {
        return "SO YOU HAVEN'T BEEN STUDYING AGAIN???? I SEE HOW IT IS!!! GO LOCK IN AND LEARN THOSE REACTIONS AGAIN BEFORE I SLIME U OUT";
    }
    if (percentage < 60) {
        return "YOU TRIED!! i think... get ur lazy ahh back there and work";
    }
    if (percentage < 70) {
        return "yea okay not that bad but go study again. WE (yes we) will get 90+ in boards";
    }
    if (percentage < 80) {
        return "right okay not the best, but not the worst";
    }
    if (percentage < 90) {
        return "AYE OKAY UR WORKIGN HARD!!! GOOD JOB KIDDO!!!!";
    }
    if (percentage < 100) {
        return "YAYAYAYAY IM PROUD OF U BETA!!!";
    }
    return "100%!!!!! HOLYYYY I CANT BELIEVE U DID IT!!!! IM SOO PROUD!!!";
}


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
        const percentage = Math.round((score / chemistryQuestions.length) * 100);
        questionCounter.textContent = "Quiz Completed!";
        questionHeading.textContent = `Score: ${percentage}% (Right: ${score} | Wrong: ${wrongCount})`;
        choiceContainer.innerHTML = "";
        noteDisplay.textContent = getScoreTierMessage(percentage);
        nextButton.disabled = false;
        nextButton.textContent = "Restart Quiz";
        nextButton.onclick = () => location.reload();
    }
});
