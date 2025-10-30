// Utility function to log actions to console
function logAction(message) {
  const console = document.getElementById("outputConsole");
  const timestamp = new Date().toLocaleTimeString();
  const logEntry = document.createElement("p");
  logEntry.textContent = `[${timestamp}] ${message}`;
  console.appendChild(logEntry);
  console.scrollTop = console.scrollHeight;
}

// ========== 1. getElementById - Change Text and Color ==========

function changeTextById() {
  const element = document.getElementById("demoText");
  element.innerHTML =
    "<strong>Text has been changed using getElementById!</strong> 🎉";
  logAction("Changed text using getElementById and innerHTML");
}

function changeColorById() {
  const element = document.getElementById("demoText");
  const colors = ["#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  element.style.color = randomColor;
  element.style.fontWeight = "bold";
  logAction(
    `Changed color to ${randomColor} using getElementById and style property`
  );
}

// ========== 2. getElementsByTagName - Style All Paragraphs ==========

function styleByTagName() {
  const paragraphs = document.getElementsByTagName("p");
  const colors = ["#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6"];

  for (let i = 0; i < paragraphs.length; i++) {
    if (paragraphs[i].classList.contains("sample-para")) {
      paragraphs[i].style.backgroundColor = colors[i % colors.length];
      paragraphs[i].style.color = "white";
      paragraphs[i].style.fontWeight = "bold";
      paragraphs[i].style.transform = "scale(1.05)";
    }
  }
  logAction(
    `Styled ${paragraphs.length} paragraphs using getElementsByTagName`
  );
}

// ========== 3. getElementsByClassName - Change Position ==========

let isPositionChanged = false;

function changePosition() {
  const boxes = document.getElementsByClassName("movable-box");

  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.position = "relative";
    boxes[i].style.left = i * 50 + 20 + "px";
    boxes[i].style.top = i * 30 + "px";
    boxes[i].style.transform = "rotate(" + i * 15 + "deg)";
  }

  isPositionChanged = true;
  logAction("Changed position of elements using getElementsByClassName");
}

function resetPosition() {
  const boxes = document.getElementsByClassName("movable-box");

  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.left = "0px";
    boxes[i].style.top = "0px";
    boxes[i].style.transform = "rotate(0deg)";
  }

  isPositionChanged = false;
  logAction("Reset position of elements");
}

// ========== 4. innerHTML Property - Dynamic Content ==========

function updateInnerHTML() {
  const contentBox = document.getElementById("contentBox");
  contentBox.innerHTML = `
        <h3 style="color: #667eea;">Content Updated!</h3>
        <p>This content was dynamically added using <code>innerHTML</code> property.</p>
        <p>Current time: <strong>${new Date().toLocaleString()}</strong></p>
    `;
  logAction("Updated content using innerHTML property");
}

function addHTMLList() {
  const contentBox = document.getElementById("contentBox");
  contentBox.innerHTML = `
        <h3 style="color: #2ecc71;">Dynamic List Created</h3>
        <ul style="list-style-type: square; padding-left: 20px;">
            <li>Item generated dynamically</li>
            <li>Using innerHTML property</li>
            <li>JavaScript DOM manipulation</li>
            <li>Interactive web page</li>
        </ul>
    `;
  logAction("Added HTML list using innerHTML");
}

// ========== 5. Change Image Source ==========

function changeImage(imageNumber) {
  const image = document.getElementById("dynamicImage");
  const colors = ["3498db", "e74c3c", "2ecc71"];
  const color = colors[imageNumber - 1];

  image.src = `https://via.placeholder.com/300x200/${color}/ffffff?text=Image+${imageNumber}`;
  image.alt = `Dynamic Image ${imageNumber}`;

  logAction(`Changed image source to Image ${imageNumber}`);
}

// ========== 6. Add and Delete Text Nodes ==========

function addTextNode() {
  const itemList = document.getElementById("itemList");
  const inputField = document.getElementById("newItemText");
  const inputValue = inputField.value.trim();

  if (inputValue === "") {
    alert("Please enter some text!");
    return;
  }

  // Create new list item element
  const newListItem = document.createElement("li");

  // Create text node
  const textNode = document.createTextNode(inputValue);

  // Attach text node to list item
  newListItem.appendChild(textNode);

  // Attach list item to parent (ul)
  itemList.appendChild(newListItem);

  // Clear input field
  inputField.value = "";

  logAction(
    `Added new item: "${inputValue}" using createTextNode and appendChild`
  );
}

