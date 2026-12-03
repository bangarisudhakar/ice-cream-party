
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: {
    default: "Scoop & Celebrate | Ice Cream Party Orders",
    template: "%s | Scoop & Celebrate",
  },
  description:
    "Plan your perfect celebration with customized ice cream flavors, party orders, delivery and invoices.",
  keywords: [
    "Ice Cream Party",
    "Ice Cream Orders",
    "Party Planner",
    "Ice Cream Flavors",
    "Scoop and Celebrate",
  ],
  authors: [{ name: "Scoop & Celebrate" }],
  applicationName: "Scoop & Celebrate",
  openGraph: {
    title: "Scoop & Celebrate",
    description:
      "Build your perfect ice cream party with customized flavors and easy ordering.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="footer">
          <div className="container footer-inner">
            <span className="brand">
              <span className="brand-mark">✳</span> scoop
              <span className="brand-light">& celebrate</span>
            </span>
            <span>Made for sweet celebrations · © 2026</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
