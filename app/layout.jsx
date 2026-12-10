import "../styles.css";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";

export const metadata = {
  title: "Sellam Associates | Local Financial Services Guidance",
  description: "Local information and assistance for life insurance, financial awareness and career opportunities in Namakkal.",
  icons: {
    icon: "/assets/sellam-associates-favicon.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
