import type { Metadata } from "next";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import "./globals.css";

export const metadata: Metadata = {
  title: "The Forgiving Planner",
  description: "A planner that never punishes you",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen w-full mx-auto max-w-md bg-[var(--color-canvas)] overflow-hidden">
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#BCEEE4',
                colorText: '#40484A',
                fontFamily: 'inherit',
                borderRadius: 20,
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
