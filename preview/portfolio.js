// Silent MP4s and matching stills live together in media/.
// Set videoUrl to '' for just the still. An enabled GIF replaces the video on that surface.
// For example: hasGifBackground: true, gifUrl: 'media/gifs/sentinel.gif'.
// Each project can still override the shared ocean background with its own GIF.
const home = 'https://bipasha-biswas.bipashab497.workers.dev/';
const github = 'https://github.com/BipashaBi/';
const portfolio = {
  // A blank URL is silent. Keep shared tracks here so the next page can continue playback.
  audio: {
    introduction: 'media/introduction.mp3',
    workAndResume: 'media/work-and-resume.mp3',
    thankYou: 'media/thank-you.mp3'
  },
  // Playback gains match the perceived volume of the three supplied clips.
  audioGain: { introduction: 1, workAndResume: .85, thankYou: 1.88 },
  intro: {
    track: 'introduction',
    locationUrl: '/api/location',
    videoUrl: matchMedia('(max-width: 49rem) and (orientation: portrait)').matches
      ? 'media/intro-mobile-v2.mp4'
      : 'media/intro.mp4?v=3',
    posterUrl: 'media/intro.jpg?v=3',
    hasGifBackground: false, gifUrl: ''
  },
  work: {
    track: 'workAndResume',
    videoUrl: 'media/work.mp4?v=3', posterUrl: 'media/work.jpg?v=3',
    hasGifBackground: false, gifUrl: ''
  },
  resume: {
    track: 'workAndResume',
    videoUrl: 'media/resume.mp4?v=3', posterUrl: 'media/resume.webp',
    hasGifBackground: false, gifUrl: '',
    // Keep the original PDF and its single-page vector preview together.
    pdfUrl: 'media/Bipasha-Biswas-Resume.pdf?v=43df51b0',
    pageUrl: 'media/resume-page.svg?v=43df51b0',
    // The percentages are taken from the resume. Each mark sheet includes both sides.
    results: [
      {
        title: 'Class 12', year: '2022', score: '90.6%',
        pdfUrl: 'media/Class-12-Result.pdf',
        pages: ['media/class-12-1.jpg', 'media/class-12-2.jpg']
      },
      {
        title: 'Class 10', year: '2020', score: '94.6%',
        pdfUrl: 'media/Class-10-Result.pdf',
        pages: ['media/class-10-1.jpg', 'media/class-10-2.jpg']
      }
    ]
  },
  moodboard: {
    track: 'thankYou',
    videoUrl: 'media/moodboard.mp4?v=3', posterUrl: 'media/moodboard.jpg?v=3',
    hasGifBackground: false, gifUrl: '',
    cat: 'media/cat-sketch.jpg', flower: 'media/sunflower.jpg'
  },
  contact: {
    track: 'thankYou',
    videoUrl: 'media/contact.mp4?v=3', posterUrl: 'media/contact.jpg?v=3',
    hasGifBackground: false, gifUrl: '',
    portrait: 'media/bipasha-thank-you.webp'
  },
  projects: [
    {
      title: 'SyncSpace', category: 'Real-time collaboration', id: 'syncspace',
      description: 'Write documents, build slides and edit spreadsheets together in real time. Share a view-only link or invite teammates to edit.',
      stack: ['Go', 'WebSockets', 'React', 'MongoDB'],
      repo: github+'SyncSpace', demo: 'https://syncspace.bipashab497.workers.dev/',
      image: 'media/syncspace-workspace.png', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'SplitPay', category: 'UPI payment simulator', id: 'splitpay',
      description: 'Split a bill into smaller payments, each with its own QR code. Track the balance and match payments in the merchant dashboard.',
      stack: ['React', 'TypeScript', 'Firebase Auth', 'Vite'],
      repo: github+'SplitPay', demo: 'https://bipashabi.github.io/SplitPay/#/home',
      image: 'media/splitpay.webp', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'SentinelDocs', category: 'Hackathon Project', id:'sentinel',
      description: 'Six AI agents check a document for signs of tampering. A final agent weighs the evidence and explains the verdict.',
      stack: ['Python', 'FastAPI', 'PyMuPDF', 'JavaScript'],
      repo: github+'SentinelDocs', demo: 'https://genuine-pasca-c5c72b.netlify.app/',
      image: 'media/sentinel.jpg', hasGifBackground: false, gifUrl: ''
    },
{
  title: 'Trim',
  category: 'Distributed URL shortener',
  id: 'trim',
  description: 'Create short links and QR codes, set expiry dates and track clicks from one dashboard.',
  stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker'],
  repo: github+'Trim',
  demo: 'https://trim-url-shortener-uski.onrender.com/',
  study: 'https://bipashabi.github.io/Trim/',
  image: 'https://bipashabi.github.io/Trim/trim-share.png',
  hasGifBackground: false,
  gifUrl: ''
},
    {
      title: 'TaskFlow', category: 'API design', id:'taskflow',
      description: 'A task management API with role-based permissions and a React console for creating, assigning and tracking tasks.',
      stack: ['Node.js', 'Express', 'MongoDB', 'Docker'],
      repo: github+'TaskFlow',
      demo: 'https://bipashabi.github.io/TaskFlow/',
      image: 'media/taskflow.webp', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'SmartERP', category: 'Business software', id:'smarterp',
      description: 'A keyboard-first workspace for billing, stock and accounting. Switch between companies without leaving your workflow.',
      stack: ['Next.js', 'Express', 'PostgreSQL', 'PDFKit'],
      repo: github+'smart-erp',
      demo: 'https://bipashabi.github.io/smart-erp/',
      image: 'media/smarterp.webp', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'AI Code Review Assistant',
      category: 'Developer tools',
      id: 'acra',
      description: 'Paste code or upload a JavaScript or Python file. See which lines need attention and get AI suggestions to fix them.',
      stack: ['Next.js', 'Node.js', 'Express', 'PostgreSQL'],
      repo: github+'ai-code-review-assistant',
      demo: 'https://bipashabi.github.io/ai-code-review-assistant/',
      image: 'media/acra.png',
      hasGifBackground: false,
      gifUrl: ''
    }
  ]
};
