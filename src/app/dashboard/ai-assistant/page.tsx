"use client"

import { AIAssistant } from "@/components/ai/ai-assistant"
import { DashboardHeader } from "@/components/layout/dashboard-header"

export default function AIAssistantPage() {
  return (
    <div className="p-6 h-full">
      <DashboardHeader
        title="AI Assistant"
        description="Your intelligent real estate co-pilot"
      />
      <AIAssistant />
    </div>
  )
}
