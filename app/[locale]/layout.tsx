import { getHTMLTextDir } from "intlayer";
import { Inter } from "next/font/google";
import type { NextLayoutIntlayer } from "next-intlayer";
import { IntlayerProvider } from "next-intlayer";

export { generateStaticParams } from "next-intlayer";

const inter = Inter({ subsets: ["latin"] });

const LocaleLayout: NextLayoutIntlayer = async ({ children, params }) => {
  const { locale } = await params;
  
  return (
    <IntlayerProvider locale={locale}>
      <html lang={locale} dir={getHTMLTextDir(locale)}>
        <body className={inter.className}>{children}</body>
      </html>
    </IntlayerProvider>
  );
};

export default LocaleLayout;
