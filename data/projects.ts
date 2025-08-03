// data/projects.ts

export interface MediaItem {
  type: "image" | "video";
  url: string;
}

export interface Project {
  title: string;
  slug: string; // URL-friendly identifier
  category: string | string[];
  description: string;
  media: MediaItem[];
  software: string[];
}

export const projects: Project[] = [
  {
    title: "Accident Analysis",
    slug: "accident-analysis",
    category: ["Data Analysis", "Geospatial Analysis", "Road Safety"],
    description:
      "A real-world end-to-end data analytics project aimed at identifying accident-prone zones, driver behavior patterns, legal compliance gaps, and geospatial trends to assist authorities in improving road safety and infrastructure planning.",
    media: [
      { type: "image", url: "/Project_Media/Accident Analysis/1.png" },
      { type: "image", url: "/Project_Media/Accident Analysis/2.png" },
      { type: "image", url: "/Project_Media/Accident Analysis/3.png" },
      { type: "image", url: "/Project_Media/Accident Analysis/4.png" },
      { type: "image", url: "/Project_Media/Accident Analysis/5.png" },
      { type: "image", url: "/Project_Media/Accident Analysis/6.png" },
    ],
    software: ["Python", "Power BI", "Excel", "MySQL"],
  },
  {
    title: "Blinkit Sales Analysis",
    slug: "blinkit-sales-analysis",
    category: ["Data Analysis", "Sales Analytics", "Business Intelligence"],
    description:
      "This project focuses on uncovering trends in product performance, category-level sales, and customer purchasing patterns. The insights derived from this dashboard can support better inventory planning, promotional strategies, and business decisions to boost revenue and customer satisfaction.",
    media: [
      { type: "image", url: "/Project_Media/Blinkit Sales Analysis/1.png" },
    ],
    software: ["Power BI", "Excel", "MySQL"],
  },
  {
    title: "Churn Analysis",
    slug: "churn-analysis",
    category: ["Data Analysis", "Machine Learning", "Predictive Analytics"],
    description:
      "This end-to-end data analytics and machine learning project focuses on analyzing customer churn behavior in a telecom company using Power BI for visual analytics and Random Forest for predictive modeling. It includes two complete dashboard solutions — one for exploratory analysis and another for post-prediction insights to assist with customer retention strategies.",
    media: [
      { type: "image", url: "/Project_Media/Churn Analysis/1.png" },
      { type: "image", url: "/Project_Media/Churn Analysis/2.png" },
    ],
    software: ["Power BI", "Python", "Pandas", "MySQL"],
  },
  {
    title: "Shopify Sales Analysis",
    slug: "shopify-sales-analysis",
    category: ["Data Analysis", "E-commerce", "Sales Analytics"],
    description:
      "Welcome to my end-to-end Data Analytics project, where I dove deep into a Shopify sales dataset to explore trends, clean data, store it in a database, and build some cool dashboards to visualize insights. This project was all about turning raw order data into meaningful, business-driven insights using Python, MySQL, and Power BI.",
    media: [
      { type: "image", url: "/Project_Media/Shopify Sales Analysis/1.png" },
      { type: "image", url: "/Project_Media/Shopify Sales Analysis/2.png" },
    ],
    software: ["Python", "MySQL", "Power BI", "Pandas"],
  },
  {
    title: "Student Social Media Analysis",
    slug: "student-social-media-analysis",
    category: ["Data Analysis", "Social Media", "Educational Research"],
    description:
      "This project explores how social media addiction impacts students' mental health, sleep patterns, academic performance, and daily life. Using a real-world survey dataset, we transformed raw data into powerful insights using Python, MySQL, and Power BI.",
    media: [
      {
        type: "image",
        url: "/Project_Media/Student Social Media Analysis/1.png",
      },
      {
        type: "image",
        url: "/Project_Media/Student Social Media Analysis/2.png",
      },
      {
        type: "image",
        url: "/Project_Media/Student Social Media Analysis/3.png",
      },
    ],
    software: ["Python", "MySQL", "Power BI", "Pandas"],
  },
  {
    title: "Tech SkillQuery",
    slug: "tech-skillquery",
    category: ["Data Analysis", "Career Research", "Skills Analysis"],
    description:
      "Tech SkillQuery is a data-driven Power BI project designed to help aspiring professionals around the world explore and understand the key skills required to enter top tech roles such as Machine Learning Engineer, Data Analyst, Cloud Engineer, and more.",
    media: [
      { type: "image", url: "/Project_Media/Tech SkillQuery Media/1.png" },
    ],
    software: ["Power BI", "Excel", "R"],
  },
  {
    title: "Uber Analysis",
    slug: "uber-analysis",
    category: ["Data Analysis", "Transportation", "Geospatial Analysis"],
    description:
      "A comprehensive analysis of Uber ride data to identify patterns in ride frequency, peak hours, popular routes, and driver efficiency. This project uses data visualization techniques to provide actionable insights for optimizing operations and improving service quality.",
    media: [
      { type: "image", url: "/Project_Media/Uber Analysis/1.png" },
      { type: "image", url: "/Project_Media/Uber Analysis/2.png" },
      { type: "image", url: "/Project_Media/Uber Analysis/3.png" },
    ],
    software: ["Python", "Tableau", "Pandas", "MySQL"],
  },
];
