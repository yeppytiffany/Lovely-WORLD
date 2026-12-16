export type NavTab = 'home' | 'stories' | 'moments' | 'quiz' | 'support';

export type MoodId = 'happy' | 'calm' | 'unhappy' | 'hug';

export interface AnniversaryItem {
  id: string;
  title: string;
  metric: string;
  isCountdown?: boolean;
}

export interface CoupleReply {
  id: string;
  author: string;
  text: string;
}

export interface CoupleMoment {
  id: string;
  author: string;
  avatarChar: string;
  timeLocation: string;
  moodLabel: string;
  isPrimaryMood?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  content: string;
  tags?: string[];
  liked: boolean;
  replies: CoupleReply[];
}

export type StoryCategory = 'daily' | 'distance' | 'repair';

export interface StoryComment {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
}

export interface CommunityStory {
  id: string;
  authorAlias: string;
  category: StoryCategory;
  categoryLabel: string;
  timeAgo: string;
  isVoice: boolean;
  voiceDuration?: string;
  voiceDurationSec?: number;
  voiceEffect?: string;
  imageUrl?: string;
  imageAlt?: string;
  title: string;
  body: string;
  tag: string;
  likes: number;
  liked: boolean;
  bookmarked: boolean;
  comments: StoryComment[];
}

export type QuizCategory = 'money' | 'security' | 'material' | 'all';

export interface QuizQuestion {
  id: string;
  category: Exclude<QuizCategory, 'all'>;
  catLabel: string;
  question: string;
  options: [string, string, string];
  explanations: [string, string, string];
}

export interface MailboxReply {
  id: string;
  author: string;
  isExpert?: boolean;
  text: string;
}

export interface MailboxLetter {
  id: string;
  alias: string;
  durationLabel: string;
  timeAgo: string;
  replyCount: number;
  content: string;
  featuredReply?: MailboxReply;
  communityReplies: MailboxReply[];
}

export interface ExpertQuestionItem {
  id: string;
  expertName: string;
  expertRole: string;
  specialty: string;
  avatarUrl: string;
  question: string;
  answer: string;
  helpfulCount: number;
  helpfulVoted: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  read: boolean;
  targetTab: NavTab;
}
