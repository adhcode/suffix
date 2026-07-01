'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SquarePen, Send } from "lucide-react";

export function ComposeModal() {
  const [open, setOpen] = useState(false);
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // Simulate sending delay for UI demonstration
    setTimeout(() => {
      alert('✨ Email sent successfully! (Mock mode - no actual email sent)');
      setTo('');
      setSubject('');
      setBody('');
      setOpen(false);
      setIsSending(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full gap-2">
          <SquarePen className="h-4 w-4" />
          Compose
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px] bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">New Message</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSend} className="space-y-4 pt-2">
          <div>
            <Input 
              type="email" 
              placeholder="To (e.g. boss@company.com)" 
              value={to} 
              onChange={(e) => setTo(e.target.value)} 
              required
              className="text-black border-gray-200"
            />
          </div>
          <div>
            <Input 
              type="text" 
              placeholder="Subject" 
              value={subject} 
              onChange={(e) => setSubject(e.target.value)} 
              required
              className="text-black border-gray-200"
            />
          </div>
          <div>
            <Textarea 
              placeholder="Write your email content here..." 
              value={body} 
              onChange={(e) => setBody(e.target.value)} 
              required
              rows={10}
              className="text-black border-gray-200 resize-none"
            />
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={isSending} className="bg-blue-600 text-white hover:bg-blue-700 gap-2">
              <Send className="h-4 w-4" /> {isSending ? 'Sending...' : 'Send Email'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
