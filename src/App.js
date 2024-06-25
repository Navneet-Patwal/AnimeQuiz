import React, { useState } from 'react';
import Question from './components/Question.jsx';
import './App.css';
import questions from "./data.js"
import animes from "./animes.js"
const resultMapping = {
    "A": "Futuristic/Technological World",
    "B": "Peaceful/Nature-Oriented World",
    "C": "Medieval/Fantasy World",
    "D": "Battle/Survival World"
};



function App() {
    const [responses, setResponses] = useState({});
    const [showResult, setShowResult] = useState(false);
    const [result, setResult] = useState('');
    const [anime, setAnime] = useState('');

    const handleOptionChange = (questionIndex, option) => {
        setResponses({ ...responses, [questionIndex]: option });
    };

    const calculateResult = () => {
        const categoryCounts = {"A": 0, "B": 0, "C": 0, "D": 0};

        for (const key in responses) {
            categoryCounts[responses[key]] += 1;
        }

        const dominantCategory = Object.keys(categoryCounts).reduce((a, b) => categoryCounts[a] > categoryCounts[b] ? a : b);
        setAnime(dominantCategory);
        setResult(resultMapping[dominantCategory]);
        setShowResult(true);
    };

    return (
        <div className="App">
            <h1>Which Anime World Have You Reincarnated Into?</h1>
            {!showResult ? (
                <>
                    {questions.map((q, index) => (
                        <Question 
                            key={index}
                            img={q.img}
                            question={q.question}
                            options={q.options}
                            questionIndex={index}
                            onOptionChange={handleOptionChange}
                        />
                    ))}
                    <button onClick={calculateResult}>Submit Quiz</button>
                </>
            ) : (
                <div className="result">
                    <h2>You have reincarnated into:</h2>
                    <p>{result}</p>
                    <p>Possible Animes are:</p>
                   {
                    
                        animes[anime].map((a,idx)=>(
                            <>
                            <img src={a} alt="this is it"/>
                            <br/>
                            </>
                        ))
                        

                    
                   }
                    <button onClick={() => window.location.reload()}>Retake Quiz</button>
                </div>
            )}
        </div>
    );
}

export default App