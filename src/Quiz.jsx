import React, { useState } from "react"
import QuestionList from "./questionList"
// import App from "./App.css";


export default function Quiz() {
    const questions = [
        {
            question: "what is React",
            options: ['Css framework', "React Library", "React framework", "Testing tool"],
            answer: "React Library"
        },
        {
            question: "what is 2 + 2?",
            options: ['3', "4", "5", "6"],
            answer: "4"
        },
        {
            question: "What is React.js mainly used for?",
            options: ['Database management', "Building user interfaces", "Server-side scripting", "File handling"],
            answer: "Building user interfaces"
        },
         {
            question: "Who developed React.js?",
            options: ['Google', "Microsoft", "Facebook", "Twitter"],
            answer: "Facebook"
        },
         {
            question: "What is a component in React?",
            options: ['A database table', "A reusable piece of UI", "A CSS file", "A JavaScript loop"],
            answer: "A reusable piece of UI"
        },
         {
            question: "Which command is used to create a new React app?",
            options: ['npm start react-app', "npm create-react-app", "react-new-app", "npx create-react-app"],
            answer: "npx create-react-app"
        },
         {
            question: "What is JSX in React?",
            options: ['JavaScript XML', "A testing library", "A styling framework", "A database query language"],
            answer: "JavaScript XML"
        },
        {
            question: "Which hook is used to manage state in a functional component?",
            options: ['useEffect', "useState", "useRef", "useContext"],
            answer: "useState"
        },
         {
            question: "What is the virtual DOM?",
            options: ['A copy of the real DOM kept in memory', "A browser feature", "A database system", "A CSS model"],
            answer: "A copy of the real DOM kept in memory"
        },
        {
            question: "How do you pass data from a parent component to a child component?",
            options: ['Using state', "Using hooks", "Using events", "Using props"],
            answer: "Using props"
        }
    ]

    const [currentQuestionIndex, setcurrentQuestionIndex] = useState(0);
    const [currentAnswer, setCurrentAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const handleClick = (option) => {
        setCurrentAnswer(option)
        if (option === questions[currentQuestionIndex].answer) {
            setScore(score + 1);
        }
    }
    const handleNextQuestion = () => {
        setcurrentQuestionIndex(currentQuestionIndex + 1);
        setCurrentAnswer(null);
    }

    return (
        <div > {currentQuestionIndex < questions.length ?
            <div>
                <QuestionList question={questions[currentQuestionIndex].question}
                    options={questions[currentQuestionIndex].options} handleClick={handleClick}
                    currentAnswer={currentAnswer} />

                <button disabled={currentAnswer === null} className={currentAnswer ===
                    null ? 'button-disable' : 'button'} onClick={handleNextQuestion}>Next Question</button>
            </div> : <div className="score"><h1> Your score is  {score} <br /><br /> Thank You</h1> </div>}
        </div>
    )
}