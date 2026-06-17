// const rock = document.getElementById("rock")
// const paper = document.getElementById("paper")
// const Scissor = document.getElementById("Scissor")

const container = document.querySelector(".container")
const playerdispaly = document.createElement('p')
const computerdispaly = document.createElement('p')
const resultdispaly = document.createElement('h2')
const playerscoredispaly = document.createElement('p')
const computerscoredispaly = document.createElement('p')
const tiescoredispaly = document.createElement('p')

let choices = ["👊", "✋", "✌️"]
let playerscore = 0
let computerscore = 0
let tie = 0



function playgame(playermove) {

    let computermove = choices[Math.floor(Math.random() * 3)]
    let result = ''
    if (playermove === computermove) {
        result = "IT'S A TIE!"
        tie++
    }

    else {
        switch (playermove) {
            case '👊':
                result = (computermove === choices[2]) ? 'YOU WIN!' : 'COMPUTER WIN!'
                if (result === 'YOU WIN!') {
                    playerscore++
                }
                else {
                    computerscore++
                }
                break
            case '✋':
                result = (computermove === choices[0]) ? 'YOU WIN!' : 'COMPUTER WIN!'
                if (result === 'YOU WIN!') {
                    playerscore++
                }
                else {
                    computerscore++
                }
                break
            case '✌️':
                result = (computermove === choices[1]) ? 'YOU WIN!' : 'COMPUTER WIN!'
                if (result === 'YOU WIN!') {
                    playerscore++
                }
                else {
                    computerscore++
                }
                break
        }
    }

    resultdispaly.classList.remove("greentext", "redtext")

    switch (result) {
        case 'YOU WIN!':
            resultdispaly.classList.add("greentext")
            break
        case 'COMPUTER WIN!':
            resultdispaly.classList.add("redtext")
            break
    }

    playerdispaly.textContent = "player choise:" + playermove
    computerdispaly.textContent = "computer choise:" + computermove
    resultdispaly.textContent = result
    playerscoredispaly.textContent = "playerscore:" + playerscore
    computerscoredispaly.textContent = "computerscore:" + computerscore
    tiescoredispaly.textContent = "tiescore" + tie
    container.append(playerdispaly, computerdispaly, resultdispaly, playerscoredispaly, computerscoredispaly, tiescoredispaly)
}