import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[320px] shadow-2xl"
          >
            <Card className="flex flex-col h-[400px] border-border bg-card overflow-hidden">
              <div className="bg-primary p-4 flex items-center justify-between text-primary-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="font-bold">Support Chat</span>
                </div>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/10"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto bg-muted/30">
                <div className="bg-card p-3 rounded-sm border border-border max-w-[80%] self-start">
                  <p className="text-xs text-muted-foreground mb-1">Support Agent</p>
                  <p className="text-sm">Hello! How can we help you today with your digital project?</p>
                </div>
              </div>
              
              <div className="p-4 border-t border-border bg-card">
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setMessage("");
                  }} 
                  className="flex gap-2"
                >
                  <Input 
                    placeholder="Type your message..." 
                    className="h-9"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button size="icon" className="h-9 w-9 bg-purple-600 hover:bg-purple-700">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size="icon"
        className={`h-14 w-14 rounded-full shadow-lg ${isOpen ? 'bg-muted border-border text-foreground hover:bg-muted/80' : 'bg-purple-600 hover:bg-purple-700 text-white'} transition-all duration-300`}
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-chat-widget"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </Button>
    </div>
  );
}
