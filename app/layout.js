import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "./store";
import { ReduxProvider } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "ResumeAI - AI-Powered Resume Parser for HR",
  description:
    "Automate resume screening, analyze candidate-job fit, and hire faster with intelligent AI resume parser.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <ReduxProvider>
        <body className={`${inter.className} antialiased`}>
          <Toaster
            position="top-right"
            richColors
            expand={true}
            closeButton
            theme="light"
            duration={4000}
          />
          {children}
        </body>
      </ReduxProvider>
    </html>
  );
}
