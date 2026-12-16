# MDN Curriculum "6. JavaScript fundamentals" – Learning outcomes (Original, Englisch)
Quelle: https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/
Jede Lerneinheit MUSS alle genannten Outcomes inhaltlich abdecken.

## 6.1 Variables  (slug: variablen) – MDN: .../Learn_web_development/Core/Scripting/Variables
- Understand what variables are and why they are so important in programming generally, not just JavaScript.
- Declaring variables with `let` and initializing them with values.
- Reassigning variables with new values.
- Creating constants with `const`.
- The difference between variables and constants, and when you would use each one.
- Understand variable naming best practices. All examples should show good variable naming practices.
- The different types of value that can be stored in variables — strings, numbers, booleans, arrays, and objects. (+ undefined/null, typeof)

## 6.2 Math (slug: math) – .../Scripting/Math
- Basic number operations — add, subtract, multiply, divide (+ remainder %, exponent **).
- Numbers are not numbers if they are defined as strings; how this causes calculations to go wrong.
- Converting strings to numbers with `Number()` (NaN).
- Operator precedence.
- Incrementing and decrementing (++, --).
- Assignment operators, e.g. addition assignment and subtraction assignment (+=, -=, *=, /=).
- Comparison operators (===, !==, <, >, <=, >=; difference == vs ===).
- Basic `Math` object methods, such as `Math.random()`, `Math.floor()`, `Math.ceil()` (+ round, max, min, abs).

