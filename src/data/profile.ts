// Single source of truth for the portfolio and the printable CV (/cv, /en/cv).
// Edit content here; every page reads from this file.

export type Lang = 'vi' | 'en';
type L = Record<Lang, string>;

export const contact = {
  name: 'Hậu Lê',
  nameAscii: 'Hau Le',
  /** full legal name — only used in structured data for search, never displayed */
  fullName: 'Lê Văn Hậu',
  email: 'lvhau1529@gmail.com',
  phone: '0355806053',
  phoneIntl: '+84355806053',
  phoneDisplay: '0355 806 053',
  github: 'https://github.com/Lvhau1529',
  githubHandle: 'Lvhau1529',
  facebook: 'https://www.facebook.com/lvhau1529',
  location: { vi: 'Long Biên, Hà Nội', en: 'Long Bien, Hanoi, Vietnam' } as L,
};

export const role: L = {
  vi: 'Frontend Developer',
  en: 'Frontend Developer',
};

/** Short line under the role (portfolio + CV). */
export const headline: L = {
  vi: 'Vue 3 · React · TypeScript · định hướng Full-stack',
  en: 'Vue 3 · React · TypeScript · moving into full-stack',
};

/** CV summary — written for ATS keyword matching and a 10-second HR read. */
export const summary: L = {
  vi: 'Frontend Developer hơn 5 năm kinh nghiệm làm sản phẩm web, desktop và mobile bằng Vue 3, React và TypeScript; gần nhất là các sản phẩm y tế phục vụ chương trình của WHO và Gavi. Mạnh nhất ở việc chia frontend lớn thành module dễ bảo trì, làm app desktop chạy offline (Electron, Tauri) và các đợt chuyển đổi kiến trúc như Micro Frontend, Webpack → Vite. Tôi cũng tự làm phần backend (NestJS, Laravel, PostgreSQL, Docker) và viết test cho phần mình làm bằng Vitest, Playwright.',
  en: 'Frontend developer with 5+ years of experience building web, desktop and mobile products in Vue 3, React and TypeScript, most recently for health programmes run with WHO and Gavi. I am strongest at structuring large frontends into modules, building offline-first desktop apps (Electron, Tauri) and carrying out migrations such as Micro Frontends and Webpack → Vite. I also ship backend work (NestJS, Laravel, PostgreSQL, Docker) and cover my own code with Vitest and Playwright.',
};

/** Portfolio hero intro (more personal, shorter). */
export const intro: L = {
  vi: 'Tôi làm frontend được hơn 5 năm. Hiện tôi làm app cho các chương trình y tế có WHO và Gavi tham gia, ngoài giờ thì viết game học tiếng Anh cho trẻ mầm non. Tôi thích viết code mà người vào sau đọc là hiểu, sửa được ngay.',
  en: 'I have been doing frontend for a little over five years. Right now I build apps for health programmes run with WHO and Gavi, and in my spare time I make English games for kindergarteners. I like writing code the next person can read and change without asking me.',
};

export const stats: { value: number; suffix: string; label: L }[] = [
  { value: 5, suffix: '+', label: { vi: 'năm làm frontend', en: 'years in frontend' } },
  { value: 10, suffix: '+', label: { vi: 'dự án cho khách hàng', en: 'client projects' } },
  { value: 3, suffix: '', label: { vi: 'nền tảng: web, desktop, mobile', en: 'platforms: web, desktop, mobile' } },
  { value: 14, suffix: '', label: { vi: 'người trong team lớn nhất', en: 'people in my biggest team' } },
];

export interface SubProject {
  name: string;
  client: string;
  team?: number;
  stack: string;
  points: L[];
}

export interface Job {
  id: string; // short "commit hash" used in the git-graph timeline
  company: string;
  role: L;
  period: L;
  start: string; // ISO yyyy-mm, for JSON-LD
  end?: string;
  current?: boolean;
  projects?: string;
  clients?: L;
  team?: number;
  stack: string[];
  points: L[];
  subProjects?: SubProject[];
}

