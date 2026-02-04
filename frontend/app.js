class PasswordGenerator {
    constructor() {
        this.charsets = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
        };
        this.ambiguousChars = 'il1Lo0O';

        this.elements = {
            output: document.getElementById('password-output'),
            lengthSlider: document.getElementById('length-slider'),
            lengthValue: document.getElementById('length-value'),
            regenerateBtn: document.getElementById('regenerate-btn'),
            copyBtn: document.getElementById('copy-btn'),
            checkboxes: {
                uppercase: document.getElementById('uppercase'),
                lowercase: document.getElementById('lowercase'),
                numbers: document.getElementById('numbers'),
                symbols: document.getElementById('symbols')
            },
            excludeAmbiguous: document.getElementById('exclude-ambiguous'),
            strengthBar: document.getElementById('strength-bar'),
            strengthText: document.getElementById('strength-text'),
            langToggle: document.getElementById('lang-toggle'),
            historyList: document.getElementById('password-history-list'),
            clearHistoryBtn: document.getElementById('clear-history'),
            toast: document.getElementById('toast'),
            toastMessage: document.getElementById('toast-message')
        };

        this.language = {
            tr: {
                app_title: "Şifre Oluşturucu",
                app_heading: "Şifre Oluşturucu",
                length_label: "UZUNLUK",
                copy_button: "KOPYALA",
                copied: "Kopyalandı",
                strength_text_default: "---",
                strength_text_weak: "ZAYIF",
                strength_text_medium: "ORTA",
                strength_text_strong: "GÜÇLÜ",
                strength_text_very_strong: "ÇOK GÜÇLÜ",
                history_title: "GEÇMİŞ",
                exclude_ambiguous: "KARIŞIK KARAKTERLERİ ÇIKAR",
                exclude_ambiguous_help: "(i, l, 1, L, o, 0, O) gibi karıştırılabilecek karakterleri şifrede kullanmaz.",
                click_to_copy: "Kopyalamak için Tıkla",
                uppercase: "ABC",
                lowercase: "abc",
                numbers: "123",
                symbols: "!#$",
                lang_toggle: "English"
            },
            en: {
                app_title: "Password Generator",
                app_heading: "Password Generator",
                length_label: "LENGTH",
                copy_button: "COPY",
                copied: "Copied",
                strength_text_default: "---",
                strength_text_weak: "WEAK",
                strength_text_medium: "MEDIUM",
                strength_text_strong: "STRONG",
                strength_text_very_strong: "VERY STRONG",
                history_title: "HISTORY",
                exclude_ambiguous: "EXCLUDE AMBIGUOUS CHARS",
                exclude_ambiguous_help: "Excludes confusing characters like (i, l, 1, L, o, 0, O).",
                click_to_copy: "Click to Copy",
                uppercase: "ABC",
                lowercase: "abc",
                numbers: "123",
                symbols: "!#$",
                lang_toggle: "Türkçe"
            }
        };

        this.currentLang = 'en';
        this.history = JSON.parse(localStorage.getItem('passwordHistory')) || [];
        this.maxHistory = 18;

        if (this.history.length > this.maxHistory) {
            this.history = this.history.slice(0, this.maxHistory);
            this.saveHistory();
        }

        this.init();
    }

    init() {
        this.bindEvents();
        this.bindShortcuts();
        this.updateLengthDisplay();
        this.loadLanguage();
        this.renderHistory();
        this.generatePassword();
    }

    bindEvents() {
        this.elements.lengthSlider.addEventListener('input', () => {
            this.updateLengthDisplay();
            this.generatePassword();
        });

        this.elements.regenerateBtn.addEventListener('click', () => {
            const icon = this.elements.regenerateBtn.querySelector('svg');
            icon.style.transition = 'none';
            icon.style.transform = 'rotate(0deg)';
            setTimeout(() => {
                icon.style.transition = 'transform 0.4s ease';
                icon.style.transform = 'rotate(180deg)';
            }, 10);
            this.generatePassword();
        });

        this.elements.copyBtn.addEventListener('click', () => this.copyToClipboard());
        this.elements.langToggle.addEventListener('click', () => this.toggleLanguage());
        this.elements.clearHistoryBtn.addEventListener('click', () => this.clearHistory());

        Object.values(this.elements.checkboxes).forEach(checkbox => {
            checkbox.addEventListener('change', () => this.generatePassword());
        });

        this.elements.excludeAmbiguous.addEventListener('change', () => this.generatePassword());

        this.elements.historyList.addEventListener('click', (e) => {
            if (e.target.closest('.history-item')) {
                const password = e.target.closest('.history-item').textContent;
                this.copyToClipboard(password);
            }
        });

        const githubBtn = document.getElementById('github-btn');
        if (githubBtn) {
            githubBtn.addEventListener('click', () => {
                window.electronAPI.openExternal('https://github.com/yusufcolakmedya');
            });
        }

        const donateBtn = document.getElementById('donate-btn');
        if (donateBtn) {
            donateBtn.addEventListener('click', () => {
                window.electronAPI.openExternal('https://buymeacoffee.com/yusufcolakmedya');
            });
        }
    }

    bindShortcuts() {
        document.addEventListener('keydown', (e) => {
            if ((e.code === 'Space' || e.code === 'Enter') && document.activeElement !== this.elements.output && document.activeElement.tagName !== 'BUTTON') {
                e.preventDefault();
                this.elements.regenerateBtn.click();
            }

            if ((e.ctrlKey || e.metaKey) && e.code === 'KeyC') {
                if (!window.getSelection().toString()) {
                    this.copyToClipboard();
                }
            }

            if (e.code === 'Escape') {
                this.elements.toast.classList.add('hidden');
            }
        });
    }

    updateLengthDisplay() {
        this.elements.lengthValue.textContent = this.elements.lengthSlider.value;
    }

    generatePassword() {
        const length = parseInt(this.elements.lengthSlider.value, 10);
        let allowedChars = '';
        let password = '';
        const selectedOptions = [];

        if (this.elements.checkboxes.uppercase.checked) {
            allowedChars += this.charsets.uppercase;
            selectedOptions.push(this.charsets.uppercase);
        }
        if (this.elements.checkboxes.lowercase.checked) {
            allowedChars += this.charsets.lowercase;
            selectedOptions.push(this.charsets.lowercase);
        }
        if (this.elements.checkboxes.numbers.checked) {
            allowedChars += this.charsets.numbers;
            selectedOptions.push(this.charsets.numbers);
        }
        if (this.elements.checkboxes.symbols.checked) {
            allowedChars += this.charsets.symbols;
            selectedOptions.push(this.charsets.symbols);
        }

        if (this.elements.excludeAmbiguous.checked) {
            allowedChars = allowedChars.split('').filter(char => !this.ambiguousChars.includes(char)).join('');
            for (let i = 0; i < selectedOptions.length; i++) {
                selectedOptions[i] = selectedOptions[i].split('').filter(char => !this.ambiguousChars.includes(char)).join('');
            }
        }

        if (allowedChars.length === 0) {
            this.elements.output.value = "";
            this.updateStrength(0);
            return;
        }

        for (let i = 0; i < selectedOptions.length && i < length; i++) {
            const charSet = selectedOptions[i];
            if (charSet.length > 0) {
                const randomIndex = Math.floor(Math.random() * charSet.length);
                password += charSet[randomIndex];
            }
        }

        const remainingLength = length - password.length;
        for (let i = 0; i < remainingLength; i++) {
            const randomIndex = Math.floor(Math.random() * allowedChars.length);
            password += allowedChars[randomIndex];
        }

        password = password.split('').sort(() => Math.random() - 0.5).join('');

        this.elements.output.value = password;
        this.updateStrength(password.length);
        this.addToHistory(password);
    }

    addToHistory(password) {
        if (!password) return;
        if (this.history.length > 0 && this.history[0] === password) return;

        this.history.unshift(password);
        if (this.history.length > this.maxHistory) {
            this.history.pop();
        }
        this.saveHistory();
        this.renderHistory();
    }

    saveHistory() {
        localStorage.setItem('passwordHistory', JSON.stringify(this.history));
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.renderHistory();
    }

    renderHistory() {
        this.elements.historyList.innerHTML = '';
        if (this.history.length === 0) return;

        this.history.forEach(pass => {
            const li = document.createElement('li');
            li.className = 'history-item';
            li.textContent = pass;
            li.setAttribute('data-hover-text', this.language[this.currentLang].click_to_copy);
            this.elements.historyList.appendChild(li);
        });
    }

    updateStrength(length) {
        let entropy = 0;
        let poolSize = 0;

        if (this.elements.checkboxes.uppercase.checked) poolSize += 26;
        if (this.elements.checkboxes.lowercase.checked) poolSize += 26;
        if (this.elements.checkboxes.numbers.checked) poolSize += 10;
        if (this.elements.checkboxes.symbols.checked) poolSize += 30;
        if (this.elements.excludeAmbiguous.checked && poolSize > 0) poolSize -= 7;

        if (poolSize > 0) entropy = length * (Math.log2(poolSize));

        let strengthText = this.language[this.currentLang].strength_text_default;
        let color = '#3e3e42';

        if (entropy > 120) {
            strengthText = this.language[this.currentLang].strength_text_very_strong;
            color = '#4ec9b0';
        } else if (entropy >= 80) {
            strengthText = this.language[this.currentLang].strength_text_strong;
            color = '#007acc';
        } else if (entropy >= 50) {
            strengthText = this.language[this.currentLang].strength_text_medium;
            color = '#ce9178';
        } else if (entropy > 0) {
            strengthText = this.language[this.currentLang].strength_text_weak;
            color = '#f48771';
        }

        const maxEntropy = 150;
        const visualStrength = Math.min(100, Math.max(2, (entropy / maxEntropy) * 100));

        this.elements.strengthBar.style.width = `${visualStrength}%`;
        this.elements.strengthBar.style.backgroundColor = color;
        this.elements.strengthText.textContent = strengthText;
    }

    copyToClipboard(textToCopy = null) {
        const password = textToCopy || this.elements.output.value;
        if (!password || password.length === 0) return;

        navigator.clipboard.writeText(password).then(() => {
            this.showToast();
        }).catch(err => {
            console.error('Kopyalama hatası:', err);
        });
    }

    showToast() {
        const toast = this.elements.toast;
        const msg = this.elements.toastMessage;
        msg.textContent = this.language[this.currentLang].copied;

        toast.classList.remove('hidden');
        toast.style.display = 'flex';

        if (this.toastTimeout) clearTimeout(this.toastTimeout);
        this.toastTimeout = setTimeout(() => {
            toast.classList.add('hidden');
        }, 2000);
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'tr' ? 'en' : 'tr';
        this.loadLanguage();
        this.renderHistory();
        this.updateStrength(this.elements.output.value.length);
    }

    loadLanguage() {
        const langData = this.language[this.currentLang];
        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (langData[key]) element.textContent = langData[key];
        });
        const langSpan = this.elements.langToggle.querySelector('span');
        if (langSpan) {
            langSpan.textContent = langData.lang_toggle;
        } else {
            this.elements.langToggle.textContent = langData.lang_toggle;
        }
        this.elements.langToggle.setAttribute('data-lang-current', this.currentLang);
        document.querySelector('html').setAttribute('lang', this.currentLang);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PasswordGenerator();
});