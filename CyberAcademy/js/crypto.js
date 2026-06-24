// Add these variables inside PlayerState.hasAwardedCrypto to handle data serialization
// numDb: false, numDh: false, numBh: false

// Add these parsing routines inside CryptoModule:

    // 1. DENARY <=> BINARY TRANSLATOR
    translateDb() {
        const input = document.getElementById('num-db-input').value.trim();
        const mode = document.getElementById('num-db-mode').value;
        const outBox = document.getElementById('num-db-output');
        outBox.classList.remove('error-glow');

        if (!input) {
            this.showError(outBox, "ERROR: Empty data channel.");
            return;
        }

        if (mode === 'd2b') {
            if (!/^\d+$/.test(input)) {
                this.showError(outBox, "ERROR: Invalid Denary format (integers 0-9 only).");
                return;
            }
            outBox.innerText = parseInt(input, 10).toString(2);
        } else {
            if (!/^[01]+$/.test(input)) {
                this.showError(outBox, "ERROR: Invalid Binary structure (characters must be 0 or 1).");
                return;
            }
            outBox.innerText = parseInt(input, 2).toString(10);
        }
        this.triggerTranslatorReward('numDb');
    },

    // 2. DENARY <=> HEXADECIMAL TRANSLATOR
    translateDh() {
        const input = document.getElementById('num-dh-input').value.trim();
        const mode = document.getElementById('num-dh-mode').value;
        const outBox = document.getElementById('num-dh-output');
        outBox.classList.remove('error-glow');

        if (!input) {
            this.showError(outBox, "ERROR: Empty data channel.");
            return;
        }

        if (mode === 'd2h') {
            if (!/^\d+$/.test(input)) {
                this.showError(outBox, "ERROR: Invalid Denary format.");
                return;
            }
            outBox.innerText = parseInt(input, 10).toString(16).toUpperCase();
        } else {
            if (!/^[0-9A-Fa-f]+$/.test(input)) {
                this.showError(outBox, "ERROR: Invalid Hexadecimal formatting spectrum.");
                return;
            }
            outBox.innerText = parseInt(input, 16).toString(10);
        }
        this.triggerTranslatorReward('numDh');
    },

    // 3. BINARY <=> HEXADECIMAL TRANSLATOR
    translateBh() {
        const input = document.getElementById('num-bh-input').value.trim();
        const mode = document.getElementById('num-bh-mode').value;
        const outBox = document.getElementById('num-bh-output');
        outBox.classList.remove('error-glow');

        if (!input) {
            this.showError(outBox, "ERROR: Empty data channel.");
            return;
        }

        if (mode === 'b2h') {
            if (!/^[01]+$/.test(input)) {
                this.showError(outBox, "ERROR: Input structural parameters mismatch binary format.");
                return;
            }
            outBox.innerText = parseInt(input, 2).toString(16).toUpperCase();
        } else {
            if (!/^[0-9A-Fa-f]+$/.test(input)) {
                this.showError(outBox, "ERROR: Input structural parameters mismatch base-16 criteria.");
                return;
            }
            outBox.innerText = parseInt(input, 16).toString(2);
        }
        this.triggerTranslatorReward('numBh');
    },

    showError(element, message) {
        if(typeof SoundFX !== 'undefined') SoundFX.play('error');
        element.classList.add('error-glow');
        element.innerText = message;
    },

    triggerTranslatorReward(key) {
        if (!PlayerState.hasAwardedCrypto) {
            PlayerState.hasAwardedCrypto = { encrypt: false, decrypt: false, passGen: false, hashGen: false, numDb: false, numDh: false, numBh: false };
        }
        
        if (PlayerState.hasAwardedCrypto[key]) return;
        PlayerState.hasAwardedCrypto[key] = true;
        
        PlayerState.addXp(10);
        
        // Milestone condition checklist evaluation
        if (PlayerState.hasAwardedCrypto.numDb && PlayerState.hasAwardedCrypto.numDh && PlayerState.hasAwardedCrypto.numBh) {
            if (!PlayerState.unlockedAchievements.includes("number_wizard")) {
                PlayerState.unlockedAchievements.push("number_wizard");
                if(typeof SoundFX !== 'undefined') SoundFX.play('success');
            }
        }
        PlayerState.save();
    },