import React from "react"
import { languages } from "./languages"
import clsx from 'clsx';
import { getFarewellText, getRandomWord } from "./utils"
import Confetti from 'react-confetti'


/**
 * Challenge: Bid farewell to each programming language
 * as it gets erased from existance 👋😭
 * 
 * Use the `getFarewellText` function from the new utils.js
 * file to generate the text.
 * 
 * Check hint.md if you're feeling stuck, but do your best
 * to solve the challenge without the hint! 🕵️
 */



export default function Hangman() {
   
    const [currentWord, setCurrentWord] = React.useState(() => getRandomWord()) 
    const [guessedLetters, setGuessLetters] = React.useState([])
    const wrongGuessCount = guessedLetters.filter(letter => !currentWord.toUpperCase().includes(letter)).length
    const lastGuessedLetter = guessedLetters.at(-1)
    const lastWrongLanguageText = guessedLetters.length>0 && !currentWord.toUpperCase().split("").includes(lastGuessedLetter) ? getFarewellText(languages[wrongGuessCount - 1].name):null
    const isGameWon = currentWord.toUpperCase().split("").every(letter => guessedLetters.includes(letter))  
    const isGameLost = wrongGuessCount >= languages.length - 1
    const isGameOver = isGameLost || isGameWon
    const languagesEls = languages.map((language, index) => {
        const isLost = wrongGuessCount > index
       
        return (
                    <span className={clsx("chip", {lost: isLost})} key={language.name} style={{backgroundColor: language.backgroundColor, color: language.color}}>{language.name}</span>
                )})

    const letters =  currentWord.toUpperCase().split("").map((letter, index) => (
                    <span key={index} className={clsx("letter-box", {missed: !guessedLetters.includes(letter) && isGameLost})}>{guessedLetters.includes(letter) || isGameLost? letter : ""}</span>
                ))
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

    function addGuessedLetter(letter) {
        setGuessLetters(prev => (prev.includes(letter)? prev : [...prev, letter]))
    }
    function startNewGame() {
        setCurrentWord(getRandomWord())
        setGuessLetters([])
    }
    const keyboardEls = alphabet.map(letter => {
        const isGuessed = guessedLetters.includes(letter)
        const isRevealed = currentWord.toUpperCase().includes(letter)

                    return (
                    <button onClick={() => addGuessedLetter(letter)} key={letter} className={clsx("keyboard-button", {
                        revealed: isGuessed && isRevealed,
                        wrong: isGuessed && !isRevealed
                     })
                    }
                    disabled={isGameOver}
                    aria-disabled={guessedLetters.includes(letter)}
                    aria-label={`Letter ${letter}`}
                    >{letter}</button>)
                })

    function renderGameStatus() {
        if (!isGameOver) {
                return <p>{lastWrongLanguageText}</p>
        }

        if (isGameWon) {
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )
        } else {
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )
        }
    }
    
    return (
        <main>
          <header>
            <h1>Assembly: Endgame</h1>
            <p className="instructions">Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
          </header>
          <section 
                aria-live="polite" 
                role="status" 
                className={clsx("status-section", {miss: lastWrongLanguageText && !isGameLost && !isGameWon, lost: isGameLost, won: isGameWon})}>
            {renderGameStatus()}
          </section>
          <section className="language-chips">
            {languagesEls}
            </section>
            <section className="word-container">
                {letters}
                </section>
         
            {/* Combined visually-hidden aria-live region for status updates */}
            <section 
                className="sr-only" 
                aria-live="polite" 
                role="status"
            >
                <p>
                    {currentWord.includes(lastGuessedLetter) ? 
                        `Correct! The letter ${lastGuessedLetter} is in the word.` : 
                        `Sorry, the letter ${lastGuessedLetter} is not in the word.`
                    }
                    You have {languages.length - wrongGuessCount} attempts left.
                </p>
                <p>Current word: {currentWord.split("").map(letter => 
                guessedLetters.includes(letter) ? letter + "." : "blank.")
                .join(" ")}</p>
            
            </section>
            <section className="keyboard-container">
                {keyboardEls}
            </section>
            {isGameOver && <button className="new-game" onClick={startNewGame}>New Game</button>}
            {isGameWon && <Confetti 
                            recycle={false}
                            numberOfPieces={2000}/>}
        </main>
    )
}
