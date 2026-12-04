// All topics, questions and answers live in plain JavaScript arrays.
// Each question: { q: "text", options: [4 choices], answer: indexOfCorrectOption }
const TOPICS = [
  { id: "js", name: "JavaScript", level: "Intermediate", color: "#e8a800", icon: "JS",
    desc: "Fundamentals and advanced JavaScript concepts",
    questions: [
      { q: "Which keyword declares a block-scoped variable?", options: ["var", "let", "def", "dim"], answer: 1 },
      { q: "What does typeof null return?", options: ["'null'", "'undefined'", "'object'", "'number'"], answer: 2 },
      { q: "Which method adds an item to the end of an array?", options: ["push()", "pop()", "shift()", "concat()"], answer: 0 },
      { q: "What does === check?", options: ["Value only", "Type only", "Value and type", "Reference only"], answer: 2 },
      { q: "Which function parses a JSON string?", options: ["JSON.stringify()", "JSON.parse()", "JSON.read()", "JSON.decode()"], answer: 1 }
    ] },
  { id: "react", name: "React", level: "Intermediate", color: "#0ea5c6", icon: "⚛",
    desc: "Hooks, components and React patterns",
    questions: [
      { q: "Which hook manages local state?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: 1 },
      { q: "What is JSX?", options: ["A database", "A JavaScript syntax extension", "A CSS tool", "A server"], answer: 1 },
      { q: "Which prop helps React track list items?", options: ["id", "index", "key", "ref"], answer: 2 },
      { q: "useEffect with an empty [] runs...", options: ["Every render", "Once after first render", "Never", "On unmount only"], answer: 1 },
      { q: "Props in React are...", options: ["Mutable", "Read-only", "Global", "Private state"], answer: 1 }
    ] },
  { id: "ts", name: "TypeScript", level: "Advanced", color: "#3178c6", icon: "TS",
    desc: "Types, interfaces and advanced concepts",
    questions: [
      { q: "TypeScript is a superset of...", options: ["Java", "JavaScript", "C#", "Python"], answer: 1 },
      { q: "Which type is the safe alternative to any?", options: ["unknown", "never", "void", "object"], answer: 0 },
      { q: "Which keyword defines an object shape?", options: ["interface", "struct", "shape", "model"], answer: 0 },
      { q: "What does Partial<T> do?", options: ["Removes all props", "Makes all props optional", "Makes props readonly", "Deletes T"], answer: 1 },
      { q: "A function that never returns has type...", options: ["void", "null", "never", "undefined"], answer: 2 }
    ] },
  { id: "py", name: "Python", level: "Beginner", color: "#16a37f", icon: "Py",
    desc: "Syntax, structures, functions and best practices",
    questions: [
      { q: "Which symbol starts a comment?", options: ["//", "#", "--", "/*"], answer: 1 },
      { q: "Which is an immutable type?", options: ["list", "dict", "tuple", "set"], answer: 2 },
      { q: "len([1,2,3]) returns...", options: ["2", "3", "4", "Error"], answer: 1 },
      { q: "Which keyword defines a function?", options: ["func", "function", "def", "lambda only"], answer: 2 },
      { q: "What does range(3) produce?", options: ["1,2,3", "0,1,2", "0,1,2,3", "3"], answer: 1 },
      { q: "Which creates a list comprehension?", options: ["[x for x in a]", "{x in a}", "(x for a)", "<x in a>"], answer: 0 },
      { q: "How do you handle exceptions?", options: ["try/except", "catch/throw", "try/catch", "handle/error"], answer: 0 },
      { q: "PEP 8 is a...", options: ["Library", "Style guide", "Compiler", "Framework"], answer: 1 }
    ] },
  { id: "php", name: "PHP", level: "Intermediate", color: "#7a86f0", icon: "php",
    desc: "Fundamentals, arrays, OOP and common patterns",
    questions: [
      { q: "PHP variables start with...", options: ["@", "$", "&", "%"], answer: 1 },
      { q: "Which function counts array items?", options: ["size()", "length()", "count()", "total()"], answer: 2 },
      { q: "Which operator concatenates strings?", options: ["+", ".", "&", ","], answer: 1 },
      { q: "Which keyword creates a class instance?", options: ["make", "new", "create", "init"], answer: 1 },
      { q: "$_POST contains...", options: ["URL params", "Form data sent via POST", "Cookies", "Sessions"], answer: 1 },
      { q: "Which creates an associative array?", options: ["['a'=>1]", "{a:1}", "(a=1)", "<a,1>"], answer: 0 },
      { q: "Which function includes a file once?", options: ["include()", "require_once()", "load()", "import()"], answer: 1 },
      { q: "What does PDO stand for?", options: ["PHP Data Objects", "Public Data Output", "Page Data Order", "PHP Debug Option"], answer: 0 }
    ] },
  { id: "go", name: "Go", level: "Intermediate", color: "#00a7d0", icon: "Go",
    desc: "Concurrency, interfaces and Go tooling",
    questions: [
      { q: "Which keyword starts a goroutine?", options: ["async", "go", "thread", "spawn"], answer: 1 },
      { q: "Channels are created with...", options: ["new()", "make()", "chan()", "alloc()"], answer: 1 },
      { q: "Which command formats Go code?", options: ["go fmt", "go lint", "go style", "go clean"], answer: 0 },
      { q: "Go interfaces are implemented...", options: ["Explicitly", "Implicitly", "Via inheritance", "Via macros"], answer: 1 },
      { q: "Which keyword delays a call until function exit?", options: ["later", "defer", "wait", "finally"], answer: 1 },
      { q: "Short variable declaration uses...", options: ["=", ":=", "=>", "::"], answer: 1 },
      { q: "Which package handles formatted I/O?", options: ["io", "os", "fmt", "log"], answer: 2 },
      { q: "go.mod defines a...", options: ["Module", "Test", "Binary", "Thread"], answer: 0 }
    ] },
  { id: "sql", name: "SQL", level: "Intermediate", color: "#d946ef", icon: "SQL",
    desc: "Queries, joins, indexes and performance",
    questions: [
      { q: "Which clause filters rows?", options: ["WHERE", "ORDER BY", "GROUP BY", "LIMIT"], answer: 0 },
      { q: "Which JOIN returns only matching rows?", options: ["LEFT JOIN", "INNER JOIN", "FULL JOIN", "CROSS JOIN"], answer: 1 },
      { q: "Which function counts rows?", options: ["SUM()", "COUNT()", "TOTAL()", "AVG()"], answer: 1 },
      { q: "An index mainly improves...", options: ["Storage", "Read speed", "Security", "Backups"], answer: 1 },
      { q: "Which clause filters grouped results?", options: ["WHERE", "HAVING", "FILTER", "WHEN"], answer: 1 },
      { q: "PRIMARY KEY values must be...", options: ["Unique and not null", "Text", "Repeated", "Optional"], answer: 0 },
      { q: "Which removes duplicates?", options: ["UNIQUE", "DISTINCT", "SINGLE", "ONLY"], answer: 1 },
      { q: "Which statement changes existing rows?", options: ["INSERT", "UPDATE", "ALTER", "MODIFY ROW"], answer: 1 }
    ] },
  { id: "mysql", name: "MySQL", level: "Intermediate", color: "#f59e0b", icon: "My",
    desc: "Modeling, queries and optimization in MySQL",
    questions: [
      { q: "Default MySQL storage engine?", options: ["MyISAM", "InnoDB", "Memory", "CSV"], answer: 1 },
      { q: "Which auto-generates IDs?", options: ["AUTO_INCREMENT", "SERIAL_ID", "AUTO_ID", "NEXT_VAL"], answer: 0 },
      { q: "Which command shows a query plan?", options: ["DESCRIBE ONLY", "EXPLAIN", "PLAN", "SHOW QUERY"], answer: 1 },
      { q: "Which lists all tables?", options: ["SHOW TABLES", "LIST TABLES", "SELECT TABLES", "GET TABLES"], answer: 0 },
      { q: "Which enforces relations between tables?", options: ["FOREIGN KEY", "INDEX", "VIEW", "TRIGGER"], answer: 0 },
      { q: "Which limits returned rows?", options: ["TOP", "LIMIT", "ROWS", "MAX"], answer: 1 },
      { q: "Which groups transactions safely?", options: ["BEGIN ... COMMIT", "START ONLY", "SAVE", "LOCK ALL"], answer: 0 },
      { q: "Which type stores date and time?", options: ["DATETIME", "TIMER", "STAMPTEXT", "CLOCK"], answer: 0 }
    ] }
];