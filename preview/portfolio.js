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
    // Bhubaneswar observes India Standard Time throughout the year.
    city: 'Bhubaneswar', country: 'India', timeZone: 'Asia/Kolkata',
    videoUrl: 'media/intro.mp4?v=3', posterUrl: 'media/intro.jpg?v=3',
    hasGifBackground: false, gifUrl: ''
  },
  work: {
    track: 'workAndResume',
    videoUrl: 'media/work.mp4?v=3', posterUrl: 'media/work.jpg?v=3',
    hasGifBackground: false, gifUrl: ''
  },
  resume: {
    track: 'workAndResume',
    videoUrl: 'media/resume.mp4?v=3', posterUrl: 'media/resume.jpg?v=3',
    hasGifBackground: false, gifUrl: '',
    // Keep the original PDF and its single-page vector preview together.
    pdfUrl: 'media/Bipasha-Biswas-Resume.pdf?v=1ed3118e', pageUrl: 'media/resume-page.svg?v=1ed3118e',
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
      description: 'Write together in the same document. Share a link, see where teammates are typing, and pick up where you left off with autosave.',
      stack: ['Go', 'WebSockets', 'React', 'MongoDB'],
      repo: github+'SyncSpace', demo: 'https://syncspace.bipashab497.workers.dev/', study: home+'work/syncspace/',
      image: 'media/syncspace.jpg', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'SentinelDocs', category: 'Document forensics', id:'sentinel',
      description: 'Six AI agents check a document for signs of tampering. A final agent weighs the evidence and explains the verdict.',
      stack: ['Python', 'FastAPI', 'PyMuPDF', 'JavaScript'],
      repo: github+'SentinelDocs', demo: 'https://genuine-pasca-c5c72b.netlify.app/',
      image: 'media/sentinel.jpg', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'Doudou Cat', category: 'Creative coding', id:'doudou',
      description: 'A 3D cat drawn with points and tiny lines of fur. Doudou blinks, follows your cursor and purrs when you click.',
      stack: ['WebGL', 'JavaScript', 'Web Audio'],
      repo: github+'Doudou-Cat',
      image: 'media/doudou.png', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'TaskFlow', category: 'API design', id:'taskflow',
      description: 'A task management API with role-based permissions and a React console for creating, assigning and tracking tasks.',
      stack: ['Node.js', 'Express', 'MongoDB', 'Docker'],
      repo: github+'TaskFlow', study: home+'work/taskflow/',
      image: 'media/taskflow.webp', hasGifBackground: false, gifUrl: ''
    },
    {
      title: 'SmartERP', category: 'Business software', id:'smarterp',
      description: 'A keyboard-first workspace for billing, stock and accounting. Switch between companies without leaving your workflow.',
      stack: ['Next.js', 'Express', 'PostgreSQL', 'PDFKit'],
      repo: github+'smart-erp', study: home+'work/smart-erp/',
      image: 'media/smarterp.webp', hasGifBackground: false, gifUrl: ''
    }
  ]
};
