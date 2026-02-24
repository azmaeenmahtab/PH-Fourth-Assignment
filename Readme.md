## Answers to Questions

---

### 1. What is the difference between `getElementById`, `getElementsByClassName`, and `querySelector` / `querySelectorAll`?

#### `getElementById("id")`
- Selects an element using its id.
- Always returns only one element.
- Since id is unique, this method gives a single result.

```js
let element = document.getElementById("myId");
```

#### `getElementsByClassName("class")`
- Selects elements using a class name.
- Returns multiple elements (HTMLCollection).
- Even if there is only one element, it still returns a collection.

```js
let elements = document.getElementsByClassName("card");
```

#### `querySelector("selector")`
- Selects the first matching element.
- Uses CSS selector syntax (like `.class`, `#id`, `div p`).

```js
let element = document.querySelector(".card");
```

#### `querySelectorAll("selector")`
- Selects all matching elements.
- Returns a NodeList.

```js
let elements = document.querySelectorAll(".card");
```

**Simple Difference Summary:**
- `getElementById` → one element by id
- `getElementsByClassName` → multiple elements by class
- `querySelector` → first match using CSS selector
- `querySelectorAll` → all matches using CSS selector

---

### 2. How do you create and insert a new element into the DOM?

To create a new element:

```js
let newDiv = document.createElement("div");
newDiv.innerText = "Hello World";
document.body.appendChild(newDiv);
```

**Steps:**
1. Create element → `createElement()`
2. Add content → `innerText` or `innerHTML`
3. Insert into DOM → `appendChild()` or `append()`

---

### 3. What is Event Bubbling? And how does it work?

Event Bubbling means:

> When an event happens on a child element, it moves upward to its parent elements.

**Example:**

If we click a button inside a div:
- First → button event runs
- Then → div event runs
- Then → body event runs

So the event goes from inside to outside. This is called bubbling.

---

### 4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation means:

> Instead of adding event listeners to many child elements, we add one event listener to the parent.

Because of event bubbling, the parent can detect which child was clicked.

**Example:**

```js
document.getElementById("parent").addEventListener("click", function(event) {
  if (event.target.tagName === "BUTTON") {
    console.log("Button clicked");
  }
});
```

**Why it is useful:**
- Saves memory
- Less code
- Works for dynamically added elements

---

### 5. What is the difference between `preventDefault()` and `stopPropagation()`?

#### `preventDefault()`
- Stops the default behavior of an element.

**Example:**
- Prevent form submission
- Prevent link from opening

```js
event.preventDefault();
```

#### `stopPropagation()`
- Stops the event from moving upward (stops bubbling).

```js
event.stopPropagation();
```

**Simple Difference:**
`preventDefault()` stops the default action, `stopPropagation()` stops the event from bubbling up.