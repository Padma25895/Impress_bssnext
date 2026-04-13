import { DM_Sans, Syne, Yantramanav } from 'next/font/google'
import Script from "next/script";
import "./globals.css";
import React from 'react'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-dm-sans',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-syne',
});

const yantramanav = Yantramanav({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '700', '900'],
  variable: '--font-yantramanav',
});

export const metadata = {
  title: 'Impressbss',
  description: 'Website designing company in chennai',
  icons: {
    icon: '/assets/imgs/favicon.png',
    apple: '/assets/imgs/favicon.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/owl.carousel.css" />
        {/* <link rel="stylesheet" href="/assets/css/owl.theme.default.css" /> */}
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/responsive.css" />
        <link rel="stylesheet" href="/assets/css/iconoir.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/css/jsvectormap.css" />
        <link rel="stylesheet" href="/assets/css/line-awesome.min.css" />
        {/* <link rel="stylesheet" href="/assets/css/jsvectormap.min.css" /> */}
      </head>
      <body className={`${dmSans.variable} ${syne.variable} ${yantramanav.variable}`}>
        {children}
        <Script src="/assets/js/jquery-3.7.0.min.js" />
        <Script src="/assets/js/bootstrap.bundle.min.js" />
        <Script src="/assets/js/swiper-bundle.min.jsx" />
<Script src="https://cdn.jsdelivr.net/npm/jsvectormap" />
<Script src="https://cdn.jsdelivr.net/npm/jsvectormap/dist/maps/world.js" />
        <Script src="/assets/js/gsap.min.js" />
        <Script src="/assets/js/Draggable.min.js" />
        <Script src="/assets/js/slideTobook.js" />
        <Script src="/assets/js/owl.carousel.js" />
        <Script src="/assets/js/theme-worldmap.js" />
        <Script src="/assets/js/subscribe-form.js" />
        <Script src="/assets/js/form1.js" />
        <Script src="/assets/js/form2.js" />
        <Script src="/assets/js/theme-custom.js" />
        <Script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js" />
        <Script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js" />
      </body>
    </html>
  );
}
