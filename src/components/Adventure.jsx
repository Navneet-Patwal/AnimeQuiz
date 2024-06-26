import React from 'react';

function Adventure({ question, img, options, questionIndex, onOptionChange }) {
    return (
         <div className="question">
            <img src={img} alt="This is an alt text" />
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

export default Adventure;