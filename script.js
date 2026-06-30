const questions = [
    {
        q: "What does HTML stand for?",
        choices: [
            "Hyper Trainer Mark Language",
            "Hyper Text Markup Language",
            "Hyperloop Machine Language",
            "Hexadecimal Text Markup Language"
        ],
        answer: 'b'
    },
    {
        q: "Which CSS property changes the text color of an element?",
        choices: [
            "font-color",
            "text-style",
            "color",
            "text-color"
        ],
        answer: 'c'
    },
    {
        q: "Which HTML element produces the largest heading?",
        choices: [
            "<heading>",
            "<h6>",
            "<head>",
            "<h1>"
        ],
        answer: 'd'
    },
    {
        q: "Which JavaScript function asks the user a question and returns what they typed?",
        choices: [
            "alert()",
            "console.log()",
            "prompt()",
            "ask()"
        ],
        answer: 'c'
    },
    {
        q: "Which operator checks for strict equality (same value AND same type) in JavaScript?",
        choices: [
            "=",
            "==",
            "===",
            "!="
        ],
        answer: 'c'
    }
];
let answer = prompt("Type 'start' to begin the quiz!");
if (answer === "start") {
    console.log("Starting quiz!")
    let score = 0
   for (let i = 0 ; i < questions.length; i++) {
    console.log(questions[i].q)
    console.log("a. " + questions[i].choices[0])
    console.log("b. " + questions[i].choices[1])
    console.log("c. " + questions[i].choices[2])
    console.log("d. " + questions[i].choices[3])
    let userAnswer = prompt("Your Answer:")
    
    if (userAnswer === questions[i].answer) {
        score++
    }
    }
    console.log(" You scored " + score + " out of " + questions.length)
}