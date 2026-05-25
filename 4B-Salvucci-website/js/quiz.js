const questions = [
    {
        questions: "Quale settore dell'intrattenimento guadagna di più in tutto il mondo?",
        answers: [
            { text: "Il cinema ", correct: false },
            { text: "L'industria dei videogiochi ", correct: true },
            { text: "La musica ", correct: false },
            { text: "Libri e fumetti", correct: false }
        ]
    },
    {
        questions: "Nei videogiochi, cosa sono le \"Loot Box\" ?",
        answers: [
            { text: "I tasti del controller ", correct: false },
            { text: "Dei pacchetti virtuali con premi a sorpresa casuali", correct: true },
            { text: "I salvataggi che si fanno alla fine di ogni livello", correct: false },
            { text: "Le chat per parlare con gli altri giocatori", correct: false }
        ]
    },
    {
        questions: "Qual è la l'ormone che il cervello rilascia quando si vince una sfida inaspettata?",
        answers: [
            { text: "Melatonina", correct: false },
            { text: "Insulina", correct: false },
            { text: "Dopamina", correct: true },
            { text: "Vitamina C", correct: false }
        ]
    },
    {
        questions: "Cosa significa \"eSport\"?",
        answers: [
            { text: "Sport elettronici, cioè gare di videogiochi tra professionisti", correct: true },
            { text: "Sport estremi fatti all'aria aperta", correct: false },
            { text: "Sport facili adatti solo ai bambini piccoli", correct: false },
            { text: "Gli sport tradizionali come il calcio e il basket", correct: false }
        ]
    },
    {
        questions: "Quanto ha guadagnato l'industria dei videogiochgi nel 2023?",
        answers: [
            { text: "67 mld", correct: false },
            { text: "184 mld", correct: true },
            { text: "1,5 euro", correct: false },
            { text: "41 mld", correct: false }
        ]
    },
    {
        questions: "Qual è la caratteristica principale del  \"gioco d'azzardo\"?",
        answers: [
            { text: "Si gioca sempre e solo usando un computer fisso", correct: false },
            { text: "Si scommettono soldi veri su un evento futuro che dipende dal caso", correct: true },
            { text: "È un gioco in cui vince sempre chi preme i tasti più velocemente", correct: false },
            { text: "È un gioco che si fa obbligatoriamente all'aperto", correct: false }
        ]
    },
    {
        questions: "Nei giochi a premi, cosa indica la percentuale di \"RTP\"?",
        answers: [
            { text: "Quanti minuti dura in media una partita", correct: false },
            { text: "La parte di soldi giocati che, per statistica, torna in vincite ai giocatori", correct: true },
            { text: "L'età minima consigliata per poter fare quel gioco", correct: false },
            { text: "Il numero di volte che si può ripetere una partita gratis", correct: false }
        ]
    },
    {
        questions: "Da dove le aziende di videogiochi sportivi ricavano la maggior parte dei guadagni?",
        answers: [
            { text: "Dalla vendita della scatola fisica del gioco nei negozi", correct: false },
            { text: "Dalla vendita dei pacchetti di giocatori virtuali a sorpresa ", correct: true },
            { text: "Dai biglietti per i tornei allo stadio", correct: false },
            { text: "Dalle pubblicità sui giornali", correct: false }
        ]
    },
    {
        questions: "Cosa ha deciso lo Stato Italiano nel 2018 con il \"Decreto Dignità\"?",
        answers: [
            { text: "Ha vietato qualsiasi forma di pubblicità e sponsorizzazione dell'azzardo", correct: true },
            { text: "Ha regalato bonus in denaro a chiunque volesse giocare", correct: false },
            { text: "Ha spento internet in tutta Italia durante le ore notturne", correct: false },
            { text: "Ha vietato la vendita di tutti i videogiochi violenti", correct: false }
        ]
    },
    {
        questions: "Si può giocare d'azzardo se hai meno di 18 anni??",
        answers: [
            { text: "Si,se accompagnato da maggiorenni", correct: false },
            { text: "No", correct: true },
            { text: "Preferisco non rispondere", correct: false },
            { text: "Si,se mi accompagna il prof. Rossi", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers-buttons");
const nextButton = document.getElementById("next");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Avanti";
    showQuestions();
}

function showQuestions() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.questions;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        
        if (answer.correct) {
            button.dataset.correct = "true";
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `Hai totalizzato ${score} punti su ${questions.length}!`;
    nextButton.innerHTML = "Riprova il Quiz";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestions();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

// Avvia l'applicazione
startQuiz();