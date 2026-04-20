import { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 'print-function',
    title: 'The print() function',
    category: 'Basics',
    description: 'Learn how to display text and data in Python.',
    content: `
# The print() function
The \`print()\` function is one of the most fundamental tools in Python. It outputs data to the console (the screen).

### Syntax
\`\`\`python
print("Hello, World!")
\`\`\`

You can print strings (text), numbers, and even the results of calculations.
    `,
    code: `print("Hello, Python!")\nprint(20 + 5)`,
    steps: [
      {
        line: 1,
        explanation: 'The program starts by calling print() with a string message.',
        variables: {},
        output: ['Hello, Python!'],
        visuals: [
          { type: 'output', data: 'Hello, Python!', label: 'Console Output' }
        ]
      },
      {
        line: 2,
        explanation: 'Python evaluates 20 + 5 first, then prints the result (25).',
        variables: {},
        output: ['Hello, Python!', '25'],
        visuals: [
          { type: 'output', data: '25', label: 'Console Output' }
        ]
      }
    ]
  },
  {
    id: 'variables',
    title: 'Variables',
    category: 'Basics',
    description: 'Storing information in computer memory.',
    content: `
# Variables
Variables are like containers that store data values. In Python, you don't need to declare types; just assign a value!

### Example
\`\`\`python
score = 10
name = "Alice"
\`\`\`
    `,
    code: `score = 10\nname = "Alice"\nscore = score + 5`,
    steps: [
      {
        line: 1,
        explanation: 'A variable named "score" is created and assigned the integer value 10.',
        variables: { score: 10 },
        output: [],
        visuals: [
          { type: 'variable', data: 10, label: 'score' }
        ]
      },
      {
        line: 2,
        explanation: 'A variable named "name" is created with the string value "Alice".',
        variables: { score: 10, name: 'Alice' },
        output: [],
        visuals: [
          { type: 'variable', data: 10, label: 'score' },
          { type: 'variable', data: 'Alice', label: 'name' }
        ]
      },
      {
        line: 3,
        explanation: 'The value of "score" is updated by adding 5 to its current value (10 + 5 = 15).',
        variables: { score: 15, name: 'Alice' },
        output: [],
        visuals: [
          { type: 'variable', data: 15, label: 'score', action: 'update' },
          { type: 'variable', data: 'Alice', label: 'name' }
        ]
      }
    ]
  },
  {
    id: 'comments-math',
    title: 'Comments & Math',
    category: 'Basics',
    description: 'Documenting code and performing calculations.',
    content: `
# Comments & Expressions
Comments start with \`#\` and are ignored by Python. They are meant for humans to read.

Math in Python follows standard rules (PEMDAS).
- \`+\` Addition
- \`-\` Subtraction
- \`*\` Multiplication
- \`/\` Division
    `,
    code: `# This is a comment\nx = 10 * 2\ny = (x + 5) / 5`,
    steps: [
      {
        line: 1,
        explanation: 'Comments are skipped during execution. Python ignores this line.',
        variables: {},
        output: [],
        visuals: []
      },
      {
        line: 2,
        explanation: 'Python calculates 10 * 2 and stores the result (20) in x.',
        variables: { x: 20 },
        output: [],
        visuals: [{ type: 'variable', data: 20, label: 'x' }]
      },
      {
        line: 3,
        explanation: 'Python calculates (x + 5) first (25), then divides by 5. Result: 5.',
        variables: { x: 20, y: 5 },
        output: [],
        visuals: [
          { type: 'variable', data: 20, label: 'x' },
          { type: 'variable', data: 5, label: 'y', action: 'add' }
        ]
      }
    ]
  },
  {
    id: 'lists',
    title: 'Lists',
    category: 'Data Structures',
    description: 'Ordered, changeable collections of items.',
    content: `
# Lists
Lists are used to store multiple items in a single variable. They are ordered, changeable, and allow duplicate values.

### Visualizing Indices
Items in a list are zero-indexed, meaning the first item is at position 0.
    `,
    code: `fruits = ["🍎", "🍌"]\nfruits.append("🍊")\nfruits.pop(0)`,
    steps: [
      {
        line: 1,
        explanation: 'Initializing a list with two fruit emojis.',
        variables: { fruits: ["🍎", "🍌"] },
        output: [],
        visuals: [
          { type: 'list', data: ["🍎", "🍌"], label: 'fruits' }
        ]
      },
      {
        line: 2,
        explanation: 'The append() method adds an item to the end of the list.',
        variables: { fruits: ["🍎", "🍌", "🍊"] },
        output: [],
        visuals: [
          { type: 'list', data: ["🍎", "🍌", "🍊"], label: 'fruits', action: 'add', highlightedIndices: [2] }
        ]
      },
      {
        line: 3,
        explanation: 'pop(0) removes the item at index 0 (Apple).',
        variables: { fruits: ["🍌", "🍊"] },
        output: [],
        visuals: [
          { type: 'list', data: ["🍌", "🍊"], label: 'fruits', action: 'remove', highlightedIndices: [0] }
        ]
      }
    ]
  },
  {
    id: 'tuples',
    title: 'Tuples',
    category: 'Data Structures',
    description: 'Ordered but immutable (unchangeable) collections.',
    content: `
# Tuples
Tuples are like lists, but they **cannot be changed** once created. This makes them safer for data that shouldn't be altered.

### Immutability
Notice the "Lock" symbol in the visualization. In Python, attempting to change a tuple will raise an error.
    `,
    code: `colors = ("🔴", "🔵")\n# colors[0] = "🟢" # Error!`,
    steps: [
      {
        line: 1,
        explanation: 'A tuple "colors" is created with two items. It is immutable.',
        variables: { colors: ["🔴", "🔵"] },
        output: [],
        visuals: [
          { type: 'tuple', data: ["🔴", "🔵"], label: 'colors' }
        ]
      }
    ]
  },
  {
    id: 'dictionaries',
    title: 'Dictionaries',
    category: 'Data Structures',
    description: 'Collections of Key:Value pairs.',
    content: `
# Dictionaries
Dictionaries store data values in key:value pairs. They are ordered (since Python 3.7), changeable, and do not allow duplicates for keys.

### Mapping
Think of a real dictionary where you look up a word (key) to find its definition (value).
    `,
    code: `user = {"id": 1, "name": "Bob"}\nuser["role"] = "Admin"`,
    steps: [
      {
        line: 1,
        explanation: 'Creating a dictionary with two keys: "id" and "name".',
        variables: { user: { id: 1, name: "Bob" } },
        output: [],
        visuals: [
          { type: 'dict', data: { id: 1, name: "Bob" }, label: 'user' }
        ]
      },
      {
        line: 2,
        explanation: 'Adding a new key "role" with value "Admin".',
        variables: { user: { id: 1, name: "Bob", role: "Admin" } },
        output: [],
        visuals: [
          { type: 'dict', data: { id: 1, name: "Bob", role: "Admin" }, label: 'user', action: 'add' }
        ]
      }
    ]
  },
  {
    id: 'sets',
    title: 'Sets',
    category: 'Data Structures',
    description: 'Unordered collections of unique items.',
    content: `
# Sets
Sets are used to store multiple items in a single variable, but every item must be **unique**. Duplicates are automatically removed.

### Uniqueness
If you try to add "A" to a set that already contains "A", nothing happens.
    `,
    code: `ids = {1, 2, 2, 3}\nids.add(4)\nids.add(1)`,
    steps: [
      {
        line: 1,
        explanation: 'Initializing a set. Notice how the duplicate "2" is merged into one.',
        variables: { ids: [1, 2, 3] },
        output: [],
        visuals: [
          { type: 'set', data: [1, 2, 3], label: 'ids' }
        ]
      },
      {
        line: 2,
        explanation: 'Adding 4 to the set. Since it is unique, it is added.',
        variables: { ids: [1, 2, 3, 4] },
        output: [],
        visuals: [
          { type: 'set', data: [1, 2, 3, 4], label: 'ids', action: 'add' }
        ]
      },
      {
        line: 3,
        explanation: 'Adding 1 to the set. Since 1 already exists, the set remains unchanged.',
        variables: { ids: [1, 2, 3, 4] },
        output: [],
        visuals: [
          { type: 'set', data: [1, 2, 3, 4], label: 'ids', action: 'none' }
        ]
      }
    ]
  }
];