## 6.3 Text (slug: text) – .../Scripting/Strings and .../Scripting/Useful_string_methods
- Creating string literals. The need for matching quotes. String concatenation.
- Escaping characters in strings (\' \" \\ \n).
- Template literals: using variables in template literals; multiline template literals.
- String manipulation using common properties and methods: `length`, `toString()`, `includes()`, `indexOf()`, `slice()`, `toLowerCase()` and `toUpperCase()`, `replace()` (+ trim, startsWith, split maybe).

## 6.4 Arrays (slug: arrays) – .../Scripting/Arrays
- What an array is — a structure that holds a list of values.
- Syntax of arrays — `[a, b, c]` and accessor syntax `myArray[x]` (zero-based index).
- Modifying array values with `myArray[x] = y`.
- Array manipulation using common properties and methods: `length`, `indexOf()`, `push()` and `pop()`, `shift()` and `unshift()`, `join()` and `split()`.
- Advanced array methods such as `forEach()`, `map()` and `filter()`.

## 6.5 Conditionals (slug: bedingungen) – .../Scripting/Conditionals
- What a conditional is — a code structure for running different code paths depending on a test result.
- `if ... else ... else if`.
- Using comparison operators to create tests.
- AND, OR, and NOT in tests (&&, ||, !). Truthy/falsy basics.
- Switch statements (incl. break, default).
- Ternary operators.

## 6.6 Loops (slug: schleifen) – .../Scripting/Loops
- The purpose of loops — do something very similar many times without repeating the same code.
- Basic `for` loops.
- Looping through collections with `for ... of`.
- (Note from MDN: many other loop types exist; only understand purpose and most common types. while may be mentioned briefly.)
- `break` and `continue`.

## 6.7 Functions (slug: funktionen) – .../Scripting/Functions, Build_your_own_function, Return_values
- Purpose of functions — reusable blocks of code that can be called wherever needed.
- Functions are used everywhere in JavaScript; some are built into the browser, some are user-defined.
- The difference between functions and methods.
- Invoking a function. Return values.
- Global scope and function/block scope.
- Passing in arguments to function calls (parameters vs arguments).
- Named and anonymous functions.
- Building your own custom functions: including parameters, including return values.
- Callback functions — arguments to functions can themselves be functions, and what this pattern is used for.
- Arrow functions.

## 6.8 JavaScript object basics (slug: objekte) – .../Scripting/Object_basics
- In JavaScript most things are objects.
- Basic syntax: object literals; properties and methods; nesting objects and arrays in objects.
- Using constructors to create a new object (constructor functions / `new`; mention `class` briefly).
- Object scope, and `this`.
- Accessing properties and methods — bracket and dot syntax.
- Object destructuring.

## 6.9 DOM scripting (slug: dom) – .../Scripting/DOM_scripting
- What the DOM is — the browser's internal representation of the document's HTML structure as a hierarchy of objects, which can be manipulated using JavaScript.
- Important parts of a web browser and how they are represented in JavaScript — `Navigator`, `Window`, and `Document`.
- How DOM nodes exist relative to each other in the DOM tree — root, parent, child, sibling, descendant.
- Getting references to DOM nodes, e.g. `querySelector()` (+ querySelectorAll) and `getElementById()`.
- Creating new nodes, e.g. with `innerHTML` and `createElement()` (+ textContent; mention XSS risk of innerHTML with untrusted text).
- Adding and removing nodes to/from the DOM with `appendChild()` and `removeChild()` (+ remove()).
- Adding attributes with `setAttribute()`.
- Manipulating styles with `Element.style.*` and `Element.classList.*`.

## 6.10 Events (slug: ereignisse) – .../Scripting/Events, Event_bubbling
- What events are — a signal fired by the browser when something significant happens, which the developer can run code in response to.
- Event handlers: `addEventListener()` and `removeEventListener()`; event handler properties; inline event handler attributes, and why you shouldn't use them.
- Event objects (event.target, event.type, event.key …).
- Preventing default behavior with `preventDefault()` (e.g. form submit, link click).
- Event delegation (event bubbling, event.target / closest()).

## 6.11 Async JavaScript basics (slug: asynchron) – .../Extensions/Async_JS
- Concept of asynchronous JavaScript — what it is and how it differs from synchronous JavaScript.
- Callbacks and events have historically provided the means to do asynchronous programming (setTimeout, event listeners).
- Modern asynchronous programming with async functions and `await`: basic usage; understanding async function return values (always a Promise); error handling with `try ... catch`.
- Promises: async/await use promises under the hood; chaining promises (`then`); catching errors with `catch()` (+ finally, Promise.all optionally).

## 6.12 Network requests with fetch() (slug: fetch) – .../Scripting/Network_requests
- `fetch()` is used for asynchronous network requests, by far the most common async use case on the web.
- Common resource types fetched: text content, JSON, media assets (images/blob), etc.
- Data from RESTful APIs. Basic concepts behind REST, including common patterns such as CRUD.
- Single-page apps (SPAs) and the issues surrounding them: accessibility issues behind asynchronous updates (content updates not announced by screen readers by default); usability issues (loss of history, breaking the back button).
- HTTP basics. Common HTTP methods GET, DELETE, POST, PUT, and how they are handled via `fetch()` (+ status codes, response.ok, headers, body).
- IMPORTANT: Examples must use the built-in practice server of this app (relative URLs, see AUTHORING.md "Übungsserver"), not external URLs.

## 6.13 Working with JSON (slug: json) – .../Scripting/JSON
- What JSON is — a very commonly used data format based on JavaScript object syntax.
- JSON can also contain arrays.
- Retrieve JSON as a JavaScript object using Web APIs (e.g. `Response.json()` in the Fetch API).
- Access values inside JSON data using bracket and dot syntax.
- Converting between objects and text using `JSON.parse()` and `JSON.stringify()`.
- (Syntax rules: double quotes for keys & strings, no trailing commas, no comments, no functions/undefined; parse errors.)

## 6.14 Libraries and frameworks (slug: bibliotheken) – .../Core/Frameworks_libraries/Introduction
- What third-party code is — functionality written by someone else that you can use in your own project.
- Why developers use third-party code: efficiency and productivity; compatibility (optimized across browsers/devices, build targets); support/ecosystem (communities, plugins).
- Difference between libraries and frameworks: a library tends to be a single component that solves a specific problem (e.g. chart.js, three.js), unopinionated; a framework is a more expansive architecture for complete applications, enforces a coding style and control flow ("inversion of control", "Hollywood principle").
- Why use frameworks: save time; many companies use React/Angular/Vue etc.; jobs.
- Why a framework is not always the right choice: overkill for small projects (vanilla JS may be better); adds lots of JS to initial download (performance); own syntax/conventions → learning curve; may be incompatible with existing codebase; needs regular updates (maintenance); may introduce accessibility issues (e.g. SPA-style client-side routing).
- How to choose: solves your problems with advantages outweighing negatives; good support and friendly community; actively maintained (not updated for over a year → avoid).
- Practical: how to include a library (script tag/CDN, npm – conceptual), version, licence, security (supply chain) briefly.

## 6.15 Debugging JavaScript (slug: debugging) – .../Scripting/What_went_wrong
- Different types of JavaScript errors, e.g. syntax errors and logic errors (+ runtime errors).
- Common JavaScript error messages and what they mean (SyntaxError, ReferenceError, TypeError e.g. "x is not a function"/"Cannot read properties of undefined", RangeError).
- Using browser developer tools (F12 / Ctrl+Shift+I) to inspect the JavaScript running on the page and see errors: Console, Sources/Debugger, Network.
- Using `console.log()` and `console.error()` for simple debugging (+ console.table, warn).
- Error handling: using conditionals to avoid errors; `try ... catch` (+ finally); `throw` (+ Error objects).
- Advanced debugging with breakpoints, watchers, stepping, the `debugger` statement etc.

## Einführung (slug: einfuehrung, position 0) – schon fertig (Referenz): .../Scripting/What_is_JavaScript, A_first_splash
