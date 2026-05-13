
"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import Script from "next/script"

interface AnalyticsConfig {
  googleAnalyticsId: string
  facebookPixelId: string
  googleAdsId: string
  linkedInPartnerId: string
  twitterPixelId: string
}

interface AnalyticsContextType {
  config: AnalyticsConfig
  updateConfig: (config: Partial<AnalyticsConfig>) => void
  trackEvent: (eventName: string, eventData?: Record<string, any>) => void
  trackPageView: (url: string) => void
  trackPurchase: (value: number, currency: string, items: any[]) => void
  trackAddToCart: (item: any, value: number) => void
  trackFormSubmit: (formName: string, formData?: Record<string, any>) => void
  isConfigured: boolean
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined)

const defaultConfig: AnalyticsConfig = {
  googleAnalyticsId: "",
  facebookPixelId: "",
  googleAdsId: "",
  linkedInPartnerId: "",
  twitterPixelId: "",
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<AnalyticsConfig>(defaultConfig)
  const [isLoaded, setIsLoaded] = useState(false)
  const [scriptsLoaded, setScriptsLoaded] = useState({
    ga: false,
    fbPixel: false,
  })

  // Load config from localStorage on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem("mission-good-food-analytics")
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig))
    }
    setIsLoaded(true)
  }, [])

  // Save config to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("mission-good-food-analytics", JSON.stringify(config))
    }
  }, [config, isLoaded])

  const updateConfig = (newConfig: Partial<AnalyticsConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }))
  }

  const isConfigured = config.googleAnalyticsId !== "" || config.facebookPixelId !== ""

  // Track custom events
  const trackEvent = (eventName: string, eventData?: Record<string, any>) => {
   
    // Google Analytics
    if (config.googleAnalyticsId && typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", eventName, eventData)
    }

    // Facebook Pixel
    if (config.facebookPixelId && typeof window !== "undefined" && (window as any).fbq) {
      ;(window as any).fbq("trackCustom", eventName, eventData)
    }


  }

  // Track page views
  const trackPageView = (url: string) => {
    // Google Analytics
    if (config.googleAnalyticsId && typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("config", config.googleAnalyticsId, {
        page_path: url,
      })
    }

    // Facebook Pixel
    if (config.facebookPixelId && typeof window !== "undefined" && (window as any).fbq) {
      ;(window as any).fbq("track", "PageView")
    }

  
  }

  // Track purchases
  const trackPurchase = (value: number, currency: string, items: any[]) => {
    // Google Analytics
    if (config.googleAnalyticsId && typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", "purchase", {
        transaction_id: `ORDER_${Date.now()}`,
        value: value,
        currency: currency,
        items: items,
      })
    }

    // Facebook Pixel
    if (config.facebookPixelId && typeof window !== "undefined" && (window as any).fbq) {
      ;(window as any).fbq("track", "Purchase", {
        value: value,
        currency: currency,
        contents: items,
      })
    }

    
  }

  // Track add to cart
  const trackAddToCart = (item: any, value: number) => {
    // Google Analytics
    if (config.googleAnalyticsId && typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", "add_to_cart", {
        currency: "INR",
        value: value,
        items: [item],
      })
    }

    // Facebook Pixel
    if (config.facebookPixelId && typeof window !== "undefined" && (window as any).fbq) {
      ;(window as any).fbq("track", "AddToCart", {
        content_name: item.name,
        content_ids: [item.id],
        content_type: "product",
        value: value,
        currency: "INR",
      })
    }

  
  }

  // Track form submissions
  const trackFormSubmit = (formName: string, formData?: Record<string, any>) => {
    // Google Analytics
    if (config.googleAnalyticsId && typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", "form_submit", {
        form_name: formName,
        ...formData,
      })
    }

    // Facebook Pixel
    if (config.facebookPixelId && typeof window !== "undefined" && (window as any).fbq) {
      ;(window as any).fbq("track", "Lead", {
        content_name: formName,
      })
    }

   
  }

  return (
    <AnalyticsContext.Provider
      value={{
        config,
        updateConfig,
        trackEvent,
        trackPageView,
        trackPurchase,
        trackAddToCart,
        trackFormSubmit,
        isConfigured,
      }}
    >
      {/* Google Analytics */}
      {config.googleAnalyticsId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${config.googleAnalyticsId}`}
            strategy="afterInteractive"
            onLoad={() => setScriptsLoaded((prev) => ({ ...prev, ga: true }))}
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${config.googleAnalyticsId}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </>
      )}

      {/* Facebook Pixel */}
      {config.facebookPixelId && (
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${config.facebookPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* Google Ads Conversion */}
      {config.googleAdsId && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${config.googleAdsId}`} strategy="afterInteractive" />
      )}

      {children}
    </AnalyticsContext.Provider>
  )
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext)
  if (context === undefined) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider")
  }
  return context
}
