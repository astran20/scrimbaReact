export default function GuessWord({ answerWord, guesses, numGuessesLeft }){

    const word = answerWord.map((letter, index) => (


        guesses.includes(letter) ? 
            <span
                className="guess-word-letter"
                key={index}
            >
                {letter.toUpperCase()}
            </span> 
        :
            <span 
                className={`guess-word-letter ${numGuessesLeft > 0 ? "hidden-letter" : "missed-letter"}`}
                key={index}
            >
                {letter.toUpperCase()}
            </span>
        
    ))
    
    const lastGuessedLetter = guesses[guesses.length-1]

    return (
        <>
            <section className="word">
                {word}
            </section>
            <section 
                className="sr-only"
                aria-live="polite" 
                role="status"
            >
                {guesses.length > 0 ? 
                <>
                <p>
                    {answerWord.includes(lastGuessedLetter) ? 
                    `Correct! The letter ${lastGuessedLetter} is in the word.` :
                    `Sorry, the letter ${lastGuessedLetter} is not in the word.`}
                </p>
                <p>
                    You have {numGuessesLeft} attempts left.
                </p>
                </>
                : null}
                <p>
                    Current word: {answerWord.map(letter => guesses.includes(letter) ? letter + "." : "blank")}
                </p>

            </section>
        </>

    )
}