# Section 5 – Refactoring Code Smells in Practice

Code Smells

1. Mysterious Names - Variables like c, a, b, h don't clearly indicate their purpose
2. Duplicated Code - The counter update logic is repeated in all three event handlers
3. Magic Numbers/Strings - Hardcoded colors "pink" and "lightblue"
4. Long Method - The setup() function does too many things
5. Shotgun Surgery - Changes to counter display logic would require modifying multiple places
6. Data Clumps - HTML element IDs are scattered as string literals
7. Feature Envy - Direct DOM manipulation scattered throughout

Refactoring Patterns

1. Applied Extract class to Split setup() into createHTML(), cacheElements(), attachEventListeners() to fix Feature Envy and long method. Long methods are hard to understand and this helps make things approachable.
2. Rename Variable - c → counterValue fixes mysterious names and makes variables easier to understand throughout. Removes ambiguity
3. Replace Magic Literal - Colors extracted as named constants fix magic strings for hard coded colors, making bits of code like 'document.body.style.backgroundColor = isOdd ? ODD_COLOR : EVEN_COLOR;' make sense when looking at this line alone.
4. Remove Duplication - Single updateCounterDisplay() eliminates shotgun surgery & duplicated code. Instead of data being manipulated in multiple functions, consolidates into one function that is called from others instead. the updateCounterDisplay() function reduces the amount of times that other functions have to perform actions.
5. Extract Variable - applied to HTML elements to remove data clump smell. Makes HTML elements clear, and modifiable for future development.
6. Move Method - applied to dom manipulation click function, moves all dom manipulation to updateCounterDisplay. This helps feature envy creating a clear separation between business logic and presentation logic.
