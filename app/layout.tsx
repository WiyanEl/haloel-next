import type { Metadata } from "next";
import { Poppins, Montserrat, Sora  } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";
import 'primeicons/primeicons.css'
import 'aos/dist/aos.css'

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wiyan El | Web Developer",
  description: "Wiyan El | Jasa Pengembangan Sistem Web (Web System Development) untuk e-commerce & lainnya | Lokasi: Kota Bandung, Indonesia",
  keywords: [
    "Wiyan El",
    "Web Developer",
    "Web System Development",
    "e-commerce",
    "Bandung",
    "Indonesia",
    "Jasa Pengembangan Web",
    "Web Development Services",
    "Freelance Web Developer",
    "Website Design",
    "Custom Web Solutions",
    "Responsive Web Design",
    "Web Application Development",
    "Front-end Development",
    "Back-end Development",
    "Full-stack Development",
  ],
  authors: [{ name: "Wiyan Barkah Elmansyah" }],
  openGraph: {
    title: "Wiyan El | Web Developer",
    description: "Wiyan El | Jasa Pengembangan Sistem Web (Web System Development) untuk e-commerce & lainnya | Lokasi: Kota Bandung, Indonesia",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${montserrat.variable} ${sora.variable} antialiased dark:bg-gray-900`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
