import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata={title:"Nossa Finança",description:"Finanças a dois, com clareza"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
