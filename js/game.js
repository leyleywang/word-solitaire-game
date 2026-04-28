import { isValidWord, getRandomWord } from './words.js';

class WordSolitaireGame {
    constructor() {
        this.currentLevel = 1;
        this.maxLevel = 10;
        this.baseTime = 10;
        this.currentWord = '';
        this.timer = null;
        this.timeLeft = 0;
        this.isGameOver = false;
        this.isGameWon = false;
    }

    init() {
        this.startNewGame();
    }

    startNewGame() {
        this.currentLevel = 1;
        this.isGameOver = false;
        this.isGameWon = false;
        this.generateNewWord();
        this.startLevel();
    }

    generateNewWord() {
        this.currentWord = getRandomWord();
    }

    getCurrentTimeLimit() {
        return this.baseTime - (this.currentLevel - 1) * 0.5;
    }

    startLevel() {
        this.stopTimer();
        this.timeLeft = this.getCurrentTimeLimit();
        this.isGameOver = false;
        this.startTimer();
    }

    startTimer() {
        this.stopTimer();
        this.timer = setInterval(() => {
            this.timeLeft -= 0.1;
            if (this.timeLeft <= 0) {
                this.timeLeft = 0;
                this.gameOver('时间耗尽');
            }
        }, 100);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    submitWord(word) {
        if (this.isGameOver || this.isGameWon) {
            return { success: false, message: '游戏已结束' };
        }

        const trimmedWord = word.trim();
        
        if (!trimmedWord) {
            return { success: false, message: '请输入词语' };
        }

        if (trimmedWord.length < 2) {
            return { success: false, message: '词语长度至少为2个字' };
        }

        const lastChar = this.currentWord.charAt(this.currentWord.length - 1);
        const firstChar = trimmedWord.charAt(0);

        if (firstChar !== lastChar) {
            return { 
                success: false, 
                message: `词语的第一个字必须是"${lastChar}"` 
            };
        }

        if (!isValidWord(trimmedWord)) {
            return { success: false, message: '接龙失败，请重新输入' };
        }

        this.currentWord = trimmedWord;
        this.nextLevel();
        return { success: true, message: '接龙成功！' };
    }

    nextLevel() {
        if (this.currentLevel >= this.maxLevel) {
            this.gameWon();
        } else {
            this.currentLevel++;
            this.startLevel();
        }
    }

    gameOver(reason) {
        this.isGameOver = true;
        this.stopTimer();
    }

    gameWon() {
        this.isGameWon = true;
        this.stopTimer();
    }

    giveUp() {
        this.gameOver('放弃游戏');
    }

    restart() {
        this.startNewGame();
    }

    getGameState() {
        return {
            currentLevel: this.currentLevel,
            maxLevel: this.maxLevel,
            currentWord: this.currentWord,
            timeLeft: this.timeLeft,
            timeLeftDisplay: this.timeLeft.toFixed(1),
            isGameOver: this.isGameOver,
            isGameWon: this.isGameWon
        };
    }
}

export default WordSolitaireGame;