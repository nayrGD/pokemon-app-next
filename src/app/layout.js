import "./globals.css";

export const metadata = {
  title: "Pokédex | Explore le monde Pokémon",
  description: "Explore les 100 premiers Pokémon avec leurs types, statistiques et capacités."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
