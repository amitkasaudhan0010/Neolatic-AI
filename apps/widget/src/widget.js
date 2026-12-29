(function () {
  'use strict';

  // Find configuration from script tag attributes
  const currentScript = document.currentScript || Array.from(document.querySelectorAll('script')).find(s => s.src && s.src.includes('widget.js'));
  const assistantId = currentScript ? currentScript.getAttribute('data-assistant-id') : null;
  const apiUrl = (currentScript ? currentScript.getAttribute('data-api-url') : null) || 'http://localhost:8000';

  if (!assistantId) {
    console.error('Neolattic AI Widget: Missing data-assistant-id attribute on script tag.');
    return;
  }

  // Prevent duplicate instantiation
  if (window.__NeolatticWidgetLoaded__) return;
  window.__NeolatticWidgetLoaded__ = true;

  // Create widget host element
  const hostElement = document.createElement('div');
  hostElement.id = 'neolattic-chat-widget-root';
  document.body.appendChild(hostElement);

  // Attach Shadow DOM for complete CSS & DOM encapsulation
  const shadow = hostElement.attachShadow({ mode: 'open' });

  // Add Encapsulated Styles
  const style = document.createElement('style');
  style.textContent = `
    :host {
      all: initial;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      z-index: 999999;
      position: fixed;
      bottom: 24px;
      right: 24px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    /* Floating Toggle Button */
    .widget-button {
      width: 60px;
      height: 60px;
      border-radius: 30px;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      box-shadow: 0 8px 24px rgba(124, 58, 237, 0.35);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.25s ease;
      position: relative;
    }

    .widget-button:hover {
      transform: scale(1.08);
      box-shadow: 0 12px 32px rgba(124, 58, 237, 0.45);
    }

    .widget-button svg {
      width: 28px;
      height: 28px;
      fill: #ffffff;
      transition: transform 0.2s ease;
    }

    /* Chat Container Window */
    .chat-container {
      position: absolute;
      bottom: 80px;
      right: 0;
      width: 380px;
      height: 580px;
      max-width: calc(100vw - 32px);
      max-height: calc(100vh - 120px);
      background: #ffffff;
      border-radius: 20px;
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.16);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      opacity: 0;
      transform: translateY(20px) scale(0.95);
      pointer-events: none;
      transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      border: 1px solid rgba(229, 231, 235, 0.8);
    }

    .chat-container.open {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }

    /* Header */
    .chat-header {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      padding: 18px 20px;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .chat-header-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 16px;
      color: #ffffff;
      border: 2px solid rgba(255, 255, 255, 0.4);
    }

    .header-text h3 {
      font-size: 16px;
      font-weight: 600;
      color: #ffffff;
    }

    .header-text span {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.8);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
    }

    .close-btn {
      background: none;
      border: none;
      color: rgba(255, 255, 255, 0.8);
      cursor: pointer;
      padding: 4px;
      border-radius: 8px;
      transition: color 0.2s, background 0.2s;
    }

    .close-btn:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.15);
    }

    /* Message Area */
    .messages-area {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 14px;
      background: #f9fafb;
    }

    .message-row {
      display: flex;
      flex-direction: column;
      max-width: 85%;
    }

    .message-row.user {
      align-self: flex-end;
    }

    .message-row.assistant {
      align-self: flex-start;
    }

    .bubble {
      padding: 12px 16px;
      border-radius: 16px;
      font-size: 14px;
      line-height: 1.5;
      word-break: break-word;
    }

    .message-row.user .bubble {
      background: #4f46e5;
      color: #ffffff;
      border-bottom-right-radius: 4px;
    }

    .message-row.assistant .bubble {
      background: #ffffff;
      color: #1f2937;
      border: 1px solid #e5e7eb;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
      border-bottom-left-radius: 4px;
    }

    .source-tag {
      margin-top: 6px;
      font-size: 11px;
      color: #6b7280;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: #f3f4f6;
      padding: 3px 8px;
      border-radius: 6px;
      width: fit-content;
    }

    /* Typing Indicator */
    .typing-indicator {
      display: flex;
      gap: 4px;
      padding: 12px 16px;
      background: #ffffff;
      border-radius: 16px;
      border: 1px solid #e5e7eb;
      width: fit-content;
    }

    .typing-indicator span {
      width: 6px;
      height: 6px;
      background: #9ca3af;
      border-radius: 50%;
      animation: bounce 1.4s infinite ease-in-out both;
    }

    .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
    .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }

    @keyframes bounce {
      0%, 80%, 100% { transform: scale(0); }
      40% { transform: scale(1); }
    }

    /* Footer & Input */
    .chat-footer {
      padding: 16px;
      background: #ffffff;
      border-top: 1px solid #e5e7eb;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .input-form {
      display: flex;
      align-items: center;
      gap: 8px;
      background: #f3f4f6;
      border-radius: 12px;
      padding: 6px 12px;
      border: 1px solid transparent;
      transition: border-color 0.2s, background 0.2s;
    }

    .input-form:focus-within {
      border-color: #6366f1;
      background: #ffffff;
    }

    .chat-input {
      flex: 1;
      border: none;
      background: transparent;
      outline: none;
      font-size: 14px;
      color: #1f2937;
      padding: 8px 0;
      resize: none;
      max-height: 80px;
    }

    .send-btn {
      background: #4f46e5;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #ffffff;
      transition: background 0.2s;
    }

    .send-btn:hover {
      background: #4338ca;
    }

    .send-btn:disabled {
      background: #d1d5db;
      cursor: not-allowed;
    }

    .branding {
      text-align: center;
      font-size: 11px;
      color: #9ca3af;
    }

    .branding a {
      color: #6366f1;
      text-decoration: none;
      font-weight: 600;
    }
  `;

  shadow.appendChild(style);

  // Widget DOM Skeleton
  const container = document.createElement('div');
  container.innerHTML = `
    <div class="chat-container" id="chatWindow">
      <div class="chat-header">
        <div class="chat-header-info">
          <div class="avatar" id="botAvatar">AI</div>
          <div class="header-text">
            <h3 id="botName">AI Assistant</h3>
            <span><div class="status-dot"></div> Always online</span>
          </div>
        </div>
        <button class="close-btn" id="closeBtn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="messages-area" id="messagesArea">
        <div class="message-row assistant">
          <div class="bubble" id="welcomeBubble">Hello! How can I help you today?</div>
        </div>
      </div>

      <div class="chat-footer">
        <form class="input-form" id="chatForm">
          <input type="text" class="chat-input" id="messageInput" placeholder="Type a message..." autocomplete="off" />
          <button type="submit" class="send-btn" id="sendBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
          </button>
        </form>
        <div class="branding">
          Powered by <a href="https://neolattic.ai" target="_blank" rel="noopener">Neolattic AI</a>
        </div>
      </div>
    </div>

    <div class="widget-button" id="toggleBtn">
      <svg id="chatIcon" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
    </div>
  `;

  shadow.appendChild(container);

  // DOM Elements
  const toggleBtn = shadow.getElementById('toggleBtn');
  const closeBtn = shadow.getElementById('closeBtn');
  const chatWindow = shadow.getElementById('chatWindow');
  const messagesArea = shadow.getElementById('messagesArea');
  const chatForm = shadow.getElementById('chatForm');
  const messageInput = shadow.getElementById('messageInput');
  const botName = shadow.getElementById('botName');
  const botAvatar = shadow.getElementById('botAvatar');
  const welcomeBubble = shadow.getElementById('welcomeBubble');

  let isOpen = false;

  // Toggle open/close
  function toggleChat() {
    isOpen = !isOpen;
    if (isOpen) {
      chatWindow.classList.add('open');
      messageInput.focus();
    } else {
      chatWindow.classList.remove('open');
    }
  }

  toggleBtn.addEventListener('click', toggleChat);
  closeBtn.addEventListener('click', toggleChat);

  // Fetch Assistant Info
  async function loadAssistantConfig() {
    try {
      const res = await fetch(`${apiUrl}/api/v1/assistants/${assistantId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.name) botName.textContent = data.name;
        if (data.name) botAvatar.textContent = data.name.substring(0, 2).toUpperCase();
        if (data.welcome_message) welcomeBubble.textContent = data.welcome_message;
      }
    } catch (err) {
      console.warn('Neolattic AI Widget: Could not fetch assistant details, using defaults.');
    }
  }

  loadAssistantConfig();

  // Scroll to bottom
  function scrollToBottom() {
    messagesArea.scrollTop = messagesArea.scrollHeight;
  }

  // Append user or bot message
  function appendMessage(text, sender, sources = []) {
    const row = document.createElement('div');
    row.className = `message-row ${sender}`;

    let html = `<div class="bubble">${escapeHtml(text)}</div>`;

    if (sources && sources.length > 0) {
      sources.forEach(src => {
        html += `<div class="source-tag">📄 Source: ${escapeHtml(src.title)}</div>`;
      });
    }

    row.innerHTML = html;
    messagesArea.appendChild(row);
    scrollToBottom();
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Append typing indicator
  function showTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'message-row assistant';
    row.id = 'typingIndicatorRow';
    row.innerHTML = `
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    `;
    messagesArea.appendChild(row);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const indicator = shadow.getElementById('typingIndicatorRow');
    if (indicator) indicator.remove();
  }

  // Handle Send Form
  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (!text) return;

    messageInput.value = '';
    appendMessage(text, 'user');
    showTypingIndicator();

    try {
      const res = await fetch(`${apiUrl}/api/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          assistant_id: assistantId,
          message: text
        })
      });

      removeTypingIndicator();

      if (res.ok) {
        const data = await res.json();
        appendMessage(data.reply, 'assistant', data.sources);
      } else {
        appendMessage("I'm sorry, I ran into an issue connecting to the AI server.", 'assistant');
      }
    } catch (err) {
      removeTypingIndicator();
      appendMessage("Unable to reach the assistant server. Please check your internet connection.", 'assistant');
    }
  });

})();
