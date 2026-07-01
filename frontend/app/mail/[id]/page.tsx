'use client';

import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Archive, ArchiveX, Clock, Forward, MoreVertical, Reply, ReplyAll, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import DOMPurify from "isomorphic-dompurify";

// Mock email data (same as in page.tsx - in production this would come from a database/API)
const mockEmails = [
  {
    id: '1',
    from: 'Liam Johnson',
    subject: 'Join Us for a Special Event This Weekend!',
    date: new Date('2025-01-20T10:30:00').toISOString(),
    isRead: false,
    htmlContent: '<p>I think we should look this up againat...</p>',
    labels: []
  },
  {
    id: '2',
    from: 'Olivia Brown',
    subject: 'Your Monthly Statement is Ready!',
    date: new Date('2025-01-15T15:45:00').toISOString(),
    isRead: false,
    htmlContent: '<p>Can someone find out if the logo is finalized for...</p>',
    labels: ['Design']
  },
  {
    id: '3',
    from: 'Daniel Foster',
    subject: 'Delighted customers',
    date: new Date('2025-01-25T08:00:00').toISOString(),
    isRead: false,
    htmlContent: '<p>Do we have the logo for this one?</p>',
    labels: ['Design']
  },
  {
    id: '4',
    from: 'Evelyn Carter',
    subject: 'Exciting Updates from Your Favorite Brand!',
    date: new Date('2025-01-05T09:15:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Could you check if we have the branding...</p>',
    labels: ['Product']
  },
  {
    id: '5',
    from: 'James Anderson',
    subject: 'Thank You for Being a Valued Customer!',
    date: new Date('2025-01-10T14:20:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Please verify if this logo is in our shared folder...</p>',
    labels: ['work', 'important']
  },
  {
    id: '6',
    from: 'Sophia Martinez',
    subject: 'Your Opinion Matters: Take Our Quick Survey!',
    date: new Date('2025-01-01T11:30:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Do we have access to the logo...</p>',
    labels: ['Management', 'survey']
  },
  {
    id: '7',
    from: 'Mia Thompson',
    subject: 'Feedback Request: Help Us Improve!',
    date: new Date('2024-12-20T16:00:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Is the logo file available for this campaign?</p>',
    labels: ['personal', 'feedback']
  },
  {
    id: '8',
    from: 'Noah Williams',
    subject: 'New Features Just Launched - Check Them Out!',
    date: new Date('2024-12-28T13:45:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Can we confirm if the logo is ready...</p>',
    labels: []
  },
  {
    id: '9',
    from: 'Lucas Davis',
    subject: 'We Want to Hear from You: Share Your Thoughts!',
    date: new Date('2024-12-15T10:00:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Is the logo prepared for the present...</p>',
    labels: ['Newsletter', 'feedback', 'survey', 'thoughts']
  },
  {
    id: '10',
    from: 'Liam Johnson',
    subject: 'Join Us for a Special Event This Weekend!',
    date: new Date('2025-01-20T10:30:00').toISOString(),
    isRead: false,
    htmlContent: '<p>I think we should look this up againat...</p>',
    labels: ['Newsletter']
  },
  {
    id: '11',
    from: 'Daniel Foster',
    subject: 'Delighted customers',
    date: new Date('2025-01-25T08:00:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Do we have the logo for this one?</p>',
    labels: ['Newsletter', 'customers']
  },
  {
    id: '12',
    from: 'Olivia Brown',
    subject: 'Your Monthly Statement is Ready!',
    date: new Date('2025-01-15T15:45:00').toISOString(),
    isRead: false,
    htmlContent: '<p>Can someone find out if the logo is finalized for...</p>',
    labels: ['Newsletter']
  },
  {
    id: '13',
    from: 'Evelyn Carter',
    subject: 'Exciting Updates from Your Favorite Brand!',
    date: new Date('2025-01-05T09:15:00').toISOString(),
    isRead: true,
    htmlContent: '<p>Could you check if we have the branding...</p>',
    labels: ['Product']
  },
];

export default function EmailDetailPage() {
  const router = useRouter();
  const params = useParams();
  const emailId = params.id as string;

  const email = mockEmails.find((item) => item.id === emailId);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (!email) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Email not found</p>
          <Button onClick={() => router.push('/')} className="mt-4">
            Back to Inbox
          </Button>
        </div>
      </div>
    );
  }

  const sanitizedHtml = DOMPurify.sanitize(email.htmlContent || '');

  return (
    <div className="flex h-screen flex-col bg-white">
      {/* Header with back button */}
      <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 lg:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-gray-600 hover:text-gray-900"
          onClick={() => router.push('/')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="h-6 w-px bg-gray-200" />

        <div className="flex flex-1 items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <Archive className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <ArchiveX className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <Trash2 className="h-4 w-4" />
          </Button>
          <div className="mx-2 h-4 w-px bg-gray-200 hidden sm:block" />
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900 hidden sm:flex">
            <Clock className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900 hidden md:flex">
            <Reply className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900 hidden md:flex">
            <ReplyAll className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900 hidden md:flex">
            <Forward className="h-4 w-4" />
          </Button>
          <div className="mx-2 h-4 w-px bg-gray-200 hidden md:block" />
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-600 hover:text-gray-900">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Email content */}
      <div className="flex-1 overflow-auto">
        <div className="mx-auto max-w-4xl">
          {/* Subject */}
          <div className="border-b border-gray-200 px-4 py-6 lg:px-8">
            <h1 className="text-xl font-semibold text-gray-900 lg:text-2xl">{email.subject}</h1>
          </div>

          {/* Sender info */}
          <div className="border-b border-gray-200 px-4 py-6 lg:px-8">
            <div className="flex items-start gap-4">
              <Avatar className="h-10 w-10 shrink-0 lg:h-12 lg:w-12">
                <AvatarFallback className="bg-gray-900 text-sm font-medium text-white">
                  {getInitials(email.from)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <div className="font-semibold text-gray-900">{email.from}</div>
                    <div className="mt-1 text-xs text-gray-500 sm:text-sm">
                      to: me
                    </div>
                  </div>
                  <time className="shrink-0 text-xs text-gray-500 sm:text-sm">
                    {new Date(email.date).toLocaleString('en-US', {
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
          <div className="px-4 py-6 lg:px-8 lg:py-8">
            <div className="prose prose-sm max-w-none text-gray-700 lg:prose-base">
              {sanitizedHtml ? (
                <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
              ) : (
                <p>{email.subject}</p>
              )}
            </div>
          </div>

          {/* Reply section */}
          <div className="border-t border-gray-200 px-4 py-6 lg:px-8">
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="bg-gray-200 text-xs font-medium text-gray-700">
                  AK
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <input
                  type="text"
                  placeholder={`Reply to ${email.from}...`}
                  className="w-full border-0 bg-transparent text-sm placeholder:text-gray-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Quick reply buttons - mobile */}
          <div className="flex flex-wrap gap-2 border-t border-gray-200 px-4 py-4 md:hidden">
            <Button variant="outline" size="sm" className="flex-1 gap-2">
              <Reply className="h-4 w-4" />
              Reply
            </Button>
            <Button variant="outline" size="sm" className="flex-1 gap-2">
              <ReplyAll className="h-4 w-4" />
              Reply All
            </Button>
            <Button variant="outline" size="sm" className="flex-1 gap-2">
              <Forward className="h-4 w-4" />
              Forward
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
