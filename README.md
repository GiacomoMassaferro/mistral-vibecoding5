# Pertinence Checker App

## Objective
This application allows users to check the pertinence between a question or argument (input) and an answer provided by a customer. It uses Mistral's API to evaluate the relevance and returns a percentage score (0-100%).

## Technical Requirements
- **API Key Input**: Users must enter their Mistral API key before using the app.
- **Local Storage**: The API key is saved in the browser's local storage for persistence across sessions.
- **Frontend**: Built with HTML5, CSS3 (Bootstrap 5.3), and vanilla JavaScript.
- **API Integration**: Uses Mistral's API to send prompts and receive pertinence evaluations.

## Features
1. **API Key Management**:
   - Input field for Mistral API key.
   - Save and retrieve from local storage.
2. **Pertinence Evaluation**:
   - Input fields for the question/argument and the customer's answer.
   - Button to trigger the pertinence check.
   - Display of the percentage score (0-100%).
3. **User Feedback**:
   - Clear visual feedback for the pertinence score.
   - Error handling for missing API key or API errors.

## How It Works
1. The user enters their Mistral API key and saves it.
2. The user inputs a question/argument and the customer's answer.
3. The app constructs a prompt for Mistral's API to evaluate the pertinence.
4. The API responds with a percentage score, which is displayed to the user.

## Setup
No setup is required. Open `index.html` in a modern browser to use the app.

## Dependencies
- [Bootstrap 5.3](https://getbootstrap.com/) (loaded via CDN)
- Mistral API (user-provided API key)