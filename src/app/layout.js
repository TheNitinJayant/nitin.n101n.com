import Header from "@/lib/components/header/header.component";
import "./globals.css";
import Footer from "@/lib/components/footer/footer.component";

export const metadata = {
    title: "Nitin Jayant",
    description:
        "Official website of Nitin Jayant, a software developer and tech enthusiast.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="min-h-screen flex flex-col">
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}
