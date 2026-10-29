"use client";

import { Suspense, useCallback, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";

const PIXEL_ID = "1107221468799436";

function PixelPageViews() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const ready = useRef(false);
  const lastUrl = useRef<string | null>(null);

  const trackPageView = useCallback(() => {
    if (!ready.current) return;
    const url = window.location.href;
    if (lastUrl.current === url) return;
    const fbq = (window as Window & {
      fbq?: (command: string, event: string) => void;
    }).fbq;
    if (!fbq) return;
    fbq("track", "PageView");
    lastUrl.current = url;
  }, []);

  useEffect(() => {
    trackPageView();
  }, [pathname, searchParams, trackPageView]);

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
      onReady={() => {
        ready.current = true;
        trackPageView();
      }}
    >
      {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${PIXEL_ID}');`}
    </Script>
  );
}

export function MetaPixel() {
  return (
    <>
      <Suspense fallback={null}>
        <PixelPageViews />
      </Suspense>
      <noscript>
        {/* Meta requires a direct image request for its JavaScript-free fallback. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
