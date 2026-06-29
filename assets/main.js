const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);

// DOM Elements
const apiKeyInput = $one('#apiKeyInput');
const saveApiKeyBtn = $one('#saveApiKeyBtn');
const apiKeySavedAlert = $one('#apiKeySavedAlert');
const pertinenceForm = $one('#pertinenceForm');
const questionInput = $one('#questionInput');
const answerInput = $one('#answerInput');
const evaluateBtn = $one('#evaluateBtn');
const loadingSpinner = $one('#loadingSpinner');
const scoreDisplay = $one('#scoreDisplay');
const scoreLabel = $one('#scoreLabel');

// Constants
const LOCALSTORAGE_KEY = 'mistralApiKey';
const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';

// Initialize the app
const init = () => {
    loadApiKey();
    setupEventListeners();
};

// Load API key from localStorage
const loadApiKey = () => {
    const savedKey = localStorage.getItem(LOCALSTORAGE_KEY);
    if (savedKey) {
        apiKeyInput.value = '**********';
    }
};

// Save API key to localStorage
const saveApiKey = () => {
    const apiKey = apiKeyInput.value.trim();
    if (apiKey) {
        localStorage.setItem(LOCALSTORAGE_KEY, apiKey);
        apiKeyInput.value = '**********';
        showAlert(apiKeySavedAlert, true);
        setTimeout(() => showAlert(apiKeySavedAlert, false), 3000);
    }
};

// Show or hide alert
const showAlert = (alertElement, show) => {
    if (show) {
        alertElement.classList.remove('d-none');
    } else {
        alertElement.classList.add('d-none');
    }
};

// Setup event listeners
const setupEventListeners = () => {
    // Save API key button
    saveApiKeyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        saveApiKey();
    });

    // API key input: allow user to see the actual key when focused
    apiKeyInput.addEventListener('focus', () => {
        const savedKey = localStorage.getItem(LOCALSTORAGE_KEY);
        if (savedKey && apiKeyInput.value === '**********') {
            apiKeyInput.value = savedKey;
            apiKeyInput.type = 'text';
        }
    });

    apiKeyInput.addEventListener('blur', () => {
        const savedKey = localStorage.getItem(LOCALSTORAGE_KEY);
        if (savedKey && apiKeyInput.value === savedKey) {
            apiKeyInput.value = '**********';
            apiKeyInput.type = 'password';
        }
    });

    // Pertinence form submission
    pertinenceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        evaluatePertinence();
    });
};

// Evaluate pertinence between question and answer
const evaluatePertinence = async () => {
    const apiKey = localStorage.getItem(LOCALSTORAGE_KEY);
    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    // Validate inputs
    if (!apiKey) {
        alert('Please save your Mistral API key first.');
        return;
    }

    if (!question || !answer) {
        alert('Please enter both a question/argument and a customer answer.');
        return;
    }

    // Show loading state
    evaluateBtn.disabled = true;
    loadingSpinner.classList.remove('d-none');
    evaluateBtn.textContent = ' Evaluating...';

    try {
        const score = await callMistralApi(apiKey, question, answer);
        displayResult(score);
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred while evaluating pertinence. Please try again.');
        scoreDisplay.textContent = 'Error';
        scoreLabel.textContent = 'An error occurred. Please try again.';
    } finally {
        // Reset loading state
        evaluateBtn.disabled = false;
        loadingSpinner.classList.add('d-none');
        evaluateBtn.textContent = 'Evaluate Pertinence';
    }
};

// Call Mistral API to evaluate pertinence
const callMistralApi = async (apiKey, question, answer) => {
    const prompt = `You are an expert linguistic and logic evaluator. Analyze the given Question/Argument and the Customer's Answer based on TWO criteria:
1. PERTINENCE: Does the answer actually address the question asked?
2. LOGICAL COHERENCE: Is the answer logically sound, free of contradictions, and meaningful?

Calculate a final combined score from 0 to 100:
- 90-100: Perfectly pertinent and perfectly logical.
- 60-89: Pertinent but contains slight logical flaws, or logical but slightly off-topic.
- 0-59: Completely off-topic, contradictory, or lacks any logical sense.

Return ONLY the final numerical score as a whole number (no decimals). Do not add any text, explanation, or formatting - just the number.

Question/Argument: ${question}
Customer's Answer: ${answer}

Final Score (0-100):`;

    const requestBody = {
        model: 'mistral-tiny',
        messages: [
            {
                role: 'user',
                content: prompt
            }
        ],
        temperature: 0,
        max_tokens: 10
    };

    const response = await fetch(MISTRAL_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'API request failed');
    }

    const data = await response.json();
    const scoreText = data.choices[0].message.content.trim();

    // Extract the number from the response
    const score = parseInt(scoreText, 10);

    // Validate the score is a number between 0 and 100
    if (isNaN(score) || score < 0 || score > 100) {
        throw new Error('Invalid score received from API');
    }

    return score;
};

// Display the result
const displayResult = (score) => {
    scoreDisplay.textContent = `${score}%`;

    // Update score color based on value
    scoreDisplay.classList.remove('high-score', 'medium-score', 'low-score');
    if (score >= 70) {
        scoreDisplay.classList.add('high-score');
        scoreLabel.textContent = 'High pertinence';
    } else if (score >= 40) {
        scoreDisplay.classList.add('medium-score');
        scoreLabel.textContent = 'Medium pertinence';
    } else {
        scoreDisplay.classList.add('low-score');
        scoreLabel.textContent = 'Low pertinence';
    }
};

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);