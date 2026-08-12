import { getFarewellText } from "../utilis"

export default function Status({ isGameOver, isGameWon, lostLanguage }){
    if(isGameOver){
        return (
            <section className={`game-status ${isGameWon ? "won" : "lost"}`}>
                {isGameWon ? 
                    <>
                        <h1>You win!</h1>
                        <p>Well done!</p>
                    </>:
                    <>                
                        <h1>Game over!</h1>
                        <p>You lose! Better start learning Assembly!</p>
                    </>
                }
            </section>
        )
    }
    else if(lostLanguage){
        return (
            <section className={`game-status farewell-message`}>
                <h1>{getFarewellText(lostLanguage)}</h1>
            </section>
        )
    }

    return null
}