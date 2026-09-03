import type { FC, PropsWithChildren } from "react";
import "./globals.css";

const RootLayout: FC<PropsWithChildren> = ({ children }) => (
  <>
    {/* Can add other global providers here, such as tanstack query or more */}
    {children}
  </>
);

export default RootLayout;
