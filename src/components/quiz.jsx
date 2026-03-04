
import React, { useState } from "react";
import Results from "./results";

function Quiz()
{
    const questionBank=[
      {
    question: "Which language is used for web apps?",
    options: ["PHP", "Python", "JavaScript", "All of the above"],
    answer: "All of the above"
     },
  {
    question: "Which of the following is a JavaScript framework?",
    options: ["React", "Laravel", "Django", "Flask"],
    answer: "React"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<hyper>"],
    answer: "<a>"
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "text-style", "color", "background-color"],
    answer: "color"
  },
  {
    question: "Which database is commonly used with Node.js?",
    options: ["MongoDB", "Oracle", "Postman", "Figma"],
    answer: "MongoDB"
  },
  {
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Applied Program Internet", "Application Process Integration", "Advanced Programming Input"],
    answer: "Application Programming Interface"
  },
  {
    question: "Which HTTP method is used to send data to a server?",
    options: ["GET", "POST", "FETCH", "PUSH"],
    answer: "POST"
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook", "Amazon"],
    answer: "Facebook"
  },
  {
    question: "Which of the following is used for backend development?",
    options: ["Node.js", "CSS", "HTML", "Bootstrap"],
    answer: "Node.js"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "##", "<!-- -->", "**"],
    answer: "//"
  }
    ];

   
    const initialAnswers=[null,null,null,null,null,null,null,null,null,null];
   

    const [userAnswers,setUserAnswers]=useState(initialAnswers);
   
    const [currentQuestion,setCurrentQuestion]=useState(0);

    const[isQuizFinished,setIsQuizFinished]=useState(false);

    const selectedAnswer=userAnswers[currentQuestion];//

    function handleSelectOption(option)
    {
        const newUserAnswers=[...userAnswers];//a copy of useranswers it will include all the elements of userAnswers
        newUserAnswers[currentQuestion]=option;
        setUserAnswers(newUserAnswers);
    }

    function goToNext()
    {
        if(currentQuestion === questionBank.length-1)
        {
            setIsQuizFinished(true)
        }
        else
        {
           setCurrentQuestion(currentQuestion+1);
        }
    }
    function goToPrev()
    {
        if(currentQuestion>0)
        {
          setCurrentQuestion(currentQuestion-1);
        }
    }

    function restartQuiz()
    {
        setUserAnswers(initialAnswers);
        setCurrentQuestion(0);
        setIsQuizFinished(false);
    }
   
    if(isQuizFinished)
    {
       return <Results 
       userAnswers={userAnswers}
        questionBank={questionBank} 
        restartQuiz={restartQuiz}
        />;
    }
    return(
        <div> 
            <h2>Question {currentQuestion+1}</h2>
            <p className="question">{questionBank[currentQuestion].question}</p>

            {questionBank[currentQuestion].options.map((option)=>(
                 <button 
                 className={"option"+ (selectedAnswer === option ? " selected" : "")} onClick={()=>handleSelectOption(option)}>
                   
                    {option}
                    </button>

            ))}
             
            <div className="nav-buttons">
                <button onClick={goToPrev} disabled={currentQuestion===0}>Previous </button>
                <button onClick={goToNext} disabled={!selectedAnswer}>
                    {currentQuestion === questionBank.length-1 ? "Finish Quiz" : "Next"}
                    
                </button>
            </div>
            
        </div>
    )
}
export default Quiz