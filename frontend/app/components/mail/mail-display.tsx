import { Archive, ArchiveX, Clock, Forward, MoreVertical, Reply, ReplyAll, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useMail } from "@/app/components/mail/use-mail"
import DOMPurify from "isomorphic-dompurify"
import type { Mail } from "@/app/components/mail/mail"

interface MailDisplayProps {
  items: Mail[]
}

export function MailDisplay({ items }: MailDisplayProps) {
  const [mail] = useMail()
  const selectedMail = items.find((item) => item.id === mail.selected)

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (!selectedMail) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-sm text-gray-400">No message selected</p>
      </div>
    )
  }

  const sanitizedHtml = DOMPurify.sanitize(selectedMail.htmlContent || '')

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Minimal toolbar */}
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
          <Archive className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
          <ArchiveX className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
          <Trash2 className="h-4 w-4" />
        </Button>
        <div className="mx-2 h-4 w-px bg-gray-200" />
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
          <Clock className="h-4 w-4" />
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <Reply className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <ReplyAll className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <Forward className="h-4 w-4" />
          </Button>
          <div className="mx-2 h-4 w-px bg-gray-200" />
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Email content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b px-6 py-6">
          <div className="flex items-start gap-4">
            <Avatar className="h-10 w-10 shrink-0">
              <AvatarFallback className="bg-gray-900 text-sm font-medium text-white">
                {getInitials(selectedMail.from)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="font-semibold text-gray-900">{selectedMail.from}</div>
                  <div className="mt-1 text-sm font-semibold text-gray-900">{selectedMail.subject}</div>
                  <div className="mt-2 text-xs text-gray-500">
                    Reply-To: {selectedMail.from.toLowerCase().replace(/\s+/g, '')}@example.com
                  </div>
                </div>
                <time className="shrink-0 text-xs text-gray-500">
                  {new Date(selectedMail.date).toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  })}
                </time>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          <div className="prose prose-sm max-w-none text-gray-700">
            {sanitizedHtml ? (
              <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
            ) : (
              <p>{selectedMail.subject}</p>
            )}
          </div>
        </div>
      </div>

      {/* Minimal reply input */}
      <div className="border-t px-6 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarFallback className="bg-gray-200 text-xs font-medium text-gray-700">
              AK
            </AvatarFallback>
          </Avatar>
          <input
            type="text"
            placeholder={`Reply to ${selectedMail.from}...`}
            className="flex-1 border-0 bg-transparent text-sm placeholder:text-gray-400 focus:outline-none"
          />
        </div>
      </div>
    </div>
  )
}
