"use client"

import * as React from "react"
import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Link, 
  Quote, 
  Code, 
  Undo, 
  Redo, 
  AlignLeft 
} from "lucide-react"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  minHeight?: string
}

const RichTextEditor = React.forwardRef<HTMLDivElement, RichTextEditorProps>(
  ({ value, onChange, placeholder = "Start typing...", className, minHeight = "120px" }, ref) => {
    const editorRef = useRef<HTMLDivElement>(null)
    const [isFocused, setIsFocused] = useState(false)

    useEffect(() => {
      if (editorRef.current && editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value || "<p><br></p>" // Ensure default <p> block
      }
    }, [value])

    const handleInput = () => {
      if (editorRef.current) {
        const content = editorRef.current.innerHTML
      
        onChange(content)
      }
    }

    const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
      event.preventDefault();
      const text = event.clipboardData.getData('text/plain');
      const selection = window.getSelection();
      if (!selection || !editorRef.current) return;

      const range = selection.getRangeAt(0);
      range.deleteContents(); // Remove selected content before paste

      const textNode = document.createTextNode(text);
      range.insertNode(textNode);

      // Move cursor to end of inserted content
      range.setStartAfter(textNode);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);

      handleInput();
    };

    const executeCommand = (command: string, value?: string) => {
      const selection = window.getSelection()
      const range = selection?.rangeCount ? selection.getRangeAt(0) : null
   

      if (!range || !selection) {
        console.warn("No valid selection or range")
        editorRef.current?.focus()
        return
      }

      let success = false
      if (command === "insertOrderedList") {
        if (range.collapsed) {
          const ol = document.createElement("ol")
          ol.setAttribute("style", "list-style-type: decimal;")
          ol.innerHTML = "<li><br></li>"
          range.deleteContents()
          range.insertNode(ol)
          success = true
        } else {
          const fragment = range.cloneContents()
          const text = fragment.textContent || ""
          const lines = text.split("\n").filter(line => line.trim() !== "")
        
          if (lines.length > 0) {
            const ol = document.createElement("ol")
            ol.setAttribute("style", "list-style-type: decimal;")
            lines.forEach(line => {
              const li = document.createElement("li")
              li.textContent = line.trim()
              ol.appendChild(li)
            })
            range.deleteContents()
            range.insertNode(ol)
            success = true
          }
        }
      } else if (command === "insertUnorderedList") {
        if (range.collapsed) {
          const ul = document.createElement("ul")
          ul.innerHTML = "<li><br></li>"
          range.deleteContents()
          range.insertNode(ul)
          success = true
        } else {
          const fragment = range.cloneContents()
          const lines = fragment.textContent?.split("\n").filter(line => line.trim() !== "") || []
          if (lines.length > 0) {
            const ul = document.createElement("ul")
            lines.forEach(line => {
              const li = document.createElement("li")
              li.textContent = line.trim()
              ul.appendChild(li)
            })
            range.deleteContents()
            range.insertNode(ul)
            success = true
          }
        }
      } else if (command === "formatBlock") {
        const blockType = value || "p"
        if (range.collapsed) {
          const block = document.createElement(blockType)
          block.innerHTML = "<br>"
          range.deleteContents()
          range.insertNode(block)
          success = true
        } else {
          const fragment = range.extractContents()
          const block = document.createElement(blockType)
          block.appendChild(fragment)
          range.deleteContents()
          range.insertNode(block)
          success = true
        }
      } else if (command === "bold" || command === "italic" || command === "underline") {
        success = document.execCommand(command, false, value)
      } else if (command === "undo" || command === "redo") {
        success = document.execCommand(command, false, value)
      }

    

      editorRef.current?.focus()
      if (range && selection) {
        try {
          selection.removeAllRanges()
          selection.addRange(range)
          // Force reflow to ensure styling renders
          editorRef.current.style.display = "none"
          editorRef.current.offsetHeight // Trigger reflow
          editorRef.current.style.display = ""
        } catch (e) {
          console.error("Error restoring selection:", e)
          editorRef.current?.focus()
        }
      }

      if (success || command === "formatBlock" || command === "insertOrderedList" || command === "insertUnorderedList") {
        handleInput()
      }
    }

    const insertLink = () => {
      const url = prompt("Enter URL:")
      if (url) {
        executeCommand("createLink", url)
      }
    }

    const toolbarButtons = [
      { icon: Bold, command: "bold", title: "Bold" },
      { icon: Italic, command: "italic", title: "Italic" },
      { icon: Underline, command: "underline", title: "Underline" },
      { icon: List, command: "insertUnorderedList", title: "Bullet List" },
      { icon: ListOrdered, command: "insertOrderedList", title: "Numbered List" },
      { icon: AlignLeft, command: "formatBlock", value: "p", title: "Paragraph" },
      { icon: Quote, command: "formatBlock", value: "blockquote", title: "Quote" },
      { icon: Code, command: "formatBlock", value: "pre", title: "Code Block" },
      { icon: Link, command: "custom", action: insertLink, title: "Insert Link" },
      { icon: Undo, command: "undo", title: "Undo" },
      { icon: Redo, command: "redo", title: "Redo" },
    ]

    return (
      <div className={cn("border rounded-md", isFocused && "ring-2 ring-ring ring-offset-2", className)}>
        {/* Toolbar */}
        <div className="flex flex-wrap gap-1 p-2 border-b bg-gray-50">
          {toolbarButtons.map((button, index) => (
            <Button
              key={index}
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => {
                if (button.action) {
                  button.action()
                } else {
                  executeCommand(button.command, button.value)
                }
              }}
              title={button.title}
            >
              {button.icon ? <button.icon className="h-4 w-4" /> : null}
            </Button>
          ))}
        </div>

        {/* Editor */}
        <div
          ref={editorRef}
          contentEditable
          className={cn(
            "w-full px-3 py-2 text-base bg-background focus:outline-none md:text-sm",
            "prose prose-sm max-w-none",
          )}
          style={{ minHeight, direction: "ltr", unicodeBidi: "normal" }}
          onInput={handleInput}
          onPaste={handlePaste} // Handle paste as plain text
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          suppressContentEditableWarning={true}
          data-placeholder={placeholder}
        />

        <style jsx>{`
          [contenteditable]:empty:before {
            content: attr(data-placeholder);
            color: #9ca3af;
            pointer-events: none;
          }
          
          .prose blockquote {
            border-left: 4px solid #e5e7eb;
            padding-left: 1rem;
            margin: 1rem 0;
            font-style: italic;
            color: #6b7280;
          }
          
          .prose pre {
            background-color: #f3f4f6;
            padding: 0.75rem;
            border-radius: 0.375rem;
            font-family: 'Courier New', monospace;
            font-size: 0.875rem;
            overflow-x: auto;
          }
          
          .prose ul, .prose ol {
            padding-left: 1.5rem;
            list-style-position: inside;
            margin: 0;
            text-indent: -1.2em;
          }
          
          .prose ol li {
            padding-left: 1.2em;
          }
          
          .prose a {
            color: #3b82f6;
            text-decoration: underline;
          }
        `}</style>
      </div>
    )
  },
)

RichTextEditor.displayName = "RichTextEditor"

export { RichTextEditor } 