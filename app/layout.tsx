import type { Metadata } from "next";
import "./globals.css";
import "./event-preview.css";
import "./music-connect/music.css";

const clarityScript = `
    if (!location.pathname.startsWith("/music-connect")) {
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "z284r3fbjd");
    }
`;

export const metadata: Metadata = {
  metadataBase: new URL("https://dandalunde-confeitaria-eventos.dandalundedocesartes.chatgpt.site"),
  icons: { icon: "/brand-icon.png" },
  title: "Dandalundê Confeitaria e Eventos",
  description: "Confeitaria artesanal, coffee breaks e soluções completas para eventos em Pelotas, RS.",
  openGraph: { title: "Dandalundê Confeitaria e Eventos", description: "Uma dose de prazer feita para você.", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Dandalundê Confeitaria e Eventos", description: "Uma dose de prazer feita para você.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR">
    <head><script type="text/javascript" dangerouslySetInnerHTML={{ __html: clarityScript }} /></head>
    <body>{children}</body>
  </html>;
}
