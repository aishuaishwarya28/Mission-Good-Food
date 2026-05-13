
"use client"

import { useState } from "react"
import { useAnalytics } from "@/lib/analytics-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2, ExternalLink } from "lucide-react"

export default function AnalyticsPage() {
  const { config, updateConfig, isConfigured } = useAnalytics()
 
  const [saved, setSaved] = useState(false)
 
  const [activeTab, setActiveTab] = useState("google")

  const handleSave = (platform: string, value: string) => {
    updateConfig({ [platform]: value })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics & Tracking</h1>
        <p className="text-muted-foreground mt-2">Configure tracking pixels and analytics for your eCommerce store</p>
      </div>

      {saved && (
        <Alert className="bg-green-50 border-green-200">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">Configuration saved successfully!</AlertDescription>
        </Alert>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="google">Google Analytics</TabsTrigger>
          <TabsTrigger value="facebook">Facebook Pixel</TabsTrigger>
          <TabsTrigger value="googleads">Google Ads</TabsTrigger>
          <TabsTrigger value="linkedin">LinkedIn</TabsTrigger>
          <TabsTrigger value="twitter">Twitter</TabsTrigger>
        </TabsList>

        {/* Google Analytics */}
        <TabsContent value="google">
          <Card>
            <CardHeader>
              <CardTitle>Google Analytics 4</CardTitle>
              <CardDescription>Track website traffic, user behavior, and conversions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ga-id">Measurement ID</Label>
                <div className="flex gap-2">
                  <Input
                    id="ga-id"
                    placeholder="G-XXXXXXXXXX"
                    value={config.googleAnalyticsId}
                    onChange={(e) => updateConfig({ googleAnalyticsId: e.target.value })}
                  />
                  <Button onClick={() => handleSave("googleAnalyticsId", config.googleAnalyticsId)}>Save</Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Find your Measurement ID in Google Analytics → Admin → Data Streams
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <h4 className="font-medium">Setup Instructions</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>
                    Go to{" "}
                    <a
                      href="https://analytics.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Google Analytics
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>Create a new GA4 property or select an existing one</li>
                  <li>Go to Admin → Data Streams → Select your web stream</li>
                  <li>Copy the Measurement ID (starts with G-)</li>
                  <li>Paste it above and click Save</li>
                </ol>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <h4 className="font-medium">Events Being Tracked</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Page views (automatic)</li>
                  <li>Add to cart</li>
                  <li>Purchase / Checkout</li>
                  <li>Form submissions</li>
                  <li>Custom events</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Facebook Pixel */}
        <TabsContent value="facebook">
          <Card>
            <CardHeader>
              <CardTitle>Facebook Pixel</CardTitle>
              <CardDescription>Track conversions and optimize Facebook/Instagram ads</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fb-id">Pixel ID</Label>
                <div className="flex gap-2">
                  <Input
                    id="fb-id"
                    placeholder="1234567890123456"
                    value={config.facebookPixelId}
                    onChange={(e) => updateConfig({ facebookPixelId: e.target.value })}
                  />
                  <Button onClick={() => handleSave("facebookPixelId", config.facebookPixelId)}>Save</Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Find your Pixel ID in Meta Events Manager → Data Sources
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <h4 className="font-medium">Setup Instructions</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>
                    Go to{" "}
                    <a
                      href="https://business.facebook.com/events_manager"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Meta Events Manager
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>Select your Pixel or create a new one</li>
                  <li>Go to Settings → Copy the Pixel ID</li>
                  <li>Paste it above and click Save</li>
                </ol>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <h4 className="font-medium">Events Being Tracked</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>PageView (automatic)</li>
                  <li>AddToCart</li>
                  <li>Purchase</li>
                  <li>Lead (form submissions)</li>
                  <li>Custom events</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Google Ads */}
        <TabsContent value="googleads">
          <Card>
            <CardHeader>
              <CardTitle>Google Ads Conversion Tracking</CardTitle>
              <CardDescription>Track conversions from Google Ads campaigns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="gads-id">Conversion ID</Label>
                <div className="flex gap-2">
                  <Input
                    id="gads-id"
                    placeholder="AW-XXXXXXXXXX"
                    value={config.googleAdsId}
                    onChange={(e) => updateConfig({ googleAdsId: e.target.value })}
                  />
                  <Button onClick={() => handleSave("googleAdsId", config.googleAdsId)}>Save</Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Find your Conversion ID in Google Ads → Tools → Conversions
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <h4 className="font-medium">Setup Instructions</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>
                    Go to{" "}
                    <a
                      href="https://ads.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Google Ads
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>Click Tools & Settings → Conversions</li>
                  <li>Create a new conversion action or select existing</li>
                  <li>Copy the Conversion ID (starts with AW-)</li>
                  <li>Paste it above and click Save</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* LinkedIn */}
        <TabsContent value="linkedin">
          <Card>
            <CardHeader>
              <CardTitle>LinkedIn Insight Tag</CardTitle>
              <CardDescription>Track conversions from LinkedIn campaigns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="li-id">Partner ID</Label>
                <div className="flex gap-2">
                  <Input
                    id="li-id"
                    placeholder="1234567"
                    value={config.linkedInPartnerId}
                    onChange={(e) => updateConfig({ linkedInPartnerId: e.target.value })}
                  />
                  <Button onClick={() => handleSave("linkedInPartnerId", config.linkedInPartnerId)}>Save</Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Find your Partner ID in LinkedIn Campaign Manager → Account Assets → Insight Tag
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <h4 className="font-medium">Setup Instructions</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>
                    Go to{" "}
                    <a
                      href="https://www.linkedin.com/campaignmanager"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      LinkedIn Campaign Manager
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>Go to Account Assets → Insight Tag</li>
                  <li>Copy the Partner ID</li>
                  <li>Paste it above and click Save</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Twitter */}
        <TabsContent value="twitter">
          <Card>
            <CardHeader>
              <CardTitle>Twitter (X) Pixel</CardTitle>
              <CardDescription>Track conversions from Twitter/X ads</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tw-id">Pixel ID</Label>
                <div className="flex gap-2">
                  <Input
                    id="tw-id"
                    placeholder="o1234"
                    value={config.twitterPixelId}
                    onChange={(e) => updateConfig({ twitterPixelId: e.target.value })}
                  />
                  <Button onClick={() => handleSave("twitterPixelId", config.twitterPixelId)}>Save</Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Find your Pixel ID in Twitter Ads Manager → Tools → Events Manager
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <h4 className="font-medium">Setup Instructions</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>
                    Go to{" "}
                    <a
                      href="https://ads.twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Twitter Ads Manager
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                  <li>Go to Tools → Events Manager</li>
                  <li>Create or select a pixel</li>
                  <li>Copy the Pixel ID</li>
                  <li>Paste it above and click Save</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Testing Section */}
      <Card>
        <CardHeader>
          <CardTitle>Testing & Verification</CardTitle>
          <CardDescription>Verify your tracking is working correctly</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium">Browser Console</h4>
            <p className="text-sm text-muted-foreground">
              Open your browser's developer console (F12) to see tracking events logged with [v0] prefix
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">Platform-Specific Testing</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>
                <strong>Google Analytics:</strong> Use GA Debugger Chrome extension or Real-time reports
              </li>
              <li>
                <strong>Facebook Pixel:</strong> Use Meta Pixel Helper Chrome extension
              </li>
              <li>
                <strong>Google Ads:</strong> Check conversion tracking status in Google Ads dashboard
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
