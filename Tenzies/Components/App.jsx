import React from "react"
import Die from "./Die"
import Confetti from 'react-confetti'

export default function App(){
    const [dice, setDice] = React.useState(() => generateAllNewDice())

    let gameWon = allDiceHeld() && allDiceSame()

    function newGame(){
        setDice(generateAllNewDice())
    }

    const buttonRef = React.useRef(null)

    React.useEffect(() => {
        if(gameWon){
            buttonRef.current.focus()
        }
    }, [gameWon])

    function allDiceHeld(){
        return dice.every(die => die.isHeld)
    }

    function allDiceSame(){
        const num = dice[0].value
        return dice.every(die => die.value === num)
    }

    const newDiceElements = dice.map((die) => (
        <Die 
            value={die.value}  
            key={die.id} 
            isHeld={die.isHeld} 
            hold={()=> hold(die.id)}
        />
    ))

    function rollDice(){
        setDice(prevDice => prevDice.map(die => {
            if(die.isHeld){
                return die
            }
            return {
                ...die, 
                value: Math.floor(Math.random() * 6) + 1
            }
        }))
    }
    
    function hold(id){
        setDice(prevDice => prevDice.map(die => {
            if(die.id === id){
                return {...die, isHeld: !die.isHeld}
            }
            return die
        }))
    }
    
    return (
        <>
            {gameWon && <Confetti />}
            <main>
                <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
                </div>
                <h1 className="title">Tenzies</h1>
                <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
                <div className="dice-container">
                    {newDiceElements}
                </div>
                <button ref={buttonRef} className="roll-dice" onClick={gameWon ? newGame : rollDice}>{gameWon ? "New Game" : "Roll Dice"}</button>
            </main>
        </>
    )
}

function generateAllNewDice(){
    const array = []
    for(let i=0; i<10; i++){
        let num = Math.floor(Math.random() * 6) + 1
        let dice = {value: num, isHeld: false, id: i}
        array.push(dice)
    }
    
    return array
}

