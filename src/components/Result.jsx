const Result = (res,ans) =>{
    return (
        <>
        <h2>You have reincarnated into:</h2>
        <p>{res ? res :" "}</p>
        <p>Possible Animes are:</p>
       
        
          
                <>
                
                <img src={ans} alt="this is it"/>
                <br/>
                </>
            
       </>
    )
}

export default Result;