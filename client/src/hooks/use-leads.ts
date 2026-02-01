import { useMutation } from "@tanstack/react-query";
import { api, type InsertLead } from "@shared/routes";

// Hook to track leads/clicks
// Even though the checkout is external, we can fire this before redirecting
// or use it for other interactions
export function useCreateLead() {
  return useMutation({
    mutationFn: async (data: InsertLead) => {
      const res = await fetch(api.leads.create.path, {
        method: api.leads.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        // Silently fail for analytics tracking to not interrupt user flow
        console.error("Failed to track lead");
        return null;
      }
      
      return await res.json();
    },
  });
}
