'use client'

import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import type { Mail } from "@/app/components/mail/mail"
import { Paperclip } from "lucide-react"

interface MailListProps {
  items: Mail[]
}

export function MailList({ items }: MailListProps) {
  const router = useRouter()

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 1)
  }

  // Group emails - check if we have newsletters
  const regularEmails = items.filter(item => !item.labels?.includes('Newsletter'))
  const newsletterEmails = items.filter(item => item.labels?.includes('Newsletter'))

  const getBadgeColor = (label: string) => {
    const colors: Record<string, string> = {
      'Design': 'bg-purple-100 text-purple-700',
      'Product': 'bg-blue-100 text-blue-700',
      'Newsletter': 'bg-gray-100 text-gray-700',
      'Management': 'bg-pink-100 text-pink-700',
      'meeting': 'bg-purple-100 text-purple-700',
      'work': 'bg-blue-100 text-blue-700',
      'personal': 'bg-green-100 text-green-700',
      'important': 'bg-red-100 text-red-700',
    }
    return colors[label] || 'bg-gray-100 text-gray-700'
  }

  const renderEmail = (item: Mail) => {
    const mainLabel = item.labels?.[0] || ''
    
    return (
      <button
        key={item.id}
        className="flex w-full items-center gap-2 border-b border-gray-100 px-4 py-3 text-left transition-colors hover:bg-gray-50 sm:gap-3 sm:px-6"
        onClick={() => router.push(`/mail/${item.id}`)}
      >
        {/* Unread indicator */}
        <div className="flex w-3 shrink-0 justify-center">
          {!item.isRead && (
            <div className="h-2 w-2 rounded-full bg-blue-500" />
          )}
        </div>

        {/* Avatar - using colored circle with initial for now */}
        <div className="relative h-7 w-7 shrink-0 sm:h-8 sm:w-8">
          <div className={cn(
            "flex h-full w-full items-center justify-center rounded-full text-xs font-medium text-white",
            item.id === '1' && 'bg-orange-400',
            item.id === '2' && 'bg-blue-400',
            item.id === '3' && 'bg-pink-400',
            item.id === '4' && 'bg-red-400',
            item.id === '5' && 'bg-teal-400',
            item.id === '6' && 'bg-gray-400',
            item.id === '7' && 'bg-indigo-400',
            item.id === '8' && 'bg-yellow-400',
            item.id === '9' && 'bg-green-400',
            item.id === '10' && 'bg-orange-400',
            item.id === '11' && 'bg-pink-400',
            item.id === '12' && 'bg-blue-400',
            item.id === '13' && 'bg-red-400',
          )}>
            {getInitials(item.from)}
          </div>
        </div>

        {/* Name - hidden on mobile */}
        <span className="hidden w-24 shrink-0 truncate text-sm text-gray-900 md:w-32 lg:inline">{item.from}</span>
        
        {/* Badge - hidden on mobile */}
        {mainLabel && (
          <span className={cn(
            "hidden shrink-0 rounded px-2 py-0.5 text-xs font-medium sm:inline",
            getBadgeColor(mainLabel)
          )}>
            {mainLabel}
          </span>
        )}
        
        {/* Subject + Preview on same line */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
            <span className="truncate text-sm font-semibold text-gray-900">{item.subject}</span>
            <span className="hidden truncate text-sm text-gray-400 lg:inline">
              {item.htmlContent?.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().substring(0, 60) || ''}
            </span>
          </div>
          {/* Show sender name on mobile */}
          <span className="mt-0.5 block truncate text-xs text-gray-500 lg:hidden">{item.from}</span>
        </div>
        
        {/* Right side - attachment count and date */}
        <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
          {item.labels && item.labels.length > 1 && (
            <div className="hidden items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-gray-600 sm:flex">
              <Paperclip className="h-3 w-3" />
              <span className="text-xs font-medium">+{item.labels.length - 1}</span>
            </div>
          )}
          <time className="whitespace-nowrap text-xs text-gray-500 sm:w-20 sm:text-right sm:text-sm lg:w-24">
            {new Date(item.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: window.innerWidth >= 640 ? 'numeric' : undefined
            })}
          </time>
        </div>
      </button>
    )
  }

  return (
    <div className="flex flex-col">
      {/* Regular emails */}
      {regularEmails.map(renderEmail)}
      
      {/* Newsletter section */}
      {newsletterEmails.length > 0 && (
        <>
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 sm:px-6">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            Newsletters
            <span className="text-xs font-normal text-gray-500">{newsletterEmails.length}</span>
          </div>
          {newsletterEmails.map(renderEmail)}
        </>
      )}
    </div>
  )
}
