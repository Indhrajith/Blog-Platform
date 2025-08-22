export const SAMPLE_POSTS = [
{
id: "seed-1",
title: "Getting Started with React + Vite + Tailwind",
slug: "getting-started-react-vite-tailwind",
excerpt: "A quick starter for modern React apps.",
content: `# React + Vite + Tailwind\n\nThis post walks you through setup and reasons why this stack rocks.\n\n## Highlights\n- Super fast dev server\n- Utility-first CSS\n- Great DX`,
tags: ["react", "vite", "tailwind"],
category: "Frontend",
published: true,
createdAt: Date.now() - 1000*60*60*24*3,
updatedAt: Date.now() - 1000*60*60*24*2,
},
{
id: "seed-2",
title: "Markdown Basics for Technical Blogging",
slug: "markdown-basics",
excerpt: "Write clean, readable tech posts with Markdown.",
content: `# Markdown Basics\n\n**Bold**, *italic*, \n\n- Lists\n- Code: \`console.log("hi")\`\n\n| Col A | Col B |\n|---|---|\n| 1 | 2 |`,
tags: ["markdown", "writing"],
category: "Content",
published: true,
createdAt: Date.now() - 1000*60*60*24*1,
updatedAt: Date.now() - 1000*60*60*12,
}
];