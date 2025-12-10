import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { BOTS } from '../constants';
import { BotType } from '../types';
import ChatWindow from '../components/ChatWindow';

const ChatPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();

  // Validate bot type
  const botConfig = Object.values(BOTS).find(b => b.id === type);

  if (!botConfig) {
    return <Navigate to="/" replace />;
  }

  return <ChatWindow botConfig={botConfig} />;
};

export default ChatPage;