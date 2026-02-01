import { Button } from "@/components/ui/button";
import { useCreateLead } from "@/hooks/use-leads";
import { cn } from "@/lib/utils";
import { Lock, ArrowRight, CheckCircle } from "lucide-react";

interface CheckoutButtonProps {
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
  children?: React.ReactNode;
  showGuarantee?: boolean;
}

export function CheckoutButton({ 
  className, 
  size = "lg", 
  children = "Get DailyFlow for £7.99",
  showGuarantee = true
}: CheckoutButtonProps) {
  const createLead = useCreateLead();
  const CHECKOUT_URL = "https://pay.hotmart.com/R103969226T";

  const handleCheckout = (e: React.MouseEvent) => {
    e.preventDefault();

    // 1. Fire Lead from Code
    // 2. Prepare GTM for IC (Ecommerce data)
    if (window.dataLayer) {
      window.dataLayer.push({
        'event': 'lead',
        'ecommerce': {
          'currency': 'GBP',
          'value': 7.99,
          'items': [{
            'item_name': 'DailyFlow Habit Tracker',
            'price': 7.99,
            'quantity': 1
          }]
        }
      });
    }

    // Optional: Track backend lead
    createLead.mutate({ source: 'checkout_button_click' });

    // 3. Handle Redirect Delay (250ms mandatory)
    setTimeout(() => {
      window.location.href = CHECKOUT_URL;
    }, 250);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Button
        size={size}
        onClick={handleCheckout}
        className={cn(
          "cta-shine bg-primary hover:bg-primary/90 text-white font-bold text-lg md:text-xl rounded-xl shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 w-full md:w-auto px-8 py-6",
          className
        )}
        data-event="initiate_checkout"
      >
        <span>{children}</span>
        <ArrowRight className="ml-2 w-5 h-5 md:w-6 md:h-6" />
      </Button>
      
      {showGuarantee && (
        <div className="flex items-center gap-4 text-xs md:text-sm text-muted-foreground font-medium">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Secure SSL Payment
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-primary" /> Instant Access
          </span>
        </div>
      )}
    </div>
  );
}

// Add typing for GTM
declare global {
  interface Window {
    dataLayer: any[];
  }
}
