import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Whatbytes Store",
  description: "Frontend Assignment - Whatbytes",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
