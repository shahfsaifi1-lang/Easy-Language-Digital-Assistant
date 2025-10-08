# Easy Language & Digital Assistant (Elda)

## 🤖 An AI-Powered Voice Assistant for Web Accessibility

**Elda** (Easy Language & Digital Assistant) is a Chrome extension designed to help users overcome language barriers and navigate the internet more easily through natural voice interactions. Built for the Google Chrome AI 2025 Hackathon, this extension leverages Gemini Nano AI to provide intelligent voice assistance for web accessibility.

## 🌟 Features

### Voice-First Navigation
- **Natural Voice Commands**: Speak naturally to navigate the web
- **Multi-language Support**: Works in English, Spanish, French, German, Chinese, Arabic, and Hindi
- **Intelligent Understanding**: Uses Gemini Nano AI to understand user intent

### Accessibility Features
- **Page Translation**: Translate web pages to your preferred language
- **Text-to-Speech**: Have page content read aloud
- **Voice Search**: Search the web using natural speech
- **Smart Navigation**: Navigate to websites using voice commands
- **Accessibility Overlay**: Visual tools for enhanced web accessibility

### AI-Powered Intelligence
- **Gemini Nano Integration**: Leverages Chrome's built-in AI for intelligent responses
- **Context Awareness**: Understands user intent and provides relevant assistance
- **Fallback Processing**: Works even when AI features are unavailable

## 🚀 Installation

### For Development
1. Clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the extension directory
5. The extension will be installed and ready to use

### For Users
1. Download the extension from the Chrome Web Store (coming soon)
2. Click "Add to Chrome" to install
3. Grant necessary permissions for voice recognition and web access

## 🎯 How to Use

### Basic Voice Commands
- **"Translate this page"** - Translate the current page to your preferred language
- **"Read the content aloud"** - Have the page content read to you
- **"Search for [topic]"** - Search the web for information
- **"Go to [website]"** - Navigate to a specific website
- **"Help me navigate"** - Get assistance with web navigation

### Quick Actions
The extension popup provides quick access to common features:
- **Translate Page**: One-click page translation
- **Read Aloud**: Instant text-to-speech
- **Voice Search**: Quick web search
- **Navigate**: Easy website navigation

### Accessibility Tools
Press `Ctrl+Alt+V` on any webpage to open the accessibility overlay with tools for:
- **Read Page**: Extract and read main content
- **Translate**: Translate page content
- **Highlight Links**: Visual indicators for interactive elements
- **Simplify**: Clean up page layout for better accessibility

## 🛠️ Technical Implementation

### Architecture
- **Manifest V3**: Modern Chrome extension architecture
- **Service Worker**: Background processing with `background.js`
- **Content Scripts**: Page interaction with `content.js`
- **Popup Interface**: User interface with `popup.html/js/css`

### AI Integration
- **Gemini Nano AI**: Chrome's built-in AI for intelligent command processing
- **Fallback Processing**: Rule-based processing when AI is unavailable
- **Multi-language Support**: Language detection and processing

### Accessibility Standards
- **WCAG 2.1 Compliance**: Follows web accessibility guidelines
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Compatible**: Works with assistive technologies
- **High Contrast Support**: Adapts to user preferences

## 🌍 Target Users

### Primary Users
- **Language Learners**: Non-native speakers navigating English websites
- **Visually Impaired Users**: Screen reader users and those with visual difficulties
- **Elderly Users**: Users who find traditional web navigation challenging
- **Users with Motor Disabilities**: Voice-first interaction for easier access

### Use Cases
- **Educational Content**: Accessing learning materials in different languages
- **Government Services**: Navigating official websites with language barriers
- **E-commerce**: Shopping online with voice assistance
- **News and Information**: Staying informed with voice-read content

## 🔧 Development

### Prerequisites
- Chrome browser with extension development support
- Basic knowledge of JavaScript, HTML, and CSS
- Understanding of Chrome extension APIs

### Project Structure
```
Voice-Internet-Companion/
├── manifest.json          # Extension configuration
├── popup.html            # Main user interface
├── popup.css             # Popup styling
├── popup.js              # Popup functionality
├── background.js         # Service worker
├── content.js            # Content script
├── styles.css            # Global styles
├── icons/                # Extension icons
└── README.md             # This file
```

### Key Files
- **`manifest.json`**: Extension configuration and permissions
- **`popup.js`**: Voice recognition and user interface logic
- **`background.js`**: AI processing and command execution
- **`content.js`**: Page interaction and accessibility features

## 🎨 Design Philosophy

### Voice-First Design
- **Natural Interaction**: Speak as you would to a human assistant
- **Context Awareness**: Understands user intent and context
- **Progressive Enhancement**: Works with or without voice input

### Accessibility-First
- **Universal Design**: Accessible to users with diverse abilities
- **Language Inclusivity**: Supports multiple languages and dialects
- **Assistive Technology**: Compatible with existing accessibility tools

### AI-Powered Intelligence
- **Smart Understanding**: Interprets natural language commands
- **Adaptive Responses**: Learns from user interactions
- **Fallback Support**: Works even when AI features are limited

## 🚀 Future Enhancements

### Planned Features
- **Custom Voice Commands**: User-defined voice shortcuts
- **Offline Support**: Basic functionality without internet
- **Team Collaboration**: Shared voice commands and settings
- **Analytics Dashboard**: Usage insights and accessibility metrics

### Integration Opportunities
- **Translation Services**: Integration with Google Translate API
- **Content Summarization**: AI-powered content summarization
- **Voice Profiles**: Personalized voice recognition
- **Multi-device Sync**: Settings and preferences across devices

## 🤝 Contributing

We welcome contributions to improve web accessibility! Here's how you can help:

### Ways to Contribute
- **Bug Reports**: Report issues and suggest improvements
- **Feature Requests**: Suggest new accessibility features
- **Code Contributions**: Submit pull requests for enhancements
- **Testing**: Help test with different languages and accessibility tools
- **Documentation**: Improve documentation and user guides

### Development Guidelines
- Follow accessibility best practices
- Test with screen readers and keyboard navigation
- Support multiple languages and cultures
- Maintain backward compatibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Chrome AI 2025 Hackathon** for the inspiration and platform
- **Gemini Nano AI** for intelligent voice processing capabilities
- **Web Accessibility Community** for guidelines and best practices
- **Open Source Contributors** for tools and libraries that made this possible

## 📞 Support

### Getting Help
- **Documentation**: Check this README for common questions
- **Issues**: Report bugs and request features on GitHub
- **Community**: Join our community discussions
- **Email**: Contact us for direct support

### Resources
- [Chrome Extension Development Guide](https://developer.chrome.com/docs/extensions/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Voice Recognition Best Practices](https://developers.google.com/web/fundamentals/media/capturing-images/)

---

**Built with ❤️ for web accessibility and the Google Chrome AI 2025 Hackathon**

*Elda - Making the internet more accessible, one voice command at a time.*
