import {
  AnniversaryItem,
  AppNotification,
  CommunityStory,
  CoupleMoment,
  ExpertQuestionItem,
  MailboxLetter,
} from '../types';

export const STITCH_IMAGES = {
  coupleAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrD5v_f9RizI-k3aZP-BwqeKIpPyDaaHV9vlECrjvxRmBQnHDn0zA__EqHN-rItbuCX1px0gOxIBIuUpjYbv19JW7Vu4dRHzBF7XKYRtx4DTEbMife_NhzeeHDtQxnNA_gOcGWBeY6QYtKZjd9GDKxp9Tq_00o9vFIs3t5eaOEkEEyB4001yivKIamRxzxXP4hyfAY2eMFoOgHmcawIZCkOR0kJvVbGxso9uDLKM5uJ62Mi_hxjHyMuGkQ',
  homeCooking:
    'https://lh3.googleusercontent.com/aida/ALJJyrDRPk7So_wksVpuiTvO9CHUI--3Tm87o4emrkOTeEn7HRWpnzbg03xzHkbDqYBb2nMOkZfScwtzX4XZV2lPIwwJS9hED29S2lx_sb51OJ7Wr1jBRMlXqxbQLkZaJ5Igh5GCEjel8JSHB8_VT-Q6aK8U_g5QHqfo24G98ORrQdC5UTIUN7O0z_AqAWziOEsVDFuNnR6u8JJQai2Ahp51sCzAvMTK8e38XbhEh7HOOlarNZKUehSNLWZgTkhWZMM',
  balconyCoffee:
    'https://lh3.googleusercontent.com/aida/ALJJyrC_xCCsottoSsv9GZ_5eE07LV7NkhD9RyHHHmFYbYxGjskv4OyKD5M7jZy4HmKmst4FsaFzla-EwNXSZdv-52UVlKEmVJYTzS4MLxkv6RBTsII4am3bLwimlAJMimHbH02_bHBbr2Cz7ToB4QcHIjEhJEcBdnzFu3PzUbgrhUcT2_-2npDFiS6gEpFFnaVZb2h7Vjg9fll0xAzfom7NTM8oR8YGwMLTm5WGpFCZgjJCKGJ3Ztz6W4PNKtPwhtA',
  expertLin:
    'https://lh3.googleusercontent.com/aida/ALJJyrCm5nFJuNEZuCWxyvGmNd-BgYTDt0O54TIIYxUG8Vl7hMfiSJeM3TzXtbJo7w8KRf-J75aVFJ7yBuBgoWb-tmX5rPGau3cU11X2ncMXoKmOQDFWQ9jeSxscmp1Asd8OIVJfHgd8EN40HQtBCgS3Q_VZHUsbnTPSPN4Jm-upeoGfgY12H1fNHeswhDi7KfuWtZqwoDE3n_OQWFh3-lGCHMV9a2mnBF9tSPw5PZMwrMhkvqaD1HXwONEJXOfG',
  expertChen:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9KASfTkheEGiM9VnU3pMerPzyRxlPBvB-tFQ2Tm_tdDuJr7w_yr46OMoBAylA0_UyB7HJV_VQPUc7yT9V1qdcbE_gnydaQz_gks_tgjINoLtb7PdrqRjCQqcLdlMdFSL4SUDPbfr45bxYyAhoIl6P-n_m5NwCB44olfewDSluV8ZsNI-vKAt2gwxLGdrh-5IYyeF_wX0aTGK43bzznIs9NT4OkCHu6-nJGK8Ji7_ifzAr29cjg1lUw8J-',
};

export const INITIAL_ANNIVERSARIES: AnniversaryItem[] = [
  { id: 'ann-1', title: '兩週年紀念', metric: '還有 12 天', isCountdown: true },
  { id: 'ann-2', title: '第一次旅行', metric: '310 天', isCountdown: false },
];

