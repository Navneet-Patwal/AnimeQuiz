
import que from "./questions/generalQues";
import animes from "./answers/animes";
import "./App.css"
import "./GeneralQuestion.css";
import Quiz from "./components/GeneralQuestion";
import adventureAnime from "./questions/adventure";
import advAnime from "./answers/adventureAns";
function App() {

    return (
        <div className="App">
            <Quiz ques={adventureAnime} animes={advAnime}/>
        </div>
    );
}

export default App;