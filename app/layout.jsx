import "./globals.css";

export const metadata = {
  title: "Faiz Ahmed — Full-Stack Developer",
  description: "Full-stack developer with 6+ years of experience in WordPress, Laravel, React, Next.js, Shopify, and React Native."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
