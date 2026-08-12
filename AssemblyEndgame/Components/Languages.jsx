import { languages } from "../languages"

export default function Languages({ lostCount }){
    const programmingLanguages = languages.map((language, index) => {
        const styles = {
            backgroundColor: language.backgroundColor,
            color: language.color
        }
        const isLost = index < lostCount
        return (
            <span 
                className={`chip ${isLost && "lost"}`} 
                style={styles} 
                key={language.name}
            >
                {language.name}
            </span>
        )
    })
    return (
        <section className="language-chips">
            {programmingLanguages}
        </section>
    )
}