export const INITIAL_MOMENTS: CoupleMoment[] = [
  {
    id: 'mom-1',
    author: '阿哲',
    avatarChar: '哲',
    timeLocation: '今天 20:15 · 家裡餐桌',
    moodLabel: '幸福',
    isPrimaryMood: true,
    imageUrl: STITCH_IMAGES.homeCooking,
    imageAlt: '溫馨的兩人晚餐',
    content: '下班一起煮了番茄燉牛腩，雖然味道偏鹹一點點，但兩個人邊吃邊笑的感覺真好。',
    liked: true,
    replies: [
      {
        id: 'rep-1',
        author: '小安',
        text: '下次我負責切菜，你負責試吃！',
      },
    ],
  },
  {
    id: 'mom-2',
    author: '小安',
    avatarChar: '安',
    timeLocation: '昨天 22:40 · 情緒紀錄',
    moodLabel: '有點不開心',
    isPrimaryMood: false,
    content: '昨晚因為臨時加班沒能趕上約好的電影，心裡有點失落，不是生你的氣，只是很想見你。',
    liked: false,
    replies: [
      {
        id: 'rep-2',
        author: '阿哲',
        text: '收到！這週五我訂好座位，再買你最愛的熱拿鐵補看。',
      },
    ],
  },
];

export const INITIAL_STORIES: CommunityStory[] = [
  {
    id: 'story-1',
    authorAlias: '匿名星語 #042',
    category: 'daily',
    categoryLabel: '同居日常',
    timeAgo: '2 小時前',
    isVoice: false,
    imageUrl: STITCH_IMAGES.balconyCoffee,
    imageAlt: '陽台上的兩杯咖啡',
    title: '週日早上的二十分鐘陽台咖啡',
    body: '各自忙完一週後，我們約好週日早上不看手機，只用二十分鐘聊聊這週最開心的三件小事，讓生活重新回到彼此身上。',
    tag: '# 儀式感',
    likes: 128,
    liked: true,
    bookmarked: false,
    comments: [
      {
        id: 'sc-1',
        author: '匿名暖風 #019',
        text: '好喜歡這個二十分鐘約定，這週日也想跟另一半試試看！',
        timeAgo: '1 小時前',
      },
    ],
  },
  {
    id: 'story-2',
    authorAlias: '匿名微光 #118',
    category: 'distance',
    categoryLabel: '遠距離',
    timeAgo: '昨天',
    isVoice: true,
    voiceDuration: '01:24',
    voiceDurationSec: 84,
    voiceEffect: '溫柔暖聲',
    title: '隔著兩個城市的雨後散步',
    body: '每次見面我們都不排滿行程，只是牽著手在巷弄裡走一段路。聽著彼此的腳步聲，反而最安心。',
    tag: '# 聽見共鳴',
    likes: 94,
    liked: false,
    bookmarked: false,
    comments: [
      {
        id: 'sc-2',
        author: '匿名月光 #087',
        text: '遠距離最珍貴的就是這種不用刻意安排、單純散步的平靜。',
        timeAgo: '18 小時前',
      },
    ],
  },
  {
    id: 'story-3',
    authorAlias: '匿名旅人 #209',
    category: 'repair',
    categoryLabel: '吵架和好',
    timeAgo: '3 天前',
    isVoice: true,
    voiceDuration: '00:58',
    voiceDurationSec: 58,
    voiceEffect: '輕柔低沉',
    title: '我們約定的「暫停十分鐘」暗號',
    body: '以前情緒一上來就會講出傷人的話，後來我們約好只要誰說「我需要去倒杯水」，就先暫停十分鐘再回來抱抱。',
    tag: '# 溝通界線',
    likes: 215,
    liked: false,
    bookmarked: true,
    comments: [],
  },
];

