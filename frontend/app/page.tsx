'use client';

import { Mail } from '@/app/components/mail/mail';

// Mock email data for UI testing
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

export default function SuffixMailDashboardPage() {
  return (
    <div className="flex h-screen flex-col">
      <Mail mails={mockEmails} />
    </div>
  );
}
