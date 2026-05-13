"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Search, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

// Define GatedCommunityDocument to match API response
interface GatedCommunityDocument {
  id: string
  name: string
  area: string
  pincode: string
}

interface CommunitySelectorProps {
  selectedCommunity: GatedCommunityDocument | null
  onSelect: (community: GatedCommunityDocument) => void
  error?: string
}

export function CommunitySelector({ selectedCommunity, onSelect, error }: CommunitySelectorProps) {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [gatedCommunities, setGatedCommunities] = useState<GatedCommunityDocument[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [fetchError, setFetchError] = useState<string | null>(null)

  // Fetch gated communities from API when component mounts
  useEffect(() => {
    const fetchCommunities = async () => {
      setIsLoading(true)
      try {
        const response = await fetch("/api/records")
        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.details || "Failed to fetch gated communities")
        }
        const data = await response.json()
        setGatedCommunities(data.records || [])
      } catch (error: any) {
        console.error("Error fetching gated communities:", error)
        setFetchError(error.message || "Unable to load communities. Please try again later.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchCommunities()
  }, [])

  const filteredCommunities = gatedCommunities.filter(
    (community) =>
      community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.area.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleSelect = (community: GatedCommunityDocument) => {
    onSelect(community)
    setOpen(false)
    setSearchQuery("")
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        className={cn(
          "w-full justify-start text-left font-normal h-auto min-h-[2.5rem] py-2",
          !selectedCommunity && "text-muted-foreground",
          error && "border-destructive",
        )}
      >
        <MapPin className="mr-2 h-4 w-4 shrink-0" />
        <span className="flex-1 truncate">
          {selectedCommunity ? (
            <span className="block">
              <span className="font-medium">{selectedCommunity.name}</span>
              <span className="text-xs text-muted-foreground block">{selectedCommunity.area}</span>
            </span>
          ) : (
            "Select your gated community"
          )}
        </span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md max-h-[85vh] p-0 gap-0">
          <DialogHeader className="px-4 pt-4 pb-2">
            <DialogTitle>Select Gated Community</DialogTitle>
          </DialogHeader>

          {/* Search Input */}
          <div className="px-4 pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Communities List */}
          <div className="overflow-y-auto max-h-[60vh] px-2">
            {isLoading ? (
              <div className="py-8 text-center text-sm text-muted-foreground">Loading communities...</div>
            ) : fetchError ? (
              <div className="py-8 text-center text-sm text-destructive">{fetchError}</div>
            ) : filteredCommunities.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">No communities found</div>
            ) : (
              <div className="space-y-1 pb-4">
                {filteredCommunities.map((community) => (
                  <button
                    key={community.id}
                    type="button"
                    onClick={() => handleSelect(community)}
                    className={cn(
                      "w-full text-left px-3 py-3 rounded-lg hover:bg-accent transition-colors",
                      selectedCommunity?.id === community.id && "bg-accent",
                    )}
                  >
                    <div className="font-medium text-sm leading-tight mb-1">{community.name}</div>
                    <div className="text-xs text-muted-foreground leading-tight">
                      {community.area} • Pincode: {community.pincode}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}