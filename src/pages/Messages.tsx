import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Send, ArrowLeft } from "lucide-react";

interface Message {
  id: number;
  sender: string;
  text: string;
  time: string;
  isOwn: boolean;
}

interface Conversation {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatar: string;
}

const mockConversations: Conversation[] = [
  {
    id: 1,
    name: "Rahul Kumar",
    lastMessage: "Yes, the book is still available",
    time: "2m ago",
    unread: 2,
    avatar: "RK"
  },
  {
    id: 2,
    name: "Priya Sharma",
    lastMessage: "Can we meet tomorrow?",
    time: "1h ago",
    unread: 1,
    avatar: "PS"
  },
  {
    id: 3,
    name: "Amit Patel",
    lastMessage: "The bike is in great condition",
    time: "3h ago",
    unread: 0,
    avatar: "AP"
  }
];

const mockMessages: Message[] = [
  {
    id: 1,
    sender: "You",
    text: "Hi! Is the Engineering Mathematics book still available?",
    time: "10:30 AM",
    isOwn: true
  },
  {
    id: 2,
    sender: "Rahul Kumar",
    text: "Yes, it's still available. Would you like to see it?",
    time: "10:32 AM",
    isOwn: false
  },
  {
    id: 3,
    sender: "You",
    text: "Great! Can we meet tomorrow?",
    time: "10:35 AM",
    isOwn: true
  }
];

export default function Messages() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedConversation, setSelectedConversation] = useState<number>(1);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  useEffect(() => {
    const seller = searchParams.get("seller");
    const offer = searchParams.get("offer");
    
    if (seller && offer) {
      const offerMessage: Message = {
        id: messages.length + 1,
        sender: "You",
        text: `I'd like to offer ₹${parseFloat(offer).toLocaleString()} for this item.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: true
      };
      setMessages([...messages, offerMessage]);
    }
  }, [searchParams]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg: Message = {
        id: messages.length + 1,
        sender: "You",
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: true
      };
      setMessages([...messages, newMsg]);
      setNewMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-3xl font-bold">Messages</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Conversations List */}
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Conversations</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {mockConversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv.id)}
                      className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                        selectedConversation === conv.id ? "bg-muted" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar>
                          <AvatarFallback>{conv.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold truncate">{conv.name}</span>
                            {conv.unread > 0 && (
                              <Badge variant="default" className="ml-2">{conv.unread}</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                          <span className="text-xs text-muted-foreground">{conv.time}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Chat Area */}
            <Card className="md:col-span-2">
              <CardHeader className="border-b border-border">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>RK</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>Rahul Kumar</CardTitle>
                    <p className="text-sm text-muted-foreground">Active now</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4 mb-4" style={{ minHeight: "400px", maxHeight: "400px", overflowY: "auto" }}>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          msg.isOwn
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <span className="text-xs opacity-70 mt-1 block">{msg.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 border-t border-border pt-4">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage} size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
