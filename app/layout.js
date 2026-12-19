import "./globals.css";

export const metadata = {
  title: "KINTRAX | Fisioterapia integral",
  description: "Movimiento, recuperación y bienestar. Encuentra fisioterapia y recuperación física en Quito, Sangolquí y Amaguaña.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
