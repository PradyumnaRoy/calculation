# 📊 Daily Calculation Practice Website

A comprehensive React-based web application for daily math practice with interactive worksheets, answer keys, and reasoning exercises.

## 🎯 Features

### 1. **Calculation Practice Sections**
   - **✕ Multiplication**: Generate random multiplication problems within a custom range
   - **➕ Addition**: Practice addition with adjustable difficulty
   - **➖ Subtraction**: Subtract smaller numbers from bigger numbers
   - **➗ Division**: Practice division with guaranteed whole number results

### 2. **Range-Based Problem Generation**
   Each section includes:
   - **From** input: Set the minimum number for the range
   - **To** input: Set the maximum number for the range
   - Problems are randomly generated within your selected range
   - Problems appear in a formatted table layout

### 3. **Interactive Answer Input**
   - Type answers directly into input fields
   - **Real-time Validation**:
     - ✅ Green border and background for correct answers
     - ❌ Red border and background for incorrect answers
   - Instant visual feedback as you type

### 4. **Answer Sheet (Print-Ready)**
   - View all answers for a selected operation and range
   - Choose operation type (Multiplication, Addition, Subtraction, Division)
   - Customize the range (From-To)
   - **Print** button for printing answer sheets
   - Reference sections with helpful tips
   - Print-optimized formatting

### 5. **🧠 Reasoning Practice**
   Two sub-sections:
   
   **a) Number to Letter Mapping (🔢→🔤)**
   - Convert numbers 1-26 to their corresponding letters (A=1, B=2, ..., Z=26)
   - Interactive grid of problems
   - Real-time validation
   
   **b) Opposite Letter Mapping (🔤↔️)**
   - Find opposite letters (A↔Z, B↔Y, etc.)
   - Alphabetical reference table included
   - Helps develop pattern recognition and reasoning

### 6. **Reference Tables**
   - Alphabet mapping reference for reasoning section
   - Opposite letter mappings
   - Quick lookup guides

## 📱 Responsive Design
- Works on desktop, tablet, and mobile devices
- Adaptive layouts for different screen sizes
- Touch-friendly input fields and buttons

## 🎨 User Interface
- Modern gradient-based design
- Smooth animations and transitions
- Tab-based navigation
- Color-coded feedback (green for correct, red for incorrect)
- Clean, organized layout

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
The app will be available at `http://localhost:5173/`

### Build
```bash
npm build
```

## 📋 How to Use

### For Calculation Practice:
1. Click on a calculation type (Multiplication, Addition, Subtraction, Division)
2. Enter the range (From and To values)
3. Fill in the answers for each problem
4. Watch for instant feedback (green = correct, red = incorrect)

### For Answer Sheets:
1. Click on the "✓ Answers" tab
2. Select the operation type
3. Set your desired range
4. View all answers or click "Print" to print the sheet

### For Reasoning Practice:
1. Click on the "🧠 Reasoning" tab
2. Choose between:
   - Number to Letter: Convert numbers to letters
   - Opposite Letter: Find opposite letters
3. Type your answers in the boxes
4. Use the reference table to check correct mappings

## 📚 Project Structure
```
src/
├── components/
│   ├── CalculationPractice.jsx      # Main component with tab navigation
│   ├── MultiplicationPractice.jsx   # Multiplication practice
│   ├── AdditionPractice.jsx         # Addition practice
│   ├── SubtractionPractice.jsx      # Subtraction practice
│   ├── DivisionPractice.jsx         # Division practice
│   ├── ReasoningPractice.jsx        # Reasoning exercises
│   ├── AnswerSheet.jsx              # Answer sheet & solutions
│   └── RangeInput.jsx               # Reusable range input component
├── styles/
│   ├── CalculationPractice.css      # Main styling & layout
│   ├── RangeInput.css               # Range input styling
│   ├── PracticeGrid.css             # Practice grid styling
│   ├── ReasoningPractice.css        # Reasoning section styling
│   └── AnswerSheet.css              # Answer sheet styling
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 🎓 Educational Benefits
- Improves mental math skills through daily practice
- Customizable difficulty levels (choose your range)
- Instant feedback helps identify weak areas
- Reasoning section develops logical thinking
- Printable answer sheets for reference

## 🔧 Technologies Used
- **React 19.1.0**: UI library
- **Vite 6.3.5**: Build tool and dev server
- **CSS3**: Modern styling with gradients and animations
- **JavaScript ES6+**: Modern JavaScript features

## 📝 Notes
- Problems are randomly generated each session
- Answers are validated in real-time
- No data is stored - refreshing the page generates new problems
- Answer sheet is optimized for printing on A4 paper

## 🌟 Future Enhancements
- Score tracking and statistics
- Difficulty levels
- Timed challenges
- Dark mode
- User progress reports
- Customizable problem types

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
