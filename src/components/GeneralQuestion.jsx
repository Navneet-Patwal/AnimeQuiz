<<<<<<< HEAD
import React from 'react';

function Question({ question, options, questionIndex, onOptionChange,img }) {
    return (
        <div className="question">
          <img src={img} alt="This is an Anime poster"/>
            <p>{question}</p>
            {Object.keys(options).map((key) => (
                <label key={key}>
                    <input
                        type="radio"
                        name={`question${questionIndex}`}
                        value={key}
                        onChange={() => onOptionChange(questionIndex, key)}
                    />
                     {options[key]}
                </label>
            ))}
        </div>
    );
}

export default Question;
=======
import React, { useState } from 'react';

const Quiz = (props) => {
  // Define the questions
  const questions = props.ques;
 const animes = props.animes;   

 const shareResult = () => {
  const shareText = `I took a quiz and found out my dominant anime category is ${result}!`;
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(shareText);
  
  const twitterShare = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
  const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
  const instagramShare = `https://www.instagram.com/stories/create/`;
  const redditShare = `https://www.reddit.com/submit?url=${url}&title=${text}`;
  const whatsappShare = `https://api.whatsapp.com/send?text=${text} ${url}`;

  return (
    <div className="share-buttons">
      <a href={twitterShare} target="_blank" rel="noopener noreferrer">
        Share on Twitter
      </a>
      <a href={facebookShare} target="_blank" rel="noopener noreferrer">
        Share on Facebook
      </a>
      <a href={instagramShare} target="_blank" rel="noopener noreferrer">
          Share on Instagram
        </a>
        <a href={redditShare} target="_blank" rel="noopener noreferrer">
          Share on Reddit
        </a>
        <a href={whatsappShare} target="_blank" rel="noopener noreferrer">
          Share on WhatsApp
        </a>
    </div>
  );
};
 

  // State management
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [result, setResult] = useState(false);
  const [anime,setAnime] = useState("");

  // Handle option change
  const handleOptionChange = (event) => {
    setSelectedOptions({ ...selectedOptions, [currentQuestion]: event.target.value });
  };

  // Handle the next button click
  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result when the quiz is finished
      calculateResult();
    }
  };

  // Calculate the dominant anime category based on selections
  const calculateResult = () => {
    const categoryCounts = {"A": 0, "B": 0, "C": 0, "D": 0,"E":0,"F":0};

    for (const key in selectedOptions) {
        categoryCounts[selectedOptions[key]] += 1;
    }

    const dominantCategory = Object.keys(categoryCounts).reduce((a, b) => categoryCounts[a] > categoryCounts[b] ? a : b);
    setAnime(dominantCategory);
    // setResult(resultMapping[dominantCategory]);
    setResult(true);
  };

  return (
    <div className="quiz-container">
      {result ? (
        <div className="result">
          <h2>You have reincarnated into: {result}</h2>
          {animes[anime].map((k,i)=>(
            <img key={i} src={k} alt="this is anime poster"/>
          ))}

          <button onClick={()=>window.location.reload()} >Retake Quiz</button>
           {shareResult()}
        </div>
      ) : (
        <div>
              <h1>Which Anime World Have You Reincarnated Into?</h1>
            <img src={questions[currentQuestion].img} alt="anime poster"/>
          <h2>{questions[currentQuestion].question}</h2>
          <form>
            {Object.entries(questions[currentQuestion].OPTIONS).map(([key, value]) => (
              <div key={key}>
                <input
                  type="radio"
                  id={key}
                  name="option"
                  value={key}
                  checked={selectedOptions[currentQuestion] === key}
                  onChange={handleOptionChange}
                />
                <label htmlFor={key}>{`${value}`}</label>
              </div>
            ))}
          </form>
          <button onClick={handleNextQuestion}>
            {currentQuestion < questions.length - 1 ? "Next" : "Finish"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
>>>>>>> 18b597469c45f5eae059f8a32228d6eb894b3fe5
