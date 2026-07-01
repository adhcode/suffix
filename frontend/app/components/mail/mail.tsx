'use client'

import { Clock, FileText, Inbox, Send, Settings, Trash2, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MailList } from "@/app/components/mail/mail-list"
import { cn } from "@/lib/utils"

export interface Mail {
  id: string
  from: string
  subject: string
  date: string
  isRead: boolean
  htmlContent?: string
  labels?: string[]
  avatar?: string
}

interface MailProps {
  mails: Mail[]
}

export function Mail({ mails }: MailProps) {
  return (
    <div className="flex h-full bg-gray-50">
      {/* Icon Sidebar - hidden on mobile */}
      <div className="hidden w-16 shrink-0 flex-col items-center gap-3 border-r border-gray-200 bg-white py-4 md:flex">
        <button className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden bg-gray-100">
          <User className="h-5 w-5 text-gray-600" />
        </button>
        
        <div className="my-1 h-px w-8 bg-gray-200" />
        
        <button className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
          "bg-gray-900 text-white"
        )}>
          <Inbox className="h-5 w-5" />
        </button>
        
        <button className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900">
          <FileText className="h-5 w-5" />
        </button>
        
        <button className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900">
          <Send className="h-5 w-5" />
        </button>
        
        <button className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900">
          <Clock className="h-5 w-5" />
        </button>
        
        <button className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900">
          <Trash2 className="h-5 w-5" />
        </button>
        
        <div className="mt-auto">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Email List - Takes full width */}
      <div className="flex flex-1 flex-col border-r border-gray-200 bg-white">
        {/* Header with search and actions */}
        <div className="flex items-center gap-2 border-b border-gray-200 px-3 py-3 sm:gap-3 sm:px-6 lg:py-3.5">
          {/* Mobile menu button */}
          <button className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 md:hidden">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex flex-1 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2">
            <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              className="flex-1 bg-transparent text-sm placeholder:text-gray-400 focus:outline-none"
            />
          </div>
          
          <Button 
            variant="outline" 
            size="sm"
            className="hidden gap-2 border-gray-200 bg-purple-50 text-sm font-medium text-purple-900 hover:bg-purple-100 lg:flex"
          >
            Ask AI
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </Button>
          
          <Button size="sm" className="gap-2 bg-gray-900 text-sm font-medium text-white hover:bg-gray-800">
            <span className="hidden sm:inline">Compose</span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </Button>
        </div>

        {/* Inbox header */}
        <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-3 sm:px-6">
          <Inbox className="h-5 w-5 text-gray-700" />
          <h2 className="text-base font-semibold text-gray-900">Inbox</h2>
          <span className="text-sm text-gray-500">{mails.length}</span>
        </div>

        {/* Email List */}
        <div className="flex-1 overflow-auto">
          <MailList items={mails} />
        </div>
      </div>
    </div>
  )
}
