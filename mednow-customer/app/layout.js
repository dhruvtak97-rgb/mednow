import "./globals.css";
import { AuthProvider } from "../lib/AuthContext";
import { CartProvider } from "../lib/CartContext";

export const metadata = {
  title: "MedNow",
  description: "20-minute medicine delivery",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <div className="app-shell">{children}</div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
