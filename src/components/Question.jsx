import React from 'react';
import {useState} from "react";

function Question(props) {
    
    const questions = props.ques;
    const animes = props.animes;
    const [showResult, setShowResult] = useState(false);
    const [responses, setResponses] = useState({});
    const [currentQ, setQ] = useState(0);
    const [selectedO, setO] =  useState("");
    const [anime,setAnime] = useState("");

   function handleClick(){
    setQ((prevQ)=>(prevQ+1));
   }

   function handleOptionChange(event){
        setO(event.target.value);
   }
   function calcResponse(questionIndex,option){
    setResponses({ ...responses, [questionIndex]: option });
   }

   const calculateResult = () => {
    const categoryCounts = {"A": 0, "B": 0, "C": 0, "D": 0,"E":0,"F":0};

    for (const key in responses) {
        categoryCounts[responses[key]] += 1;
    }

    const dominantCategory = Object.keys(categoryCounts).reduce((a, b) => categoryCounts[a] > categoryCounts[b] ? a : b);
    setAnime(dominantCategory);
    setShowResult(true);
};


    return (
        <>
        <h1>Which Anime World Have You Reincarted Into?</h1>
        {
            !showResult? (<div className='question'>
            <img src={questions[currentQ].img} alt="This is an anime poster"/>
            <p>{questions[currentQ].question}</p>
            {Object.keys(questions[currentQ].OPTIONS).map((key,idx)=>(
                    <label key={key}>
                    <input
                        type="radio"
                        name={`question${idx+1}`}
                        value={key}
                        checked={selectedO === key}
                        onChange={handleOptionChange}
                        onOptionChange={calcResponse}
                    />
                     {questions[currentQ].OPTIONS[key]}
                </label>
                ))}

                {
                    currentQ===questions.length-1 ?
                     (<button className='btn btn-primary' onClick={calculateResult}>Submit</button>):
                    (<button className='btn btn-primary' onClick={handleClick}>Next</button>)
                }


        </div>):(
            <>
            {
                animes[anime].map((a,vix)=>(
                <img key={vix} src={a} alt="this is anime poster" />
            ))}</>
        )
        }
        </>
         
    );
}

export default Question;