
import que from "./questions/generalQues";
import animes from "./answers/animes";
import "./App.css"
import "./GeneralQuestion.css";
import Quiz from "./components/GeneralQuestion";
import adventureAnime from "./questions/adventure";
import advAnime from "./answers/adventureAns";
import React, { useState } from 'react';
import Question from "./components/GeneralQuestion";
import './App.css';


const questions = que;


function App() {
    const [responses, setResponses] = useState({});
    const [showResult, setShowResult] = useState(false);
    const [anime,setAnime] = useState('');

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
        setShowResult(true);
    };

    const shareResult = () => {
        const shareText = `I took a quiz and found out my reincarnation anime world!`;
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(shareText);
    
        const twitterShare = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
        const redditShare = `https://www.reddit.com/submit?url=${url}&title=${text}`;
        const whatsappShare = `https://api.whatsapp.com/send?text=${text} ${url}`;
    
        return (
          <div className="share-buttons">
             <a href={twitterShare} target="_blank" rel="noopener noreferrer">
             <i class="bi bi-twitter-x text-white bg-dark rounded-circle" ></i>
            </a>
             <a href={facebookShare} target="_blank" rel="noopener noreferrer">
             <i class="bi bi-facebook text-primary"></i>
             </a>
            <a href={redditShare} target="_blank" rel="noopener noreferrer">
            <i class="bi bi-reddit text-danger"></i>
            </a>
            <a href={whatsappShare} target="_blank" rel="noopener noreferrer">
            <i class="bi bi-whatsapp text-success"></i>
            </a>
          </div>
        );
      };

    return (
        <div className="App">
            <h1>Which Anime World Have You Reincarnated Into?</h1>
            {!showResult ? (
                <>
                    {questions.map((q, index) => (
                        <Question 
                            key={index}
                            question={q.question}
                            options={q.OPTIONS}
                            img={q.img}
                            questionIndex={index}
                            onOptionChange={handleOptionChange}
                        />
                    ))}
                    <button onClick={calculateResult}>Submit Quiz</button>
                </>
            ) : (
                <div className="result">
                    <h2>You have reincarnated into:</h2>
                    {animes[anime].map((key,i)=>(
                        <img key={i} src={key} alt="This is an anime poster"/>
                    ))}
                    {shareResult()}
                    <button onClick={() => window.location.reload()}>Retake Quiz</button>
                </div>
            )}
        </div>
    );
}

export default App;
