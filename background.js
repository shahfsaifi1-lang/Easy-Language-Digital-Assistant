// Voice Internet Companion - Background Script
// This script handles AI processing and communication with content scripts

class VoiceCompanionBackground {
    constructor() {
        this.setupMessageHandlers();
        this.initializeGeminiNano();
    }
    
    async initializeGeminiNano() {
        // Initialize Gemini Nano AI for intelligent voice command processing
        try {
            // Check if Gemini Nano is available
            if (typeof chrome.ai !== 'undefined' && chrome.ai.generateText) {
                console.log('Gemini Nano AI is available');
            } else {
                console.log('Gemini Nano AI not available, using fallback processing');
            }
        } catch (error) {
            console.error('Error initializing Gemini Nano:', error);
        }
    }
    
    setupMessageHandlers() {
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            this.handleMessage(request, sender, sendResponse);
            return true; // Keep message channel open for async responses
        });
    }
    
    async handleMessage(request, sender, sendResponse) {
        try {
            switch (request.type) {
                case 'PROCESS_VOICE_COMMAND':
                    const result = await this.processVoiceCommand(request.command, request.language);
                    sendResponse(result);
                    break;
                    
                case 'TRANSLATE_PAGE':
                    const translation = await this.translatePage(request.targetLanguage);
                    sendResponse(translation);
                    break;
                    
                case 'READ_PAGE_CONTENT':
                    const content = await this.extractPageContent();
                    sendResponse(content);
                    break;
                    
                case 'SEARCH_WEB':
                    const searchResults = await this.performWebSearch(request.query);
                    sendResponse(searchResults);
                    break;
                    
                case 'NAVIGATE_TO':
                    const navigation = await this.navigateToUrl(request.url);
                    sendResponse(navigation);
                    break;
                    
                default:
                    sendResponse({ success: false, message: 'Unknown command type' });
            }
        } catch (error) {
            console.error('Error handling message:', error);
            sendResponse({ success: false, message: error.message });
        }
    }
    
    async processVoiceCommand(command, language = 'en') {
        try {
            // Use Gemini Nano AI to process the voice command intelligently
            const processedCommand = await this.analyzeCommandWithAI(command, language);
            
            // Execute the appropriate action based on AI analysis
            const result = await this.executeCommand(processedCommand);
            
            return {
                success: true,
                message: result.message,
                action: result.action,
                data: result.data
            };
        } catch (error) {
            return {
                success: false,
                message: `Sorry, I couldn't process that command: ${error.message}`
            };
        }
    }
    
    async analyzeCommandWithAI(command, language) {
        try {
            // Use Gemini Nano AI to understand the user's intent
            const prompt = `Analyze this voice command and determine the user's intent: "${command}"
            
            Possible intents:
            - TRANSLATE: User wants to translate the current page
            - READ: User wants the page content read aloud
            - SEARCH: User wants to search for something
            - NAVIGATE: User wants to go to a specific website
            - HELP: User needs assistance with web navigation
            - OTHER: Command doesn't fit the above categories
            
            Respond with a JSON object containing:
            {
                "intent": "INTENT_TYPE",
                "confidence": 0.0-1.0,
                "parameters": {},
                "response": "Natural language response to the user"
            }`;
            
            // Use Gemini Nano AI if available, otherwise use fallback
            if (typeof chrome.ai !== 'undefined' && chrome.ai.generateText) {
                const response = await chrome.ai.generateText({
                    prompt: prompt,
                    maxTokens: 500
                });
                
                return JSON.parse(response.text);
            } else {
                // Fallback to rule-based processing
                return this.fallbackCommandAnalysis(command);
            }
        } catch (error) {
            console.error('Error analyzing command with AI:', error);
            return this.fallbackCommandAnalysis(command);
        }
    }
    
    fallbackCommandAnalysis(command) {
        const lowerCommand = command.toLowerCase();
        
        if (lowerCommand.includes('translate') || lowerCommand.includes('language')) {
            return {
                intent: 'TRANSLATE',
                confidence: 0.8,
                parameters: {},
                response: 'I\'ll help you translate this page to your preferred language.'
            };
        } else if (lowerCommand.includes('read') || lowerCommand.includes('speak')) {
            return {
                intent: 'READ',
                confidence: 0.9,
                parameters: {},
                response: 'I\'ll read the main content of this page for you.'
            };
        } else if (lowerCommand.includes('search') || lowerCommand.includes('find')) {
            return {
                intent: 'SEARCH',
                confidence: 0.8,
                parameters: { query: command },
                response: 'I\'ll help you search for that information.'
            };
        } else if (lowerCommand.includes('go to') || lowerCommand.includes('navigate') || lowerCommand.includes('visit')) {
            return {
                intent: 'NAVIGATE',
                confidence: 0.7,
                parameters: { url: this.extractUrlFromCommand(command) },
                response: 'I\'ll help you navigate to that website.'
            };
        } else {
            return {
                intent: 'HELP',
                confidence: 0.5,
                parameters: {},
                response: 'I\'m here to help you navigate the web. You can ask me to translate pages, read content aloud, search for information, or navigate to websites.'
            };
        }
    }
    
    extractUrlFromCommand(command) {
        // Simple URL extraction from voice command
        const urlPattern = /(https?:\/\/[^\s]+)/i;
        const match = command.match(urlPattern);
        return match ? match[1] : null;
    }
    
    async executeCommand(analysis) {
        switch (analysis.intent) {
            case 'TRANSLATE':
                return await this.handleTranslateCommand(analysis);
            case 'READ':
                return await this.handleReadCommand(analysis);
            case 'SEARCH':
                return await this.handleSearchCommand(analysis);
            case 'NAVIGATE':
                return await this.handleNavigateCommand(analysis);
            case 'HELP':
                return await this.handleHelpCommand(analysis);
            default:
                return {
                    message: 'I\'m not sure how to help with that. Try asking me to translate, read, search, or navigate.',
                    action: 'none'
                };
        }
    }
    
    async handleTranslateCommand(analysis) {
        // Get current tab and inject translation script
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tabs.length > 0) {
            await chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                function: this.translatePageContent
            });
        }
        
        return {
            message: analysis.response,
            action: 'translate',
            data: { success: true }
        };
    }
    
    async handleReadCommand(analysis) {
        // Extract and read page content
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tabs.length > 0) {
            const result = await chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                function: this.extractReadableContent
            });
            
            return {
                message: analysis.response,
                action: 'read',
                data: { content: result[0].result }
            };
        }
        
        return {
            message: 'I couldn\'t access the page content to read.',
            action: 'read',
            data: { success: false }
        };
    }
    
    async handleSearchCommand(analysis) {
        const query = analysis.parameters.query || 'web search';
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        
        await chrome.tabs.create({ url: searchUrl });
        
        return {
            message: analysis.response,
            action: 'search',
            data: { url: searchUrl }
        };
    }
    
    async handleNavigateCommand(analysis) {
        const url = analysis.parameters.url;
        if (url) {
            await chrome.tabs.update({ url: url });
            return {
                message: analysis.response,
                action: 'navigate',
                data: { url: url }
            };
        } else {
            return {
                message: 'I couldn\'t understand which website you want to visit. Please try again.',
                action: 'navigate',
                data: { success: false }
            };
        }
    }
    
    async handleHelpCommand(analysis) {
        return {
            message: analysis.response,
            action: 'help',
            data: { 
                availableCommands: [
                    'Translate this page',
                    'Read the content aloud',
                    'Search for information',
                    'Navigate to a website'
                ]
            }
        };
    }
    
    // Content extraction functions (to be injected into pages)
    translatePageContent() {
        // This function will be injected into the page to handle translation
        console.log('Translating page content...');
        // Implementation would depend on the translation service used
    }
    
    extractReadableContent() {
        // Extract main content from the page for reading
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
}

// Initialize the background service
new VoiceCompanionBackground();