function deleteLastNode() {
  const itemList = document.getElementById("itemList");

  if (itemList.children.length > 0) {
    const lastItem = itemList.lastElementChild;
    const itemText = lastItem.textContent;
    itemList.removeChild(lastItem);
    logAction(`Deleted node: "${itemText}" using removeChild`);
  } else {
    alert("No items to delete!");
    logAction("Attempted to delete - list is empty");
  }
}

// ========== 7. jQuery Operations ==========

// Change Button Text using jQuery
function changeButtonText() {
  const newTexts = [
    "Text Changed with jQuery!",
    "jQuery is Powerful!",
    "Click Again!",
    "DOM Manipulation Made Easy",
    "Original Button Text",
  ];

  const currentText = $("#jqueryBtn").text();
  let nextIndex = newTexts.indexOf(currentText) + 1;

  if (nextIndex >= newTexts.length || nextIndex === 0) {
    nextIndex = 0;
  }

  $("#jqueryBtn").text(newTexts[nextIndex]);
  logAction(`Changed button text using jQuery .text() method`);
}

// Set Background Image using jQuery CSS Property
function setBackgroundImage() {
  $("#bgBox").css({
    "background-image":
      "url(https://via.placeholder.com/800x400/667eea/ffffff?text=jQuery+Background)",
    "background-size": "cover",
    "background-position": "center",
    color: "white",
    "font-weight": "bold",
    "text-shadow": "2px 2px 4px rgba(0,0,0,0.5)",
  });

  $("#bgBox").text("Background Image Set with jQuery!");
  logAction("Set background image using jQuery .css() method");
}

function removeBackground() {
  $("#bgBox").css({
    "background-image": "none",
    "background-color": "#ecf0f1",
    color: "#666",
    "text-shadow": "none",
  });

  $("#bgBox").text("Background removed");
  logAction("Removed background using jQuery");
}

// Access HTML Form Data using jQuery
function getFormData() {
  const name = $("#userName").val();
  const email = $("#userEmail").val();
  const country = $("#userCountry").val();

  if (!name || !email || !country) {
    $("#formOutput").html(
      '<p style="color: red;">Please fill all form fields!</p>'
    );
    return;
  }

  const formData = `
        <h4 style="color: #0769ad; margin-bottom: 10px;">Form Data Retrieved:</h4>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Country:</strong> ${country}</p>
        <p style="color: #2ecc71; margin-top: 10px;">✓ Data accessed using jQuery .val() method</p>
    `;

  $("#formOutput").html(formData);
  logAction(
    `Accessed form data using jQuery: Name=${name}, Email=${email}, Country=${country}`
  );
}

// Add Attributes using jQuery
function addAttributes() {
  // Add multiple attributes to image
  $("#attributeImage").attr({
    title: "This is a sample image with jQuery attributes",
    "data-description": "Added using jQuery attr() method",
    "data-timestamp": new Date().toISOString(),
  });

  // Add attributes to text
  $("#attributeText").attr({
    "data-info": "Custom data attribute",
    title: "Hover to see the title attribute",
  });

  // Change styling to show attributes were added
  $("#attributeText").css({
    "background-color": "#d4edda",
    "border-left": "4px solid #2ecc71",
    padding: "15px",
  });

  logAction("Added multiple attributes using jQuery .attr() method");
  alert('Attributes added successfully! Click "Show Attributes" to view them.');
}

function showAttributes() {
  const imageTitle = $("#attributeImage").attr("title");
  const imageDesc = $("#attributeImage").attr("data-description");
  const imageTime = $("#attributeImage").attr("data-timestamp");

  const textInfo = $("#attributeText").attr("data-info");
  const textTitle = $("#attributeText").attr("title");

  const message = `
IMAGE ATTRIBUTES:
• Title: ${imageTitle || "Not set"}
• Description: ${imageDesc || "Not set"}
• Timestamp: ${imageTime || "Not set"}

TEXT ATTRIBUTES:
• Data-Info: ${textInfo || "Not set"}
• Title: ${textTitle || "Not set"}
    `;

  alert(message);
  logAction("Retrieved attributes using jQuery .attr() method");
}

// Initialize jQuery operations when document is ready
$(document).ready(function () {
  logAction("DOM fully loaded and jQuery ready!");

  // Add hover effect to all buttons using jQuery
  $("button").hover(
    function () {
      $(this).css("opacity", "0.9");
    },
    function () {
      $(this).css("opacity", "1");
    }
  );

  logAction("Applied jQuery hover effects to all buttons");
});
