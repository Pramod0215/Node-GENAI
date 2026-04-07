import React, { useState, useRef, useEffect } from 'react';
import { useAIAssistant } from '../hooks/useAIAssistant';
import { aiAssistantService } from '../services/aiAssistantService';
import { generateId } from '@/utils/helpers';

const AIAssistantPage: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const { messages, addMessage } = useAIAssistant();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  useEffect(() => {
    // Establish WebSocket connection
    const ws = new WebSocket('ws://localhost:8082');
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('WebSocket connected');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.chunk) {
          // Streaming chunk - append to streaming message
          setStreamingMessage(prev => prev + data.chunk);
        } else if (data.answer === 'END') {
          // End of streaming - add as final message
          if (streamingMessage) {
            const aiMessage = {
              id: generateId(),
              sender: 'assistant' as const,
              content: streamingMessage,
              timestamp: new Date().toISOString(),
            };
            addMessage(aiMessage);
          }
          setStreamingMessage('');
          setIsLoading(false);
        } else if (data.error) {
          console.error('Server error:', data.error);
          setStreamingMessage('');
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
        setStreamingMessage('');
        setIsLoading(false);
      }
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setStreamingMessage('');
      setIsLoading(false);
    };

    return () => {
      ws.close();
    };
  }, [addMessage, streamingMessage]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;

    // Add user message
    const userMessage = {
      id: generateId(),
      sender: 'user' as const,
      content: inputValue,
      timestamp: new Date().toISOString(),
    };
    addMessage(userMessage);

    // Send to WebSocket
    wsRef.current.send(JSON.stringify({ question: inputValue }));
    setInputValue('');
    setIsLoading(true);
    setStreamingMessage('');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
        <h1 className="text-2xl font-bold">🤖 AI Health Assistant</h1>
        <p className="text-blue-100 mt-2">Ask health-related questions anytime</p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-5xl mb-4">🤖</div>
              <p className="text-gray-600 text-lg">Welcome to the AI Health Assistant</p>
              <p className="text-gray-500 mt-2">Ask any health-related questions and I'll be happy to help!</p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-gray-300 text-gray-800 rounded-bl-none'
                }`}
              >
                <p>{message.content}</p>
                <p
                  className={`text-xs mt-2 ${
                    message.sender === 'user'
                      ? 'text-blue-100'
                      : 'text-gray-600'
                  }`}
                >
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))
        )}
        {isLoading && streamingMessage && (
          <div className="flex justify-start">
            <div className="bg-gray-300 text-gray-800 px-4 py-3 rounded-lg rounded-bl-none">
              <p>{streamingMessage}</p>
              <div className="flex gap-2 mt-2">
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form
        onSubmit={handleSendMessage}
        className="border-t border-gray-200 bg-white p-4"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your health question..."
            disabled={isLoading}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default AIAssistantPage;
