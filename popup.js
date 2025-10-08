// Voice Internet Companion - Popup Script
class VoiceCompanion {
    constructor() {
        this.isListening = false;
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.currentLanguage = 'en';
        this.voiceSpeed = 1.0;
        
        this.initializeElements();
        this.setupEventListeners();
        this.loadSettings();
    }
    
    initializeElements() {
        this.startBtn = document.getElementById('startListening');
        this.stopBtn = document.getElementById('stopListening');
        this.statusText = document.getElementById('statusText');
        this.transcript = document.getElementById('transcript');
        this.languageSelect = document.getElementById('language');
        this.voiceSpeedSlider = document.getElementById('voiceSpeed');
        this.speedValue = document.getElementById('speedValue');
        this.actionButtons = document.querySelectorAll('.action-btn');
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startListening());
        this.stopBtn.addEventListener('click', () => this.stopListening());
        
        this.languageSelect.addEventListener('change', (e) => {
            this.currentLanguage = e.target.value;
            this.saveSettings();
        });
        
        this.voiceSpeedSlider.addEventListener('input', (e) => {
            this.voiceSpeed = parseFloat(e.target.value);
            this.speedValue.textContent = `${this.voiceSpeed}x`;
            this.saveSettings();
        });
        
        this.actionButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                this.handleQuickAction(action);
            });
        });
    }
    
    async startListening() {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            this.updateStatus('Speech recognition not supported in this browser', 'error');
            return;
        }
        
        try {
            this.isListening = true;
            this.updateUI();
            this.updateStatus('Listening... Speak now', 'listening');
            
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = true;
            this.recognition.lang = this.getLanguageCode();
            
            this.recognition.onstart = () => {
                this.updateStatus('Listening... Speak now', 'listening');
            };
            
            this.recognition.onresult = (event) => {
                let finalTranscript = '';
                let interimTranscript = '';
                
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalTranscript += transcript;
                    } else {
                        interimTranscript += transcript;
                    }
                }
                
                this.transcript.textContent = finalTranscript || interimTranscript;
                
                if (finalTranscript) {
                    this.processVoiceCommand(finalTranscript);
                }
            };
            
            this.recognition.onerror = (event) => {
                this.updateStatus(`Error: ${event.error}`, 'error');
                this.stopListening();
            };
            
            this.recognition.onend = () => {
                this.stopListening();
            };
            
            this.recognition.start();
            
        } catch (error) {
            this.updateStatus(`Error starting voice recognition: ${error.message}`, 'error');
            this.stopListening();
        }
    }
    
    stopListening() {
        this.isListening = false;
        this.updateUI();
        this.updateStatus('Ready to help you navigate the web');
        
        if (this.recognition) {
            this.recognition.stop();
        }
    }
    
    async processVoiceCommand(command) {
        this.updateStatus('Processing your request...', 'processing');
        
        try {
            // Send command to background script for AI processing
            const response = await chrome.runtime.sendMessage({
                type: 'PROCESS_VOICE_COMMAND',
                command: command,
                language: this.currentLanguage
            });
            
            if (response.success) {
                this.updateStatus('Command processed successfully');
                this.speak(response.message);
            } else {
                this.updateStatus('Sorry, I couldn\'t process that command', 'error');
            }
        } catch (error) {
            this.updateStatus('Error processing command', 'error');
            console.error('Error processing voice command:', error);
        }
    }
    
    async handleQuickAction(action) {
        const actions = {
            translate: 'Translate this page to my preferred language',
            read: 'Read the main content of this page aloud',
            search: 'Help me search for information',
            navigate: 'Help me navigate to a specific website'
        };
        
        const command = actions[action];
        if (command) {
            this.transcript.textContent = command;
            await this.processVoiceCommand(command);
        }
    }
    
    speak(text) {
        if (this.synthesis.speaking) {
            this.synthesis.cancel();
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = this.voiceSpeed;
        utterance.lang = this.getLanguageCode();
        
        // Try to use a natural voice
        const voices = this.synthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.lang.startsWith(this.currentLanguage) && 
            voice.name.includes('Natural')
        );
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }
        
        this.synthesis.speak(utterance);
    }
    
    getLanguageCode() {
        const languageMap = {
            'en': 'en-US',
            'es': 'es-ES',
            'fr': 'fr-FR',
            'de': 'de-DE',
            'zh': 'zh-CN',
            'ar': 'ar-SA',
            'hi': 'hi-IN'
        };
        return languageMap[this.currentLanguage] || 'en-US';
    }
    
    updateStatus(message, type = 'normal') {
        this.statusText.textContent = message;
        this.statusText.className = `status-text ${type}`;
        
        if (type === 'listening') {
            this.statusText.classList.add('listening');
        } else {
            this.statusText.classList.remove('listening');
        }
    }
    
    updateUI() {
        this.startBtn.disabled = this.isListening;
        this.stopBtn.disabled = !this.isListening;
        
        if (this.isListening) {
            this.startBtn.classList.add('listening');
        } else {
            this.startBtn.classList.remove('listening');
        }
    }
    
    loadSettings() {
        chrome.storage.sync.get(['language', 'voiceSpeed'], (result) => {
            if (result.language) {
                this.currentLanguage = result.language;
                this.languageSelect.value = result.language;
            }
            if (result.voiceSpeed) {
                this.voiceSpeed = result.voiceSpeed;
                this.voiceSpeedSlider.value = result.voiceSpeed;
                this.speedValue.textContent = `${result.voiceSpeed}x`;
            }
        });
    }
    
    saveSettings() {
        chrome.storage.sync.set({
            language: this.currentLanguage,
            voiceSpeed: this.voiceSpeed
        });
    }
}

// Initialize the voice companion when the popup loads
document.addEventListener('DOMContentLoaded', () => {
    new VoiceCompanion();
});
