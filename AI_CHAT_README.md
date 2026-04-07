# AI Chat Application

A full-stack AI chat application with React frontend and Node.js backend using WebSocket for real-time communication.

## Features

- Real-time chat with AI using WebSocket
- Support for OpenAI GPT and Google Gemini
- Streaming responses
- Clean, responsive UI with Tailwind CSS
- Error handling

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Database (if using existing HMS)
MONGODB_URI=mongodb://localhost:27017/hospital-management
JWT_SECRET=your-jwt-secret

# AI APIs - GET VALID API KEYS FROM:
# OpenAI: https://platform.openai.com/api-keys
# Gemini: https://makersuite.google.com/app/apikey
OPENAI_API_KEY=your-valid-openai-api-key
GEMINI_API_KEY=your-valid-gemini-api-key
AI_PROVIDER=gemini  # or 'openai'

# Ports
PORT=3002
FRONTEND_URL=http://localhost:5173
```

### Installation

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

## Running the Application

### Option 1: Using the run script

```bash
# Windows
run-both.bat

# Or Linux/Mac
./run-both.sh
```

### Option 2: Manual start

1. Start the backend:
   ```bash
   cd backend
   npm start
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3002
- WebSocket: ws://localhost:8082

## Usage

1. Navigate to the AI Assistant page in the application
2. Type your message in the input box
3. Press Enter or click Send
4. The AI will respond in real-time with streaming text

## Architecture

### Frontend (React + TypeScript)
- `AIAssistantPage.tsx`: Main chat component
- WebSocket connection for real-time communication
- State management for messages and streaming

### Backend (Node.js)
- `server.js`: Express server with WebSocket integration
- `aiService.js`: AI API integration (OpenAI/Gemini)
- Streaming support for real-time responses

## API Endpoints

### WebSocket
- **URL**: `ws://localhost:8082`
- **Send**: `{"question": "Your message"}`
- **Receive**:
  - `{"chunk": "text chunk"}` - Streaming response
  - `{"answer": "END"}` - End of response
  - `{"error": "error message"}` - Error

## Important Notes

### API Keys Required
The current API keys in the `.env` file are either invalid or have exceeded their quota. You need to:

1. **For OpenAI:**
   - Go to https://platform.openai.com/api-keys
   - Create a new API key
   - Add credits to your account if needed

2. **For Gemini:**
   - Go to https://makersuite.google.com/app/apikey
   - Create a new API key

3. **Update `.env` file:**
   ```env
   OPENAI_API_KEY=your-new-openai-key
   GEMINI_API_KEY=your-new-gemini-key
   AI_PROVIDER=gemini  # or 'openai'
   ```

### Current Status
- ✅ Backend WebSocket server running on port 3002
- ✅ Frontend running on port 5173
- ❌ AI APIs not working due to invalid/expired API keys
- ✅ Chat UI ready to use once APIs are configured