import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Scoop & Celebrate | Ice Cream Party Orders",
  description: "Build the perfect ice cream menu for your next celebration."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="footer">
          <div className="container footer-inner">
            <span className="brand"><span className="brand-mark">✳</span> scoop<span className="brand-light">& celebrate</span></span>
            <span>Made for sweet celebrations · © 2026</span>
          </div>
        </footer>
      </body>
    </html>
  );
}