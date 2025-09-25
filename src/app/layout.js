// "use client";
// import { Montserrat } from "next/font/google";
// import "./globals.css";
// import NavBar from "../components/NavBar";
// import Footer from "../components/Footer";
// import Providers from "./providers";

// const montserrat = Montserrat({
//   variable: "--font-mont",
//   subsets: ["latin"],
// });

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <head>
//         <meta name="viewport" content="width=device-width, initial-scale=1" />
//         <link rel="icon" href="/favicon.ico" />
//       </head>
//       <body className={`${montserrat.variable} font-mont bg-gray-50 dark:bg-gray-900 w-full min-h-screen antialiased`}>
//         <NavBar />
//         <Providers>{children}</Providers>
//         <Footer />
//       </body>
//     </html>
//   );
// }

"use client";
import { Montserrat } from "next/font/google";
import "./globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Providers from "./providers";
import { LoadingProvider, useLoading } from "../context/LoadingContext";
import LoadingScreen from "../components/LoadingScreen";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";

const montserrat = Montserrat({
  variable: "--font-mont",
  subsets: ["latin"],
});

// Inner component that uses the loading context
const RootLayoutContent = ({ children }) => {
  const { isInitialLoading } = useLoading();
  const [showLoading, setShowLoading] = useState(true);

  const handleLoadingComplete = () => {
    setShowLoading(false);
  };

  return (
    <div className={`${montserrat.variable} font-mont bg-gray-50 dark:bg-gray-900 w-full min-h-screen antialiased`}>
      <AnimatePresence mode="wait">
        {isInitialLoading && showLoading && (
          <LoadingScreen 
            isLoading={isInitialLoading && showLoading} 
            onComplete={handleLoadingComplete}
          />
        )}
      </AnimatePresence>
      
      {(!isInitialLoading || !showLoading) && (
        <>
          <NavBar />
          <Providers>{children}</Providers>
          <Footer />
        </>
      )}
    </div>
  );
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <LoadingProvider>
          <RootLayoutContent>{children}</RootLayoutContent>
        </LoadingProvider>
      </body>
    </html>
  );
}