export const jobs: Job[] = [
  {
    id: 'g4n3sh',
    company: 'GaneshAID',
    role: role,
    period: { vi: '10/2024 – Hiện tại', en: 'Oct 2024 – Present' },
    start: '2024-10',
    current: true,
    projects: 'GaSuite · C2P · LMS',
    clients: { vi: 'Gavi, WHO, Bộ Y tế các quốc gia', en: 'Gavi, WHO, national Ministries of Health' },
    team: 6,
    stack: ['React', 'Vue 3', 'TypeScript', 'Vite', 'Quasar', 'Element Plus', 'Electron', 'Tauri', 'Flutter', 'PHP', 'Vitest', 'Playwright'],
    points: [
      {
        vi: 'Chia frontend của GaSuite, C2P và LMS thành các module tính năng độc lập (React, Vue 3, Quasar, Vite); tính năng mới nằm gọn trong module của nó, sửa không ảnh hưởng phần còn lại.',
        en: 'Split the GaSuite, C2P and LMS frontends into independent feature modules (React, Vue 3, Quasar, Vite), so each new feature lives in its own module and can be changed without touching the rest.',
      },
      {
        vi: 'Làm trọn phần lõi mạng xã hội và m-learning (newsfeed, chat, hồ sơ người dùng) từ giao diện tới tích hợp REST API; tự viết API CRUD bằng PHP khi cần để không phải chờ backend.',
        en: 'Built the social and m-learning core (newsfeed, chat, user profiles) end to end against the REST API, and wrote CRUD endpoints in PHP myself to unblock features.',
      },
      {
        vi: 'Làm app desktop chạy offline bằng React + Electron và Vue 3 + Tauri 2 (Rust): cơ sở dữ liệu cục bộ, lưu file trên máy, tự cập nhật, IPC có kiểu dữ liệu từ Rust sang TypeScript; tối ưu để chạy mượt trên máy cấu hình thấp.',
        en: 'Delivered offline-first desktop apps with React + Electron and Vue 3 + Tauri 2 (Rust): local database, files on disk, self-update and typed Rust-to-TypeScript IPC, tuned to stay responsive on low-spec machines.',
      },
      {
        vi: 'Làm module hồ sơ người dùng trên app Flutter, đồng bộ hành vi với bản web và desktop.',
        en: 'Implemented the user-profile module of the Flutter mobile app so it matches the web and desktop behaviour.',
      },
      {
        vi: 'Mỗi ticket đi qua quy trình có kiểm soát: chốt tiêu chí nghiệm thu, code, typecheck + lint + Vitest, review độc lập, rồi test E2E bằng Playwright trên bản build; dùng AI agent (Claude Code) hỗ trợ từng bước.',
        en: 'Run every ticket through a gated workflow: acceptance criteria, code, typecheck + lint + Vitest, independent review, then Playwright E2E on the built app, with AI agents (Claude Code) assisting each step.',
      },
    ],
  },
  {
    id: 'a1phaw',
    company: 'Alphaway',
    role: role,
    period: { vi: '06/2023 – 09/2024', en: 'Jun 2023 – Sep 2024' },
    start: '2023-06',
    end: '2024-09',
    projects: 'BPM',
    clients: { vi: 'MIC, Tổng Công ty Bảo hiểm Quân đội', en: 'MIC, Military Insurance Corporation' },
    team: 14,
    stack: ['Vue 3', 'React', 'Micro Frontend', 'Vite', 'Webpack', 'Element Plus', 'SVN'],
    points: [
      {
        vi: 'Phát triển các micro-app Vue 3 và React chạy chung trong khung Micro Frontend của hệ thống BPM.',
        en: 'Built Vue 3 and React micro-apps that run side by side in the BPM platform’s Micro Frontend shell.',
      },
      {
        vi: 'Tham gia chuyển hệ thống sang Micro Frontend và đổi công cụ build từ Webpack sang Vite, rút ngắn rõ thời gian khởi động dev và build.',
        en: 'Helped migrate the platform to Micro Frontends and move the build from Webpack to Vite, noticeably shortening local start-up and build times.',
      },
      {
        vi: 'Refactor thư viện component dùng chung giữa các micro-app và phát triển thêm tính năng cho luồng phê duyệt.',
        en: 'Refactored the shared component library used across micro-apps and delivered new approval-workflow features.',
      },
    ],
  },
  {
    id: 'ag1le7',
    company: 'AgileTech',
    role: role,
    period: { vi: '10/2021 – 05/2023', en: 'Oct 2021 – May 2023' },
    start: '2021-10',
    end: '2023-05',
    stack: ['Vue 2', 'Nuxt', 'Quasar', 'Nextcloud', 'Element Plus', 'Sendbird', 'Figma'],
    points: [
      {
        vi: 'Công ty outsource. Làm 6 dự án cho khách hàng mảng y tế, viễn thông, thương mại điện tử, tuyển dụng.',
        en: 'Outsourcing company. Worked on 6 client projects in healthcare, telecom, e-commerce and recruitment.',
      },
    ],
    subProjects: [
      {
        name: 'EFORM – EMR',
        client: 'Vinmec',
        team: 12,
        stack: 'Vue 2 · Azure DevOps',
        points: [
          {
            vi: 'Làm lại các biểu mẫu bệnh án điện tử bằng Vue 2 và xây bộ base component dùng chung giúp giao diện thống nhất, hết lặp lại cùng một lỗi ở nhiều form; vẽ một số luồng nghiệp vụ trên Figma.',
            en: 'Rebuilt the hospital’s electronic medical forms in Vue 2 and created a shared base-component library that standardised the UI and stopped the same bugs recurring across forms; drafted several business flows in Figma.',
          },
        ],
      },
      {
        name: 'ECM',
        client: 'MobiFone',
        team: 8,
        stack: 'Vue 2 · Nextcloud · PHP',
        points: [
          {
            vi: 'Tùy biến hệ thống quản lý tài liệu trên nền Nextcloud (Vue 2, PHP); sửa lỗi, bảo trì, hỗ trợ triển khai.',
            en: 'Customised a Nextcloud-based document-management system (Vue 2, PHP); bug fixing, maintenance and deployment support.',
          },
        ],
      },
      {
        name: 'Advocate',
        client: 'TreeDots',
        stack: 'Vue · Sendbird',
        points: [
          {
            vi: 'Chat bằng Sendbird, luồng đặt hàng và mua chung (spree).',
            en: 'Sendbird chat, ordering and group-buy (spree) flows.',
          },
        ],
      },
      {
        name: 'Hexasync',
        client: 'Beehexa',
        stack: 'Vue',
        points: [
          {
            vi: 'Luồng xác thực, chỉnh UI và tích hợp Zalo OA.',
            en: 'Authentication flow, UI clean-up and Zalo OA integration.',
          },
        ],
      },
      {
        name: 'Job for Talent',
        client: 'AgileTech',
        stack: 'Vue · Nuxt · Quasar',
        points: [
          {
            vi: 'Giao diện responsive bằng Vue / Nuxt / Quasar cho app tuyển dụng ưu tiên mobile và đóng gói bản mobile.',
            en: 'Responsive Vue / Nuxt / Quasar UI for a mobile-first hiring app and its mobile build.',
          },
        ],
      },
      {
        name: 'Light Blue',
        client: 'Eastgate Software',
        stack: 'Vue',
        points: [
          {
            vi: 'Công cụ chỉnh ảnh: cắt, xoay, kéo thả.',
            en: 'Image crop, rotate and drag-and-drop editor.',
          },
        ],
      },
    ],
  },
  {
    id: 'ffw019',
    company: 'FFW',
    role: { vi: 'Thực tập sinh Frontend', en: 'Frontend Intern' },
    period: { vi: '10/2019 – 04/2021', en: 'Oct 2019 – Apr 2021' },
    start: '2019-10',
    end: '2021-04',
    stack: ['HTML5', 'SCSS', 'JavaScript', 'Responsive'],
    points: [
      {
        vi: 'Cắt giao diện HTML / SCSS responsive từ bản thiết kế cho website khách hàng; học quy trình review code và làm việc nhóm.',
        en: 'Turned designs into responsive HTML / SCSS pages for client websites; learned code review and team workflow.',
      },
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  kind: L;
  year: string;
  desc: L;
  points: L[];
  stack: string[];
  links: { label: string; href: string }[];
  private?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'phonics-arcade',
    name: 'Phonics Arcade',
    kind: { vi: 'Dự án cá nhân, tự làm cả frontend và backend', en: 'Side project, frontend and backend' },
    year: '2026',
    desc: {
      vi: 'Bộ game học phonics cho trẻ mầm non kèm trang quản lý cho giáo viên. Tự thiết kế và làm một mình, từ database tới deploy.',
      en: 'Phonics games for kindergarteners plus a teacher dashboard. Designed and built alone, from database to deployment.',
    },
    points: [
      {
        vi: 'Gồm 4 ứng dụng: PWA cài được, chơi offline, 6 game tải theo nhu cầu (React 19 + Phaser 3); API NestJS 11 + Prisma + PostgreSQL; trang admin React + Ant Design; landing page Astro không có JS phía client.',
        en: 'Four apps: an installable, offline PWA with 6 lazily loaded games (React 19 + Phaser 3); a NestJS 11 + Prisma + PostgreSQL API; a React + Ant Design admin; an Astro landing page with no client JS.',
      },
      {
        vi: 'Gói contracts zod dùng chung (phát hành trên GitHub Packages) giữ API, admin và game luôn khớp kiểu dữ liệu.',
        en: 'A shared zod contracts package (published to GitHub Packages) keeps API, admin and game type-safe and in sync.',
      },
      {
        vi: 'Đăng nhập Google, bảng xếp hạng, ma trận phân quyền, xuất báo cáo xlsx / pdf; Postgres, API và Caddy chạy Docker trên một VPS, có backup tự động.',
        en: 'Google sign-in, leaderboards, permission matrix, xlsx / pdf reports; Postgres, API and Caddy run in Docker on one VPS with automated backups.',
      },
    ],
    stack: ['React 19', 'Phaser 3', 'PWA', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker', 'Ant Design', 'zod', 'Astro', 'Vitest'],
    links: [
      { label: 'Play', href: 'https://phonics-game-indol.vercel.app' },
      { label: 'Landing', href: 'https://phonics-landing-page.vercel.app' },
      { label: 'Admin', href: 'https://phonics-admin-rho.vercel.app' },
      { label: 'game', href: 'https://github.com/Lvhau1529/phonics-game' },
      { label: 'api', href: 'https://github.com/Lvhau1529/phonics-api' },
      { label: 'admin', href: 'https://github.com/Lvhau1529/phonics-admin' },
    ],
  },
  {
    slug: 'toeic-class',
    name: 'TOEIC Class',
    kind: { vi: 'Web luyện thi, đang làm', en: 'Exam prep platform, in progress' },
    year: '2026',
    desc: {
      vi: 'Nền tảng luyện thi TOEIC, giáo viên giao đề và theo dõi học viên làm bài trực tiếp.',
      en: 'TOEIC practice platform where teachers assign tests and watch students live.',
    },
    points: [
      {
        vi: 'Monorepo pnpm: API NestJS + Drizzle trên VPS, hai app Next.js trên Vercel, dùng chung contracts và theme, test E2E Playwright, ghi quyết định kỹ thuật bằng ADR.',
        en: 'pnpm monorepo: NestJS + Drizzle API on a VPS, two Next.js apps on Vercel, shared contracts and theme, Playwright E2E, decisions recorded as ADRs.',
      },
    ],
    stack: ['Next.js', 'NestJS', 'Drizzle', 'Tailwind CSS', 'Playwright', 'Vercel'],
    links: [],
    private: true,
  },
  {
    slug: 'toeic-flashcards',
    name: 'TOEIC Flashcards',
    kind: { vi: 'Web học từ vựng', en: 'Vocabulary app' },
    year: '2026',
    desc: {
      vi: 'Flashcard học từ vựng TOEIC: lật thẻ, xem mình đã thuộc bao nhiêu từ, học xong có pháo giấy.',
      en: 'Flashcards for TOEIC vocabulary: flip the card, see how many words you know, get confetti at the end.',
    },
    points: [],
    stack: ['React', 'TypeScript', 'Rsbuild', 'Radix UI', 'Framer Motion', 'Tailwind CSS'],
    links: [
      { label: 'Live', href: 'https://toeic-flashcards.vercel.app' },
    ],
  },
  {
    slug: 'wedding-invitation',
    name: 'Wedding Invitation',
    kind: { vi: 'Thiệp cưới online', en: 'Wedding invitation' },
    year: '2025',
    desc: {
      vi: 'Thiệp cưới online tôi làm cho đám cưới của chính mình: hiệu ứng GSAP khi cuộn, album ảnh, khách gửi lời chúc được lưu trên Firebase. Sau đó tôi làm thêm một bản cho bạn.',
      en: 'The invitation I made for my own wedding: GSAP scroll animation, a photo album, and guest messages saved to Firebase. I later made a second one for a friend.',
    },
    points: [],
    stack: ['Vue 3', 'TypeScript', 'GSAP', 'Firebase', 'PrimeVue', 'Tailwind CSS'],
    links: [
      { label: 'Live', href: 'https://learn-gsap-animation.vercel.app' },
      { label: 'Code', href: 'https://github.com/Lvhau1529/wedding-invitation' },
    ],
  },
];

export interface SkillGroup {
  title: L;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: { vi: 'Ngôn ngữ', en: 'Languages' },
    items: ['TypeScript', 'JavaScript (ES2015+)', 'HTML5', 'CSS3 / SCSS', 'PHP', 'SQL', 'Dart', 'Rust'],
  },
  {
    title: { vi: 'Frontend', en: 'Frontend' },
    items: ['Vue 3', 'Vue 2', 'Nuxt', 'React', 'Next.js', 'Vite', 'TanStack Query', 'Tailwind CSS', 'Element Plus', 'Quasar', 'Ant Design', 'GSAP', 'PWA', 'Micro Frontend'],
  },
  {
    title: { vi: 'Desktop & Mobile', en: 'Desktop & Mobile' },
    items: ['Electron', 'Tauri 2', 'Flutter', 'Capacitor'],
  },
  {
    title: { vi: 'Backend & Dữ liệu', en: 'Backend & Data' },
    items: ['Node.js', 'NestJS', 'Laravel', 'Prisma', 'Drizzle', 'PostgreSQL', 'Redis', 'REST API', 'zod'],
  },
  {
    title: { vi: 'Kiểm thử & DevOps', en: 'Testing & DevOps' },
    items: ['Vitest', 'Playwright', 'Docker', 'Nginx', 'Jenkins', 'Vercel', 'Git'],
  },
  {
    title: { vi: 'Cách làm việc', en: 'Ways of working' },
    items: ['Agile / Scrum', 'Jira', 'Figma', 'ADR', 'AI agents (Claude Code)'],
  },
];

/** Where each skill was used — powers the interactive skill map in the portfolio. */
export const usedIn: Record<string, string[]> = {
  'TypeScript': ['GaneshAID', 'Phonics Arcade', 'TOEIC Class', 'TOEIC Flashcards', 'Wedding Invitation'],
  'JavaScript (ES2015+)': ['GaneshAID', 'Alphaway', 'AgileTech', 'FFW'],
  'ADR': ['TOEIC Class', 'Phonics Arcade'],
  'HTML5': ['GaneshAID', 'Alphaway', 'AgileTech', 'FFW'],
  'CSS3 / SCSS': ['GaneshAID', 'Alphaway', 'AgileTech', 'FFW', 'Phonics Arcade'],
  'Git': ['GaneshAID', 'AgileTech', 'Phonics Arcade', 'TOEIC Class'],
  'REST API': ['GaneshAID', 'Alphaway', 'AgileTech', 'Phonics Arcade'],
  'Agile / Scrum': ['GaneshAID', 'Alphaway', 'AgileTech'],
  'Node.js': ['Phonics Arcade', 'TOEIC Class'],
  'SQL': ['GaneshAID', 'AgileTech', 'Phonics Arcade'],
  'Redis': ['GaneshAID'],
  'Nginx': ['GaneshAID'],
  'Vue 3': ['GaneshAID', 'Alphaway', 'Wedding Invitation'],
  'Vue 2': ['AgileTech'],
  'Nuxt': ['AgileTech'],
  'React': ['GaneshAID', 'Alphaway', 'Phonics Arcade', 'TOEIC Flashcards'],
  'Next.js': ['TOEIC Class'],
  'Vite': ['GaneshAID', 'Alphaway', 'Phonics Arcade', 'Wedding Invitation'],
  'Element Plus': ['GaneshAID', 'Alphaway', 'AgileTech'],
  'Quasar': ['GaneshAID', 'AgileTech'],
  'Ant Design': ['Phonics Arcade'],
  'TanStack Query': ['GaneshAID', 'Phonics Arcade'],
  'Micro Frontend': ['Alphaway'],
  'PWA': ['Phonics Arcade'],
  'GSAP': ['Wedding Invitation', 'GaneshAID'],
  'Tailwind CSS': ['Phonics Arcade', 'TOEIC Class', 'TOEIC Flashcards', 'Wedding Invitation'],
  'Electron': ['GaneshAID'],
  'Tauri 2': ['GaneshAID'],
  'Rust': ['GaneshAID'],
  'Flutter': ['GaneshAID'],
  'Dart': ['GaneshAID'],
  'Capacitor': ['GaneshAID'],
  'NestJS': ['Phonics Arcade', 'TOEIC Class'],
  'Prisma': ['Phonics Arcade'],
  'Drizzle': ['TOEIC Class'],
  'PHP': ['GaneshAID', 'AgileTech'],
  'Laravel': ['GaneshAID'],
  'PostgreSQL': ['Phonics Arcade', 'TOEIC Class'],
  'zod': ['Phonics Arcade', 'TOEIC Class'],
  'Vitest': ['GaneshAID', 'Phonics Arcade'],
  'Playwright': ['GaneshAID', 'TOEIC Class'],
  'Docker': ['GaneshAID', 'Phonics Arcade'],
  'Jenkins': ['GaneshAID'],
  'Vercel': ['Phonics Arcade', 'TOEIC Class', 'TOEIC Flashcards', 'Wedding Invitation'],
  'SVN': ['Alphaway'],
  'Azure DevOps': ['AgileTech'],
  'Redmine': ['AgileTech'],
  'Jira': ['GaneshAID', 'Alphaway'],
  'Figma': ['GaneshAID', 'Alphaway', 'AgileTech'],
  'AI agents (Claude Code)': ['GaneshAID', 'Phonics Arcade', 'TOEIC Class'],
};

export const education = [
  {
    school: { vi: 'Học viện Nông nghiệp Việt Nam', en: 'Vietnam National University of Agriculture' } as L,
    detail: { vi: 'Kỹ sư Công nghệ thông tin', en: 'B.Eng. in Information Technology' } as L,
    period: '2017 – 2023',
  },
  {
    school: { vi: 'T3H', en: 'T3H' } as L,
    detail: { vi: 'Khóa học ReactJS', en: 'ReactJS course' } as L,
    period: '07/2021 – 11/2021',
  },
];

export const languages: L = {
  vi: 'Tiếng Anh (đọc tốt tài liệu kỹ thuật)',
  en: 'Vietnamese (native), English (comfortable reading technical documentation)',
};

export const interests: L = {
  vi: 'Chạy bộ, thử công cụ mới',
  en: 'Running, trying out new tools',
};

export const workflow: { key: string; title: L; desc: L }[] = [
  { key: 'survey', title: { vi: 'Khảo sát', en: 'Survey' }, desc: { vi: 'Đọc ticket, code cũ, bản thiết kế và API trước khi viết dòng nào.', en: 'Read the ticket, the existing code, the design and the API before writing anything.' } },
  { key: 'criteria', title: { vi: 'Tiêu chí nghiệm thu', en: 'Acceptance criteria' }, desc: { vi: 'Viết ra thế nào là xong, thành một danh sách kiểm được.', en: 'Write down what done means, as a list someone can check.' } },
  { key: 'code', title: { vi: 'Code', en: 'Code' }, desc: { vi: 'Module nhỏ, kiểu dữ liệu dùng chung (zod, Rust sang TS), làm đa ngôn ngữ và offline ngay từ đầu.', en: 'Small modules, shared types (zod, Rust to TS), translations and offline support from the start.' } },
  { key: 'gates', title: { vi: 'Kiểm tra tự động', en: 'Automated checks' }, desc: { vi: 'Typecheck, lint và Vitest phải qua hết mới đi tiếp.', en: 'Typecheck, lint and Vitest all have to pass before moving on.' } },
  { key: 'review', title: { vi: 'Review', en: 'Review' }, desc: { vi: 'Một agent khác đọc diff, so với tiêu chí và tìm lỗi.', en: 'A different agent reads the diff against the criteria and looks for bugs.' } },
  { key: 'e2e', title: { vi: 'Test E2E', en: 'E2E tests' }, desc: { vi: 'Playwright bấm thử trên app đã build, giống người dùng thật.', en: 'Playwright clicks through the built app like a real user.' } },
];

/* ------------------------------------------------------------------ */
/* Glossary — words in the text that open a small card on hover/tap.  */
/* `match` lists the exact spellings to look for in the copy.          */
/* `skill` links the term to the tech filter (must be a skills item).  */
/* ------------------------------------------------------------------ */
export type TermKind = 'client' | 'tech' | 'idea';
export interface Term { key: string; match: string[]; kind: TermKind; title: string; desc: L; skill?: string }

export const terms: Term[] = [
  { key: 'who', match: ['WHO'], kind: 'client', title: 'WHO', desc: { vi: 'Tổ chức Y tế Thế giới — đối tác của bộ sản phẩm GaSuite / C2P tại GaneshAID.', en: 'World Health Organization — a partner of the GaSuite / C2P product suite at GaneshAID.' } },
  { key: 'gavi', match: ['Gavi'], kind: 'client', title: 'Gavi', desc: { vi: 'Liên minh Vắc-xin toàn cầu; sản phẩm phục vụ Bộ Y tế nhiều quốc gia.', en: 'The global Vaccine Alliance; the products serve Ministries of Health in several countries.' } },
  { key: 'vinmec', match: ['Vinmec'], kind: 'client', title: 'Vinmec', desc: { vi: 'Hệ thống bệnh viện tư lớn tại Việt Nam — dự án biểu mẫu bệnh án điện tử (EMR).', en: 'A major private hospital network in Vietnam — electronic medical record forms (EMR).' } },
  { key: 'mic', match: ['MIC'], kind: 'client', title: 'MIC', desc: { vi: 'Tổng Công ty Bảo hiểm Quân đội — hệ thống quản lý quy trình nghiệp vụ (BPM), team 14 người.', en: 'Military Insurance Corporation — a business process management (BPM) system, team of 14.' } },
  { key: 'mobifone', match: ['MobiFone'], kind: 'client', title: 'MobiFone', desc: { vi: 'Nhà mạng viễn thông — hệ thống quản lý tài liệu (ECM) trên Nextcloud.', en: 'A Vietnamese telecom operator — a document-management (ECM) system on Nextcloud.' } },
  { key: 'mfe', match: ['Micro Frontend'], kind: 'idea', title: 'Micro Frontend', skill: 'Micro Frontend', desc: { vi: 'Chia một web app lớn thành nhiều app nhỏ (Vue và React) deploy độc lập, ghép lại thành một giao diện.', en: 'Splitting a large web app into smaller apps (Vue and React) that deploy independently and compose into one UI.' } },
  { key: 'vite', match: ['Vite'], kind: 'tech', title: 'Vite', skill: 'Vite', desc: { vi: 'Công cụ build thế hệ mới; thay Webpack giúp dev server khởi động gần như tức thì.', en: 'A modern build tool; replacing Webpack makes the dev server start almost instantly.' } },
  { key: 'tauri', match: ['Tauri 2', 'Tauri'], kind: 'tech', title: 'Tauri 2', skill: 'Tauri 2', desc: { vi: 'Framework app desktop dùng Rust + WebView — nhẹ hơn Electron nhiều lần.', en: 'A desktop app framework built on Rust + the system WebView — many times lighter than Electron.' } },
  { key: 'electron', match: ['Electron'], kind: 'tech', title: 'Electron', skill: 'Electron', desc: { vi: 'Đóng gói web app thành app desktop Windows / macOS, có auto-update.', en: 'Packages a web app as a Windows / macOS desktop app, with auto-update.' } },
  { key: 'quasar', match: ['Quasar'], kind: 'tech', title: 'Quasar', skill: 'Quasar', desc: { vi: 'Framework Vue build một codebase ra web, mobile và desktop.', en: 'A Vue framework that builds web, mobile and desktop from one codebase.' } },
  { key: 'flutter', match: ['Flutter'], kind: 'tech', title: 'Flutter', skill: 'Flutter', desc: { vi: 'Framework mobile của Google (Dart) — app hồ sơ người dùng, push, định vị, offline.', en: 'Google’s mobile framework (Dart) — user profile, push notifications, geolocation, offline.' } },
  { key: 'nextcloud', match: ['Nextcloud'], kind: 'tech', title: 'Nextcloud', desc: { vi: 'Nền tảng lưu trữ / cộng tác mã nguồn mở (PHP + Vue), tùy biến thành hệ thống ECM.', en: 'An open-source storage / collaboration platform (PHP + Vue), customised into an ECM system.' } },
  { key: 'sendbird', match: ['Sendbird'], kind: 'tech', title: 'Sendbird', desc: { vi: 'Dịch vụ chat thời gian thực dạng SDK.', en: 'A real-time chat service delivered as an SDK.' } },
  { key: 'zalo', match: ['Zalo OA'], kind: 'tech', title: 'Zalo OA', desc: { vi: 'Tài khoản doanh nghiệp trên Zalo — gửi tin, xác thực, chăm sóc khách hàng.', en: 'A business account on Zalo, Vietnam’s main messenger — messaging, auth, customer care.' } },
  { key: 'pwa', match: ['PWA'], kind: 'tech', title: 'PWA', skill: 'PWA', desc: { vi: 'Web app cài được như app thật, chạy offline nhờ service worker.', en: 'A web app that installs like a native app and works offline via a service worker.' } },
  { key: 'phaser', match: ['Phaser 3'], kind: 'tech', title: 'Phaser 3', desc: { vi: 'Game engine 2D cho web (WebGL / Canvas) — nền của 6 game trong Phonics Arcade.', en: 'A 2D web game engine (WebGL / Canvas) — powers the 6 games in Phonics Arcade.' } },
  { key: 'zod', match: ['zod'], kind: 'tech', title: 'zod', skill: 'zod', desc: { vi: 'Khai báo schema một lần, dùng chung cho API, admin và game — sai kiểu là báo lỗi ngay.', en: 'Declare a schema once and share it between API, admin and game — type drift fails fast.' } },
  { key: 'playwright', match: ['Playwright'], kind: 'tech', title: 'Playwright', skill: 'Playwright', desc: { vi: 'Kiểm thử E2E: điều khiển trình duyệt / app đã build như người dùng thật.', en: 'End-to-end testing: drives the browser / built app like a real user.' } },
  { key: 'vitest', match: ['Vitest'], kind: 'tech', title: 'Vitest', skill: 'Vitest', desc: { vi: 'Unit test chạy trên Vite, nhanh và tương thích Jest.', en: 'Fast, Jest-compatible unit testing on top of Vite.' } },
  { key: 'nestjs', match: ['NestJS 11', 'NestJS'], kind: 'tech', title: 'NestJS', skill: 'NestJS', desc: { vi: 'Framework backend Node.js có module, DI, guard — cấu trúc kiểu Angular.', en: 'A Node.js backend framework with modules, DI and guards — Angular-style structure.' } },
  { key: 'prisma', match: ['Prisma'], kind: 'tech', title: 'Prisma', skill: 'Prisma', desc: { vi: 'ORM có type-safe cho PostgreSQL, migration tự động.', en: 'A type-safe ORM for PostgreSQL with migrations.' } },
  { key: 'drizzle', match: ['Drizzle'], kind: 'tech', title: 'Drizzle', skill: 'Drizzle', desc: { vi: 'ORM TypeScript nhẹ, viết gần như SQL.', en: 'A lightweight TypeScript ORM that reads almost like SQL.' } },
  { key: 'astro', match: ['Astro'], kind: 'tech', title: 'Astro', desc: { vi: 'Framework sinh HTML tĩnh, 0 KB JS mặc định — chính portfolio này cũng làm bằng Astro.', en: 'A static-site framework with 0 KB JS by default — this very portfolio is built with it.' } },
  { key: 'mlearning', match: ['m-learning'], kind: 'idea', title: 'm-learning', desc: { vi: 'Học qua thiết bị di động — khóa học, bài kiểm tra cho cán bộ y tế.', en: 'Learning on mobile devices — courses and quizzes for health workers.' } },
  { key: 'bpm', match: ['BPM'], kind: 'idea', title: 'BPM', desc: { vi: 'Business Process Management — số hóa quy trình duyệt, phê duyệt nhiều bước.', en: 'Business Process Management — digitising multi-step approval workflows.' } },
  { key: 'adr', match: ['ADR'], kind: 'idea', title: 'ADR', desc: { vi: 'Architecture Decision Record — ghi lại vì sao chọn giải pháp kỹ thuật, để người sau hiểu.', en: 'Architecture Decision Record — writing down why a technical choice was made.' } },
  { key: 'gsap', match: ['GSAP'], kind: 'tech', title: 'GSAP', skill: 'GSAP', desc: { vi: 'Thư viện animation JS — mọi chuyển động trên trang này đều dùng nó.', en: 'A JS animation library — every motion on this page uses it.' } },
];

/** Extra spellings used when the tech filter scans bullet text. */
export const filterAliases: Record<string, string[]> = {
  'JavaScript (ES2015+)': ['javascript'],
  'ADR': ['adr'],
  'CSS3 / SCSS': ['scss', 'css'],
  'Tauri 2': ['tauri'],
  'AI agents (Claude Code)': ['ai agent'],
  'REST API': ['rest api', 'api'],
  'Vue 3': ['vue 3'],
  'Vue 2': ['vue 2'],
  'React': ['react'],
  'PHP': ['php'],
};

/** Roadside marker for each job on the route. */
// counted back from today: the current job is KM 01
export const kmOf: Record<string, string> = { g4n3sh: '01', a1phaw: '02', ag1le7: '03', ffw019: '04' };
