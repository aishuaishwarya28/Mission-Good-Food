"use client"

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// Fix for "React is not defined" in dynamic import
const MarkdownEditorLite = dynamic(
  () => import("react-markdown-editor-lite").then((mod) => {
    // Important workaround for legacy libs
    (window as any).React = React;
    return mod.default;
  }),
  {
    ssr: false,
    loading: () => (
      <div className="w-full">
        <Skeleton className="h-[300px] w-full rounded-md" />
      </div>
    ),
  }
);

const ReactMarkdown = dynamic(
  () => import("react-markdown"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full">
        <Skeleton className="h-[300px] w-full rounded-md" />
      </div>
    ),
  }
);

import "react-markdown-editor-lite/lib/index.css";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: number;
  placeholder?: string;
}

export default function MarkdownEditor({
  value,
  onChange,
  height = 300,
  placeholder = "Write your content here...",
}: MarkdownEditorProps) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [editorValue, setEditorValue] = useState(value);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setEditorValue(value);
  }, [value]);

  const handleEditorChange = ({ text }: { text: string }) => {
    setEditorValue(text);
    onChange(text);
  };

  if (!mounted) {
    return (
      <div className="w-full">
        <Skeleton className="h-[300px] w-full rounded-md" />
      </div>
    );
  }

  return (
    <Card className="overflow-hidden border">
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "write" | "preview")}
      >
        <TabsList className="w-full border-b rounded-none bg-muted/50 grid grid-cols-2">
          <TabsTrigger value="write">Write</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="write" className="mt-0 p-0">
          <div className="flex flex-col md:flex-row">
            <div className={`w-full ${activeTab === "write" ? "md:w-1/2" : "w-full"}`}>
              <MarkdownEditorLite
                value={editorValue}
                style={{ height: `${height}px` }}
                onChange={handleEditorChange}
                placeholder={placeholder}
                renderHTML={(text) => text}
                onImageUpload={(file: any) => {
                  return new Promise((resolve) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result as string);
                    reader.readAsDataURL(file);
                  });
                }}
                config={{
                  view: { menu: true, md: true, html: false },
                  canView: { menu: true, md: true, html: false, fullScreen: true },
                  syncScrollMode: ["rightFollowLeft"],
                  markdownClass: "markdown-body",
                  htmlClass: "custom-html-style",
                  imageAccept: ".jpg,.jpeg,.png,.gif",
                }}
              />
            </div>

            <div className="hidden md:block md:w-1/2 p-4 border-l bg-white">
              <h3 className="text-sm font-medium mb-2 text-gray-700">Live Preview</h3>
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown>{editorValue || "*Nothing to preview yet...*"}</ReactMarkdown>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="mt-0 p-6 prose prose-sm max-w-none bg-white">
          <ReactMarkdown>{editorValue || "*Nothing to preview yet...*"}</ReactMarkdown>
        </TabsContent>
      </Tabs>
    </Card>
  );
}