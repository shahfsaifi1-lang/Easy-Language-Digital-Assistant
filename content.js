// Voice Internet Companion - Content Script
// This script runs on web pages to provide accessibility features

class VoiceCompanionContent {
    constructor() {
        this.isActive = false;
        this.overlay = null;
        this.setupMessageHandlers();
        this.initializeAccessibilityFeatures();
    }
    
    setupMessageHandlers() {
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            this.handleMessage(request, sender, sendResponse);
            return true;
        });
    }
    
    handleMessage(request, sender, sendResponse) {
        switch (request.type) {
            case 'TOGGLE_OVERLAY':
                this.toggleOverlay();
                sendResponse({ success: true });
                break;
                
            case 'HIGHLIGHT_ELEMENT':
                this.highlightElement(request.selector);
                sendResponse({ success: true });
                break;
                
            case 'READ_ELEMENT':
                const text = this.readElement(request.selector);
                sendResponse({ success: true, text: text });
                break;
                
            case 'TRANSLATE_PAGE':
                this.translatePage(request.targetLanguage);
                sendResponse({ success: true });
                break;
                
            default:
                sendResponse({ success: false, message: 'Unknown command' });
        }
    }
    
    initializeAccessibilityFeatures() {
        // Add keyboard shortcuts for accessibility
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.altKey && e.key === 'v') {
                this.toggleOverlay();
            }
        });
        
        // Add ARIA labels to interactive elements that don't have them
        this.enhanceAccessibility();
    }
    
    enhanceAccessibility() {
        // Add ARIA labels to buttons without text
        const buttons = document.querySelectorAll('button:not([aria-label]):not([title])');
        buttons.forEach((button, index) => {
            if (!button.textContent.trim()) {
                button.setAttribute('aria-label', `Button ${index + 1}`);
            }
        });
        
        // Add ARIA labels to links without descriptive text
        const links = document.querySelectorAll('a:not([aria-label]):not([title])');
        links.forEach((link, index) => {
            if (!link.textContent.trim() || link.textContent.trim().length < 3) {
                const href = link.getAttribute('href');
                link.setAttribute('aria-label', `Link to ${href || 'page'}`);
            }
        });
        
        // Add focus indicators for keyboard navigation
        this.addFocusIndicators();
    }
    
    addFocusIndicators() {
        const style = document.createElement('style');
        style.textContent = `
            .voice-companion-focus {
                outline: 3px solid #667eea !important;
                outline-offset: 2px !important;
                box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3) !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    toggleOverlay() {
        if (this.overlay) {
            this.overlay.remove();
            this.overlay = null;
            this.isActive = false;
        } else {
            this.createOverlay();
            this.isActive = true;
        }
    }
    
    createOverlay() {
        this.overlay = document.createElement('div');
        this.overlay.id = 'voice-companion-overlay';
        this.overlay.innerHTML = `
            <div class="voice-companion-panel">
                <div class="voice-companion-header">
                    <h3>🎤 Voice Internet Companion</h3>
                    <button id="close-overlay" class="close-btn">×</button>
                </div>
                <div class="voice-companion-content">
                    <div class="accessibility-tools">
                        <button class="tool-btn" data-action="read-page">📖 Read Page</button>
                        <button class="tool-btn" data-action="translate">🌐 Translate</button>
                        <button class="tool-btn" data-action="highlight-links">🔗 Highlight Links</button>
                        <button class="tool-btn" data-action="simplify">✨ Simplify</button>
                    </div>
                    <div class="voice-status">
                        <div id="voice-status-text">Click any tool to get started</div>
                    </div>
                </div>
            </div>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            #voice-companion-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                z-index: 10000;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            
            .voice-companion-panel {
                background: white;
                border-radius: 12px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
            }
            
            .voice-companion-header {
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                padding: 20px;
                border-radius: 12px 12px 0 0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .voice-companion-header h3 {
                margin: 0;
                font-size: 18px;
            }
            
            .close-btn {
                background: none;
                border: none;
                color: white;
                font-size: 24px;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .voice-companion-content {
                padding: 20px;
            }
            
            .accessibility-tools {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 10px;
                margin-bottom: 20px;
            }
            
            .tool-btn {
                padding: 15px;
                border: 2px solid #e2e8f0;
                border-radius: 8px;
                background: white;
                color: #4a5568;
                font-size: 14px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
            }
            
            .tool-btn:hover {
                border-color: #667eea;
                background: #f7fafc;
                transform: translateY(-2px);
            }
            
            .voice-status {
                background: #f7fafc;
                border-radius: 8px;
                padding: 15px;
                text-align: center;
            }
            
            #voice-status-text {
                color: #4a5568;
                font-weight: 500;
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(this.overlay);
        
        // Add event listeners
        this.setupOverlayEventListeners();
    }
    
    setupOverlayEventListeners() {
        // Close button
        const closeBtn = this.overlay.querySelector('#close-overlay');
        closeBtn.addEventListener('click', () => this.toggleOverlay());
        
        // Tool buttons
        const toolBtns = this.overlay.querySelectorAll('.tool-btn');
        toolBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                this.handleToolAction(action);
            });
        });
        
        // Close on overlay click
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) {
                this.toggleOverlay();
            }
        });
    }
    
    async handleToolAction(action) {
        const statusText = this.overlay.querySelector('#voice-status-text');
        
        switch (action) {
            case 'read-page':
                statusText.textContent = 'Reading page content...';
                await this.readPageContent();
                break;
                
            case 'translate':
                statusText.textContent = 'Translating page...';
                await this.translatePage();
                break;
                
            case 'highlight-links':
                statusText.textContent = 'Highlighting interactive elements...';
                this.highlightInteractiveElements();
                break;
                
            case 'simplify':
                statusText.textContent = 'Simplifying page layout...';
                this.simplifyPageLayout();
                break;
        }
    }
    
    async readPageContent() {
        const content = this.extractReadableContent();
        const statusText = this.overlay.querySelector('#voice-status-text');
        
        if (content) {
            statusText.textContent = 'Content extracted. Use the popup to hear it read aloud.';
            
            // Send content to background script for text-to-speech
            chrome.runtime.sendMessage({
                type: 'READ_CONTENT',
                content: content
            });
        } else {
            statusText.textContent = 'No readable content found on this page.';
        }
    }
    
    async translatePage() {
        const statusText = this.overlay.querySelector('#voice-status-text');
        statusText.textContent = 'Translation feature coming soon...';
        
        // This would integrate with a translation service
        // For now, we'll just show a message
        setTimeout(() => {
            statusText.textContent = 'Translation feature will be available in the full version.';
        }, 2000);
    }
    
    highlightInteractiveElements() {
        // Add visual indicators to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, [onclick], [role="button"]');
        
        interactiveElements.forEach((element, index) => {
            element.style.outline = '2px solid #667eea';
            element.style.outlineOffset = '2px';
            element.setAttribute('data-voice-companion-highlight', index);
        });
        
        const statusText = this.overlay.querySelector('#voice-status-text');
        statusText.textContent = `Highlighted ${interactiveElements.length} interactive elements.`;
    }
    
    simplifyPageLayout() {
        // Hide non-essential elements to simplify the page
        const elementsToHide = document.querySelectorAll('nav, aside, .sidebar, .advertisement, .ad, .social-share, .comments');
        
        elementsToHide.forEach(element => {
            element.style.display = 'none';
        });
        
        // Focus on main content
        const mainContent = document.querySelector('main, article, .content, #content');
        if (mainContent) {
            mainContent.style.maxWidth = '800px';
            mainContent.style.margin = '0 auto';
            mainContent.style.padding = '20px';
        }
        
        const statusText = this.overlay.querySelector('#voice-status-text');
        statusText.textContent = 'Page layout simplified for better accessibility.';
    }
    
    extractReadableContent() {
        // Extract main content from the page
        const content = document.querySelector('main, article, .content, #content, .post, .entry') || 
                       document.querySelector('body');
        
        if (content) {
            // Remove script and style elements
            const scripts = content.querySelectorAll('script, style, nav, header, footer, .ad, .advertisement');
            scripts.forEach(el => el.remove());
            
            return content.innerText || content.textContent || '';
        }
        
        return document.body.innerText || document.body.textContent || '';
    }
    
    highlightElement(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.classList.add('voice-companion-focus');
            
            // Scroll element into view
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Remove highlight after 3 seconds
            setTimeout(() => {
                element.classList.remove('voice-companion-focus');
            }, 3000);
        }
    }
    
    readElement(selector) {
        const element = document.querySelector(selector);
        if (element) {
            return element.innerText || element.textContent || '';
        }
        return '';
    }
}

// Initialize the content script
new VoiceCompanionContent();
