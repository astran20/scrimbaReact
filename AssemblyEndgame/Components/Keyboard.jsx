export default function Keyboard({ guessLetter, answerWord, guesses, isGameOver }){
    const alphabet = "abcdefghijklmnopqrstuvwxyz".split('')
    const alphabetButtons = alphabet.map(letter => (
        <button 
            className={`keyboard-letters ${letterStatus(letter, guesses, answerWord)}`} 
            key={letter} 
            onClick={() => guessLetter(letter)}
            disabled={isGameOver || guesses.includes(letter)}
        >
                {letter.toUpperCase()}
        </button>
    ))

    return (
        <section className="keyboard">
            {alphabetButtons}
        </section>
    )
}

function letterStatus(letter, guesses, answerWord){
    if(guesses.includes(letter)){
        if(answerWord.includes(letter)){
            return "correct"
        }
        return "wrong"
    }
    return "unused"
}