# 🗨️ Chat Application UI – Development Prompt

## Objective
Design and implement a **chat application page UI** inspired by **Microsoft Teams**.  
The page should be divided into a **left-side user panel** and a **main chat body**, supporting all essential chat features required for a modern real-time messaging application.

---

## Layout Requirements

### 1. Overall Page Layout
- Use a **responsive grid system** (e.g., Bootstrap, CSS Grid, or Flexbox).
- The page should be divided into two main sections:
  - **Left Panel (User List)** → ~`col-md-3`
  - **Main Chat Body** → ~`col-md-9`

---

## Left Side Panel (User List)

### Functional Requirements
- Display a **scrollable list of users / contacts**
- Each user item should show:
  - Profile picture / avatar
  - User name
  - Online / offline / last-seen status
  - Last message preview
  - Timestamp of last message
  - Unread message count badge (if applicable)

### UI Behavior
- Highlight the **currently selected user**
- Search bar at the top to filter users
- Should support large user lists with smooth scrolling

---

## Main Chat Body

### 1. Chat Header
- Display:
  - Selected user's name
  - Profile image
  - Online / typing indicator
  - Optional action buttons (call, video call, info)

---

### 2. Message Display Area
- Scrollable message history
- Messages should support:
  - Text messages
  - File messages (documents, images, videos, audio)
  - Emoji reactions
  - Timestamps
  - Read / delivered indicators
- Different UI styling for:
  - Sender messages
  - Receiver messages

---

### 3. Chat Input Area

#### Input Features
- Text input field (multi-line support)
- Send button
- Emoji picker
- File attachment button
- Voice note button (optional)

#### File Handling
- Support **file selection via file picker**
- Support **drag and drop file upload**
- Show file preview before sending
- Show upload progress indicator

---

## Drag & Drop Support
- Users should be able to:
  - Drag files into the chat body or input area
  - See visual feedback when dragging files
  - Upload multiple files at once

---

## Additional Functional Requirements
- Typing indicator
- Message delivery status (sent, delivered, read)
- Auto-scroll to latest message
- Responsive behavior for tablet and mobile
- Keyboard accessibility (Enter to send, Shift+Enter for new line)

---

## Technology Guidelines
- UI-only implementation (no backend required unless specified)
- Can be implemented using:
  - HTML, CSS, JavaScript
  - React / Angular / Vue
  - Bootstrap / Tailwind CSS
- Code should be:
  - Modular
  - Clean
  - Scalable
  - Well-commented

---

## Output Expectations
- Provide:
  - UI layout code
  - Component structure (if using a framework)
  - Styling strategy
- The final UI should closely resemble the **Microsoft Teams chat experience** in behavior and usability.

---

## Notes
- Focus on **usability and UX**
- Assume real-time messaging support exists
- Avoid backend logic unless explicitly required
