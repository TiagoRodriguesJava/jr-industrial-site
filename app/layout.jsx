export const metadata = {
  title: "JR Montagem e Manutenção Industrial",
  description: "Excelência em fabricação, montagem e manutenção de equipamentos e redes industriais.",
  icons: { icon: "/assets/logoJR.png" }
};

import "./../styles/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
