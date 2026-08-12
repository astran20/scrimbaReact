import React from "react"
import Header from "./Header"
import Status from "./Status"
import Languages from "./Languages"
import Keyboard from "./Keyboard"
import { languages } from "../languages"
import GuessWord from "./GuessWord"
import { getRandomWord } from "./utilis"
import Confetti from "react-confetti"

export default function App(){
    const [currentWord, setCurrentWord] = React.useState(getRandomWord)
    const answerWord = currentWord.split('')
    const [guessedLetters, setGuessedLetters] = React.useState([])

    const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length

    const numGuessesLeft = languages.length -1 - wrongGuessCount 

    const lastGuess = guessedLetters[guessedLetters.length-1]

    const isLastGuessWrong = lastGuess && !answerWord.includes(lastGuess)

    const lostLanguage = languages[wrongGuessCount -1]?.name

    const isGameWon = answerWord.every(letter => guessedLetters.includes(letter))
    const isGameLost = numGuessesLeft === 0

    const isGameOver = isGameWon || isGameLost


    function addGuessedLetter(letter){
        if(!guessedLetters.includes(letter)){
            setGuessedLetters(prevLetters => [...prevLetters, letter])
        }
    }

    function startNewGame(){
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
    }

    return (
        <main>
            {isGameWon && 
                <Confetti 
                    recycle={false}
                    numberOfPieces={1000}
                />}
            <Header />
            <Status 
                isGameOver={isGameOver}
                isGameWon={isGameWon}
                lostLanguage={isLastGuessWrong &&lostLanguage}
            />
            <Languages 
                lostCount={wrongGuessCount}
            />
            <GuessWord 
                guesses={guessedLetters}
                answerWord={answerWord}
                numGuessesLeft={numGuessesLeft}
            />

            <Keyboard 
                guessLetter={addGuessedLetter} answerWord={answerWord}
                guesses={guessedLetters}
                isGameOver={isGameOver}
            />
            {(isGameOver) && <button className="new-game-button" onClick={startNewGame}>New Game</button>}
        </main>
    )
}