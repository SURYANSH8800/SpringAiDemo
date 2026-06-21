const chatContainer = document.getElementById("chat-container");
const chatForm = document.getElementById("chat-form");
const promptInput = document.getElementById("prompt-input");

// Append a message bubble to the chat
function addMessage(text, sender) {
  const div = document.createElement("div");
  div.classList.add("message", sender); // sender = "user" or "ai"
  div.textContent = text;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
  return div;
}

// Show typing indicator (3 bouncing dots)
function showTyping() {
  const indicator = document.createElement("div");
  indicator.classList.add("typing-indicator");
  indicator.id = "typing";
  indicator.innerHTML = "<span></span><span></span><span></span>";
  chatContainer.appendChild(indicator);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Remove typing indicator
function removeTyping() {
  const indicator = document.getElementById("typing");
  if (indicator) indicator.remove();
}

// Handle form submit
chatForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userText = promptInput.value.trim();
  if (!userText) return;

  // Show user message
  addMessage(userText, "user");
  promptInput.value = "";
  promptInput.disabled = true;
  chatForm.querySelector("button").disabled = true;

  // Show typing dots
  showTyping();

  try {
    const response = await fetch(
      "/QueryAI?prompt=" + encodeURIComponent(userText)
    );

    removeTyping();

    if (!response.ok) {
      addMessage("⚠️ Something went wrong. Please try again.", "ai");
      return;
    }

    const aiText = await response.text();
    addMessage(aiText, "ai");
  } catch (error) {
    removeTyping();
    addMessage("⚠️ Could not reach the server. Is it running?", "ai");
  } finally {
    promptInput.disabled = false;
    chatForm.querySelector("button").disabled = false;
    promptInput.focus();
  }
});
