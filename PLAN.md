# Project Plan: Pertinence Checker App

## Milestone 1: Scaffolding
- [x] Create `index.html` with Bootstrap 5.3 structure
- [x] Create `assets/main.css` for custom styles
- [x] Create `assets/main.js` with DOM helpers

## Milestone 2: API Key Management
- [x] Add API key input field to the UI
- [x] Implement save/load logic for API key in localStorage
- [x] Add validation to ensure API key is present before evaluation

## Milestone 3: Pertinence Evaluation UI
- [x] Add input fields for question/argument and customer answer
- [x] Add button to trigger pertinence check
- [x] Add area to display the percentage score result

## Milestone 4: Mistral API Integration
- [x] Implement function to call Mistral API with the pertinence prompt
- [x] Parse API response to extract percentage score
- [x] Handle API errors and display user-friendly messages

## Milestone 5: Styling and UX
- [x] Apply custom styles for better visual feedback
- [x] Add loading state during API calls
- [x] Ensure responsive design

## Milestone 6: Testing
- [ ] Test API key save/load functionality
- [ ] Test pertinence evaluation with sample inputs
- [ ] Verify error handling for missing API key and API errors