export const INITIAL_MAILBOX_LETTERS: MailboxLetter[] = [
  {
    id: 'mail-1',
    alias: '海鹽檸檬',
    durationLabel: '交往 3 年',
    timeAgo: '昨天',
    replyCount: 6,
    content: '「最近討論未來要不要一起買房，每次聊到預算他就沉默，我不知道該繼續問還是先緩緩⋯⋯」',
    featuredReply: {
      id: 'mr-1',
      author: '林語晴 諮商心理師 回信摘要',
      isExpert: true,
      text: '沉默往往不是逃避，而是他在消化現實壓力。試著把話題從「買不買房」拉回「我們理想的生活樣貌」，能降低焦慮。',
    },
    communityReplies: [
      {
        id: 'cr-1',
        author: '匿名陪伴者 #114',
        text: '我和伴侶之前也卡在這關，後來先一起列了「三年後想要的生活清單」，壓力少了很多！',
      },
    ],
  },
  {
    id: 'mail-2',
    alias: '週三的貓',
    durationLabel: '遠距離 1 年',
    timeAgo: '3 天前',
    replyCount: 4,
    content: '「彼此工作都變忙之後，視訊時間越來越短，總覺得自己是不是變成了對方待辦清單上的最後一項。」',
    communityReplies: [
      {
        id: 'cr-2',
        author: '匿名星辰 #203',
        text: '有時候把「每天一定要視訊」改成「睡前錄一段 30 秒語音說晚安」，反而更輕鬆也更被在乎。',
      },
    ],
  },
];

export const INITIAL_EXPERT_QAS: ExpertQuestionItem[] = [
  {
    id: 'qa-1',
    expertName: '林語晴 諮商心理師',
    expertRole: '諮商心理師',
    specialty: '伴侶依附與親密關係',
    avatarUrl: STITCH_IMAGES.expertLin,
    question: 'Q：為什麼每次我想深談，伴侶就想逃避或滑手機？',
    answer:
      '在「追逐—退縮」循環裡，退縮方常因為害怕衝突升級而選擇關閉訊號。建議先用「我感覺⋯⋯」取代指責，並約定清楚的對話時間長度。',
    helpfulCount: 342,
    helpfulVoted: false,
  },
  {
    id: 'qa-2',
    expertName: '陳柏宇 伴侶治療師',
    expertRole: '伴侶治療師',
    specialty: '同居磨合與界線協商',
    avatarUrl: STITCH_IMAGES.expertChen,
    question: 'Q：同居後覺得個人空間變少，提出來會不會很傷感情？',
    answer:
      '健康的親密需要「獨處的氧氣」。主動表達對獨處時間的需求，同時讓對方知道這不代表愛減少了，反而能讓相處更長久。',
    helpfulCount: 218,
    helpfulVoted: false,
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: '阿哲更新了此刻心情',
    body: '「有點疲憊，想回家吃飯」— 點擊前往二人圈給他一個抱抱。',
    timeAgo: '10 分鐘前',
    read: false,
    targetTab: 'moments',
  },
  {
    id: 'notif-2',
    title: '兩週年紀念日倒數提醒',
    body: '距離你們的兩週年紀念還有 12 天，可以開始準備小卡片囉。',
    timeAgo: '2 小時前',
    read: false,
    targetTab: 'moments',
  },
  {
    id: 'notif-3',
    title: '林語晴 諮商心理師 回覆了精選解憂信',
    body: '「沉默往往不是逃避，而是他在消化現實壓力⋯⋯」',
    timeAgo: '昨天',
    read: true,
    targetTab: 'support',
  },
];

export const DAILY_PROMPTS = [
  '如果這週末可以什麼都不管地放空半天，你最想和我一起做哪一件小事？',
  '這週我做過的哪個瞬間或小動作，讓你有「啊，真好」的安心感？',
  '最近有沒有哪件事讓你感到有點累，希望我多幫你分擔一點？',
  '下一次我們一起去散步或吃宵夜時，你想聊什麼話題？',
];
