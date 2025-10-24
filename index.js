// References to DOM elements
const form = document.getElementById("add-item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");

// Utility: Create Close Button
function createCloseButton() {
  const button = document.createElement("button");
  button.className = "close";
  button.textContent = "\u00D7"; // Multiplication sign
  return button;
}

// Add close buttons to any existing list items (if page has static items)
document.querySelectorAll("#item-list li").forEach((li) => {
  li.appendChild(createCloseButton());
});

// Event Delegation: Handle clicking on items and close buttons
// Add a single event listener to the parent list (event delegation)
itemList.addEventListener("click", (event) => {
  // Get the specific element that was clicked on
  const target = event.target;

  // Check if the clicked element is a list item (LI)
  if (target.tagName === "LI") {
    // If it is, toggle the "checked" class on that list item
    target.classList.toggle("checked");
  }
  // Check if the clicked element is the close button
  if (target.classList.contains("close")) {
    // If it is, find the parent element (which is the LI)
    // and remove that parent element from the list
    target.parentElement.remove();
  }
});

// Handle Form Submission for Adding Items
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const newItemText = itemInput.value.trim();
  if (!newItemText) return; // Stop if input is empty

  // 1. Create a Date object for the current time
  const now = new Date();

  // 2. Format the date and time into a readable string
  const timestamp = now.toLocaleString(); // e.g., "10/24/2025, 10:26:00 AM"

  // 3. Create the list item and use innerHTML for the text and timestamp
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${newItemText}</span><br>
    <small class="timestamp">${timestamp}</small>
  `;

  // Append the close button
  li.appendChild(createCloseButton());

  // Append to the list
  itemList.appendChild(li);

  // Clear input field
  form.reset();
});
