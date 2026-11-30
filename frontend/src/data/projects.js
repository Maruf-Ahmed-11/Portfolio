import booknookImg from "../assets/projects/booknook.png";
import bazarDorImg from "../assets/projects/bazar-dor.png";
import mentorlagbeImg from "../assets/projects/mentorlagbe.png";

const projects = [
  {
    id: 1,
    title: "BookNook – Digital Library & Book Archive",
    image: booknookImg,
    category: "Full-Stack Digital Library",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better-Auth",
      "shadcn/ui",
      "Swiper"
    ],
    description:
      "A curated digital library and neighborhood book archive for avid readers. Users can explore literary editions, browse detailed book pages, borrow titles for their reading journey, and contribute books from their personal shelf with full authentication.",
    live: "https://booknook-client-11.vercel.app",
    github: "https://github.com/Maruf-Ahmed-11/booknook-client",
    challenges: [
      "Building an authenticated full-stack archive using Next.js, MongoDB, and Better-Auth with protected book contribution and lending flows",
      "Designing a dark-mode literary UI with shadcn/ui, Tailwind CSS, and interactive Swiper carousels for featured collections",
      "Managing dynamic book catalog filtering, genre tagging, and responsive detail views across devices"
    ],
    future: [
      "Personal reading lists, borrowing history tracking, and automated return reminders",
      "Reader reviews, star ratings, and community book club discussions",
      "Full-text search with author, ISBN, and availability filters"
    ],
  },
  {
    id: 2,
    title: "Bazar Dor – Daily Commodity Price Tracker",
    image: bazarDorImg,
    category: "Full-Stack Web App with Auth",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "MongoDB",
      "Better-Auth",
      "Custom API"
    ],
    description:
      "A modern, responsive web application designed to track the daily market prices of essential commodities in Bangladesh. Stay updated with the latest price trends, market-specific rates, and price fluctuations for everyday items like rice, vegetables, meat, and spices.",
    live: "https://a07-bazar-dor-flax.vercel.app",
    github: "https://github.com/Maruf-Ahmed-11/A07-Bazar-Dor",
    challenges: [
      "Live Price Tracking & Trends: Real-time visual percentage indicators showing price increases, decreases, or flat rates compared to previous days",
      "Dynamic Product Pages: Detailed views for individual items featuring minimum, maximum, and average price calculations across regional markets",
      "Category Sorting Controls: Effortlessly filter and sort commodities by default, price low-to-high, and price high-to-low"
    ],
    future: [
      "Secure Social Authentication: Multi-provider login (Google, GitHub, email/password) with duplicate account conflict prevention",
      "Personalized User Profiles: Protected dashboard to manage user details with dynamic avatar synchronization",
      "Crowdsourced Community Price Reporting: Localized daily submission for neighborhood bazaar price verification"
    ],
  },
  {
    id: 3,
    title: "MentorLagbe – Tuition & Mentorship Platform",
    image: mentorlagbeImg,
    category: "Full-Stack SaaS & Marketplace",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better-Auth",
      "Stripe",
      "shadcn/ui"
    ],
    description:
      "A full-stack tuition and mentorship marketplace connecting students with verified tutors across Bangladesh. Features role-based onboarding for students and tutors, tuition browsing with subject and fee details, Stripe-powered payments, and a responsive dark/light interface.",
    live: "https://mentorlagbe-seven.vercel.app",
    github: "https://github.com/Maruf-Ahmed-11/mentorlagbe-client",
    challenges: [
      "Implementing dual-role authentication and authorization (Student & Tutor flows) with Better-Auth and MongoDB",
      "Integrating Stripe checkout and pricing workflows for mentorship batches and premium tuition plans",
      "Crafting a responsive, theme-aware marketplace UI with Next.js App Router, TypeScript, and shadcn/ui"
    ],
    future: [
      "Real-time in-app messaging and 1-on-1 trial session scheduling between students and mentors",
      "Automated tutor credential verification and review moderation dashboard",
      "Location-based tuition matching and progress analytics for active batches"
    ],
  },
];

export default projects;
