# Singlish to Sinhala Translator - Automated Test Suite

## 📋 Project Overview
This repository contains an automated test suite for the **Swift Translator** (Singlish to Sinhala) web application. The tests are implemented using **Playwright** framework and validate both functional accuracy and UI behavior.

## 🎯 Test Coverage

### Test Categories
- ✅ **24 Positive Functional Tests**: Verify correct Singlish to Sinhala conversions
- ❌ **10 Negative Functional Tests**: Verify system behavior with invalid/edge case inputs
- 🖥️ **1 UI Test**: Verify real-time output update functionality

### Covered Test Scenarios
1. **Sentence Structures**: Simple, compound, and complex sentences
2. **Grammar Forms**: Interrogative (questions), imperative (commands)
3. **Tenses**: Past, present, and future tenses
4. **Negation**: Negative sentence forms
5. **Daily Language**: Greetings, requests, responses
6. **Word Combinations**: Multi-word expressions, repeated words
7. **Pronouns**: Singular/plural variations
8. **Mixed Language**: Singlish + English technical terms
9. **Input Length**: Short (≤30), Medium (31-299), Long (≥300 characters)
10. **Formatting**: Punctuation, numbers, currency, time, dates
11. **Edge Cases**: Joined words, excessive spacing, slang, line breaks

## 🛠️ Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

## 📦 Installation

### Step 1: Clone the Repository
```bash
git clone <your-repository-url>
cd playwright-tests