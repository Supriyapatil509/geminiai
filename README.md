. Introduction
Gemini AI Chatbot is a simple AI-based chatbot developed using JavaScript and Node.js. It uses Google's Gemini AI API to understand user messages and generate intelligent responses.
2. Objective
The main objective of this project is to develop an interactive chatbot that communicates with users and provides answers to their questions using Artificial Intelligence.
3. Features
- Interactive command-line chatbot.
- Uses Google Gemini AI.
- Accepts user messages.
- Generates AI responses.
- Allows users to exit the chatbot by typing exit.
- Secure API key management using dotenv.
4. Technologies Used
- JavaScript
- Node.js
- Google Gemini AI API
- dotenv
- Readline
5. Working Procedure
1. The user starts the chatbot in the terminal.
2. The chatbot asks the user to enter a message.
3. The message is sent to the Gemini AI API.
4. Gemini processes the message.
5. The chatbot displays the AI-generated response.
6. The process continues until the user types exit.
6. Requirements
- Node.js installed.
- VS Code.
- Gemini API key.
- Internet connection.
7. Installation
npm install


8. API Configuration
Create a .env file and add:
GEMINI_API_KEY=your_api_key


Keep your API key private. Never upload .env to GitHub.
9. How to Run
node index.js


10. Applications
- Learning and educational assistance.
- Answering general questions.
- Basic AI communication.
- Understanding chatbot development.
11. Future Enhancements
- Add conversation history.
- Develop a graphical user interface.
- Add voice-based interaction.
- Improve chatbot responses.
12. Conclusion
The Gemini AI Chatbot demonstrates how Artificial Intelligence can be integrated with JavaScript and Node.js. This project helps beginners understand API integration and chatbot development.
