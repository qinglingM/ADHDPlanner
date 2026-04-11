import type { Metadata, Viewport } from "next";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import { Outfit, DotGothic16 } from 'next/font/google';
import "./globals.css";

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const dotGothic = DotGothic16({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dotted',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: "Forgiving Planner",
  description: "A calm, distraction-free environment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dotGothic.variable} min-h-[100dvh] bg-canvas`}>
      <body className="antialiased min-h-[100dvh] w-full mx-auto max-w-md bg-canvas overflow-hidden font-sans text-white">
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#E6D5F2',
                colorText: '#FFFFFF',
                fontFamily: 'inherit',
                borderRadius: 24,
              },
            }}
          >
            {children}
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
