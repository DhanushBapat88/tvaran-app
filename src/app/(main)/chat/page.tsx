
"use client";

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ArrowLeft, Loader } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useId } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { chatWithCoach } from '@/ai/flows/ai-coach-chat';
import { useAssessments } from '@/lib/hooks/use-assessments';
import { LoadingSpinner } from '@/components/loading-spinner';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export default function ChatPage() {
  const router = useRouter();
  const { assessments } = useAssessments();
  const [messages, setMessages] = useState<Message[]>([
    { id: 'initial-message', text: "Hello! I'm your Tvaran AI Coach. How can I help you with your performance today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const avatar = PlaceHolderImages.find(p => p.id === 'user-avatar');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { id: `${id}-user-${Date.now()}`, text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const assessmentHistory = JSON.stringify(assessments);
      const response = await chatWithCoach({ message: input, assessmentHistory });
      const botMessage: Message = { id: `${id}-bot-${Date.now()}`, text: response.reply, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: `${id}-error-${Date.now()}`,
        text: "Sorry, I'm having trouble connecting right now. Please try again later.",
        sender: 'bot'
      };
      setMessages(prev => [...prev, errorMessage]);
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <header className="flex items-center gap-4 p-4 border-b bg-card">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-primary">
            <AvatarFallback><Bot /></AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-lg">Tvaran AI Coach</h2>
            <p className="text-xs text-muted-foreground">Your personal performance assistant</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((message) => (
          <div key={message.id} className={cn("flex items-end gap-3", message.sender === 'user' ? 'justify-end' : 'justify-start')}>
            {message.sender === 'bot' && (
              <Avatar className="h-8 w-8">
                <AvatarFallback><Bot /></AvatarFallback>
              </Avatar>
            )}
            <div className={cn(
              "max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl",
              message.sender === 'user' 
                ? 'bg-primary text-primary-foreground rounded-br-none'
                : 'bg-muted text-muted-foreground rounded-bl-none'
            )}>
              <p className="text-sm">{message.text}</p>
            </div>
             {message.sender === 'user' && (
              <Avatar className="h-8 w-8">
                <AvatarImage src={avatar?.imageUrl} alt="User Avatar" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
         {isLoading && (
          <div className="flex items-end gap-3 justify-start">
            <Avatar className="h-8 w-8">
              <AvatarFallback><Bot /></AvatarFallback>
            </Avatar>
            <div className="bg-muted text-muted-foreground rounded-2xl rounded-bl-none p-3 flex items-center">
              <LoadingSpinner className="w-4 h-4" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <footer className="p-4 border-t bg-card">
        <div className="relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your AI coach..."
            className="pr-12 h-12"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9"
            onClick={handleSend}
            disabled={isLoading || input.trim() === ''}
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </footer>
    </div>
  );
}
