export const metadata = { title: "WattCo", description: "Power Wear" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{margin:0}}>{children}</body>
    </html>
  );
}