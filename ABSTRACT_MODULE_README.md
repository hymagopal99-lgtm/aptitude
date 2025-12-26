# Abstract/Non-verbal Reasoning Module

## Overview
A new test module has been added to the Aptitude Mastery Suite focusing on **Abstract/Non-verbal Reasoning** skills.

## What's Included

### Question Types (75 Total Questions)
The module tests your ability to understand patterns and visual logic through:

1. **Figure Series** - Identify the next shape in a sequence
2. **Mirror/Water Images** - Understand reflections and transformations
3. **Odd-one-out (shapes)** - Find the different shape in a group
4. **Embedded Figures** - Identify shapes hidden within complex figures
5. **Pattern Recognition** - Recognize and complete visual patterns

### Difficulty Levels
- **Easy (25 questions)** - Basic patterns, simple rotations, and straightforward sequences
- **Intermediate (25 questions)** - Complex patterns, multiple transformations, and embedded figures
- **Tough (25 questions)** - Advanced concepts including fractals, topology, Fibonacci patterns, and complex geometric calculations

## Files Created/Modified

### New Files
- `data/abstract_data.js` - Contains all 75 questions with explanations

### Modified Files
- `index.html` - Added Abstract module card and script reference
- `script.js` - Added support for abstract module in data loading and question retrieval

## How to Use

1. Open `index.html` in a web browser
2. Enter your name and click "Enter Portal"
3. Select the **Abstract** module (🎨 icon)
4. Choose your difficulty level:
   - Easy
   - Intermediate
   - Tough
   - Full Course (All levels)
5. Start the challenge!

## Sample Questions

### Easy Level Example
**Type:** Figure Series  
**Question:** Pattern: ○ △ □ ○ △ ? What comes next?  
**Options:** □, ○, △, ◇  
**Answer:** □  
**Explanation:** Repeating sequence: Circle, Triangle, Square.

### Intermediate Level Example
**Type:** Embedded Figure  
**Question:** How many triangles in Star of David ✡?  
**Options:** 2, 6, 8, 12  
**Answer:** 12  
**Explanation:** 6 small + 2 large + 4 medium = 12 triangles.

### Tough Level Example
**Type:** Pattern  
**Question:** Dots form pattern: 1, 3, 6, 10, 15, ?  
**Options:** 21, 20, 18, 22  
**Answer:** 21  
**Explanation:** Triangular numbers: n(n+1)/2.

## Features

- ✅ 75 carefully crafted questions
- ✅ Three difficulty levels
- ✅ Detailed explanations for each answer
- ✅ Progress tracking
- ✅ Timer functionality
- ✅ Level completion statistics
- ✅ Review mode to see all answers
- ✅ User history saved in localStorage

## Testing Instructions

To test the new module:

1. Open the application in your browser
2. Navigate to the Abstract module
3. Try questions from each difficulty level
4. Verify that:
   - Questions load correctly
   - Answer selection works
   - Explanations display properly
   - Progress tracking functions
   - Level completion screen shows accurate stats

## Technical Details

The abstract module follows the same structure as existing modules:

```javascript
const ABSTRACT_DATA = {
    easy: [...],      // 25 questions
    intermediate: [...], // 25 questions
    tough: [...]      // 25 questions
};

const ABSTRACT_ALL_SETS = { v1: ABSTRACT_DATA };
```

Each question object contains:
- `id` - Unique identifier
- `type` - Question category
- `question` - The question text
- `options` - Array of 4 possible answers
- `correctIndex` - Index of correct answer (0-3)
- `explanation` - Detailed explanation of the answer

## Future Enhancements

Potential additions for the Abstract module:
- Visual diagrams/images for questions
- Interactive shape manipulation
- Additional question sets (v2, v3)
- Animated pattern demonstrations
- Difficulty-based scoring weights

---

**Created:** December 23, 2025  
**Module Status:** Ready for Testing
