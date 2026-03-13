import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { ChatInterface } from './components/ChatInterface';
import { MessageInput } from './components/MessageInput';

interface Agent {
  id: string;
  name: string;
  title: string;
  isOnline: boolean;
}

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

const agents: Agent[] = [
  {
    id: 'dean-nelson',
    name: 'Dean Nelson',
    title: 'Founder, iMasons',
    isOnline: true,
  },
  {
    id: 'industry-a',
    name: 'Industry Incumbent A',
    title: 'Data Center Architect',
    isOnline: false,
  },
  {
    id: 'industry-b',
    name: 'Industry Incumbent B',
    title: 'Sustainability Director',
    isOnline: true,
  },
  {
    id: 'mining-specialist',
    name: 'Mining Specialist',
    title: 'Ops Engineer',
    isOnline: true,
  },
];

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'assistant',
    content:
      'Hello, I am the iMasons Intelligence Agent. I have been trained on proprietary data center infrastructure data and interviews from industry leaders. How can I assist your research today?',
  },
];

export default function App() {
  const [selectedAgent, setSelectedAgent] = useState('dean-nelson');
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const currentAgent = agents.find((a) => a.id === selectedAgent);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content,
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on the proprietary data center infrastructure research, I can provide insights into that topic. What specific aspect would you like to explore?",
        "That's an excellent question. From the interviews with industry leaders, there are several key considerations to discuss.",
        "Let me share some insights from the data center architecture research that relates to your question.",
      ];
      
      const aiMessage: Message = {
        id: messages.length + 2,
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const handleSelectAgent = (agentId: string) => {
    setSelectedAgent(agentId);
    const agent = agents.find((a) => a.id === agentId);
    if (agent) {
      setMessages([
        {
          id: 1,
          role: 'assistant',
          content: `Hello, I am the iMasons Intelligence Agent trained on ${agent.name}'s expertise in ${agent.title.toLowerCase()}. How can I assist your research today?`,
        },
      ]);
    }
  };

  return (
    <div className="flex h-screen bg-[#0a1628] text-white overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar
        agents={agents}
        selectedAgent={selectedAgent}
        onSelectAgent={handleSelectAgent}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <TopBar currentAgent={currentAgent?.name || 'Dean Nelson'} agentIsOnline={currentAgent?.isOnline ?? true} />
        <ChatInterface messages={messages} />
        <MessageInput
          onSendMessage={handleSendMessage}
          placeholder={`Ask ${currentAgent?.name || 'Dean Nelson'} about data center infrastructure...`}
        />
      </div>
    </div>
  );
}
