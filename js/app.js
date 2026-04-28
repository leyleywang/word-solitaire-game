import WordSolitaireGame from './game.js';

class App {
    constructor() {
        this.game = new WordSolitaireGame();
        this.modalShown = false;
        this.initDOM();
        this.bindEvents();
        this.startGame();
    }

    initDOM() {
        this.currentLevelEl = document.getElementById('current-level');
        this.timeLeftEl = document.getElementById('time-left');
        this.currentWordEl = document.getElementById('current-word');
        this.userInputEl = document.getElementById('user-input');
        this.submitBtn = document.getElementById('submit-btn');
        this.giveUpBtn = document.getElementById('give-up-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.messageEl = document.getElementById('message');
        this.gameOverModal = document.getElementById('game-over-modal');
        this.modalTitleEl = document.getElementById('modal-title');
        this.modalMessageEl = document.getElementById('modal-message');
        this.modalRestartBtn = document.getElementById('modal-restart-btn');
        this.bodyEl = document.body;
    }

    bindEvents() {
        this.submitBtn.addEventListener('click', () => this.handleSubmit());
        
        this.userInputEl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSubmit();
            }
        });

        this.giveUpBtn.addEventListener('click', () => this.handleGiveUp());
        
        this.restartBtn.addEventListener('click', () => this.handleRestart());
        
        this.modalRestartBtn.addEventListener('click', () => this.handleRestart());
    }

    startGame() {
        this.modalShown = false;
        this.game.init();
        this.updateUI();
        this.startUpdateLoop();
        this.userInputEl.focus();
    }

    startUpdateLoop() {
        if (this.updateLoop) {
            clearInterval(this.updateLoop);
        }
        this.updateLoop = setInterval(() => {
            this.updateTimeDisplay();
            this.checkGameState();
        }, 100);
    }

    updateUI() {
        const state = this.game.getGameState();
        
        this.currentLevelEl.textContent = state.currentLevel;
        this.currentWordEl.textContent = state.currentWord;
        this.timeLeftEl.textContent = state.timeLeftDisplay;
        this.updateBackground(state.currentLevel);
        this.clearMessage();
    }

    updateTimeDisplay() {
        const state = this.game.getGameState();
        this.timeLeftEl.textContent = state.timeLeftDisplay;
        
        if (state.timeLeft <= 3) {
            this.timeLeftEl.style.color = '#F44336';
        } else {
            this.timeLeftEl.style.color = '#2196F3';
        }
    }

    updateBackground(level) {
        for (let i = 1; i <= 10; i++) {
            this.bodyEl.classList.remove(`level-${i}`);
        }
        this.bodyEl.classList.add(`level-${level}`);
    }

    handleSubmit() {
        const word = this.userInputEl.value;
        const result = this.game.submitWord(word);
        
        this.userInputEl.value = '';
        this.userInputEl.focus();
        
        if (result.success) {
            this.showSuccessMessage(result.message);
            this.updateUI();
        } else {
            this.showErrorMessage(result.message);
            
            if (result.message === '接龙失败，请重新输入') {
                this.showGameOverModal('游戏结束', result.message);
            }
        }
    }

    handleGiveUp() {
        this.game.giveUp();
        this.showGameOverModal('游戏结束', '您已放弃游戏');
    }

    handleRestart() {
        this.hideGameOverModal();
        this.startGame();
    }

    checkGameState() {
        if (this.modalShown) {
            return;
        }
        
        const state = this.game.getGameState();
        
        if (state.isGameOver && !state.isGameWon) {
            this.showGameOverModal('游戏结束', '时间耗尽，接龙失败！');
        } else if (state.isGameWon) {
            this.showGameOverModal('恭喜通关！', `您成功完成了全部${state.maxLevel}关！`);
        }
    }

    showSuccessMessage(message) {
        this.messageEl.textContent = message;
        this.messageEl.className = 'message success';
    }

    showErrorMessage(message) {
        this.messageEl.textContent = message;
        this.messageEl.className = 'message error';
    }

    clearMessage() {
        this.messageEl.textContent = '';
        this.messageEl.className = 'message';
    }

    showGameOverModal(title, message) {
        if (this.modalShown) {
            return;
        }
        
        this.modalShown = true;
        this.modalTitleEl.textContent = title;
        this.modalMessageEl.textContent = message;
        this.gameOverModal.classList.remove('hidden');
        this.game.stopTimer();
        
        if (this.updateLoop) {
            clearInterval(this.updateLoop);
            this.updateLoop = null;
        }
    }

    hideGameOverModal() {
        this.modalShown = false;
        this.gameOverModal.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});