import Header from "./components/Header";
import "./globals.css";
import { SerwistProvider } from "./serwist-provider";

export const metadata = {
    title: "Secret Society",
    description: "An exclusive community for selected members.",
    applicationName: "Secret Society",

    appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "Secret Society",
    },

    icons: {
        icon: "/icons/icon-192.png",
        apple: "/icons/apple-touch-icon.png",
    },
};

export const viewport = {
    themeColor: "#160B2A",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <SerwistProvider
                    swUrl="/sw.js"
                    disable={process.env.NODE_ENV === "development"}
                >
                    <Header />
                    {children}
                </SerwistProvider>
            </body>
        </html>
    );
}
