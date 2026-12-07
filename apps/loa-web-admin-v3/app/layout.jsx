import { Playfair_Display, Source_Sans_3, Kaushan_Script } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--serif" });
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--sans" });
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--script" });

export const metadata = {
  title: "LOA – Liga Olímpica Académica",
  description: "A primeira plataforma de excelência académica para as escolas particulares de Maputo e Matola.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body className={`${serif.variable} ${sans.variable} ${script.variable}`}>
        {children}
      </body>
    </html>
  );
}
