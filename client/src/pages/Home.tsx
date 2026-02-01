import { useEffect } from "react";
import { CheckoutButton } from "@/components/CheckoutButton";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Check, Star, Zap, Monitor, LayoutGrid, ShieldCheck } from "lucide-react";

export default function Home() {
  // GTM Initialization
  useEffect(() => {
    // Basic PageView tracking
    if (window.dataLayer) {
      window.dataLayer.push({ event: 'page_view' });
    }
    
    // Load Wistia scripts dynamically if not present
    const script1 = document.createElement("script");
    script1.src = "https://fast.wistia.com/embed/medias/b2artvvu6f.jsonp";
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement("script");
    script2.src = "https://fast.wistia.com/assets/external/E-v1.js";
    script2.async = true;
    document.body.appendChild(script2);

    return () => {
      // Cleanup usually not needed for external global scripts on SPA, 
      // but good to keep in mind if navigating away
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-primary/20 selection:text-primary">
      
      {/* 1. HERO / VSL SECTION */}
      <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 lg:pt-24 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase mb-2">
              <Star className="w-4 h-4 fill-current" /> New Version 2.0
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold tracking-tight leading-[1.1] text-balance">
              Build <span className="text-primary underline decoration-4 underline-offset-4 decoration-primary/30">Unbreakable</span> Discipline
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              The all-in-one system designed to help you monitor, track, and master your daily habits.
            </p>
          </div>

          {/* WISTIA EMBED */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10 bg-black max-w-3xl mx-auto my-8 md:my-12">
            <div className="wistia_responsive_padding" style={{padding:'56.25% 0 0 0', position:'relative'}}>
              <div className="wistia_responsive_wrapper" style={{height:'100%', left:0, position:'absolute', top:0, width:'100%'}}>
                <div className="wistia_embed wistia_async_b2artvvu6f videoFoam=true" style={{height:'100%', position:'relative', width:'100%'}}>
                  <div className="wistia_swatch" style={{height:'100%', left:0, opacity:0, overflow:'hidden', position:'absolute', top:0, transition:'opacity 200ms', width:'100%'}}>
                    <img src="https://fast.wistia.com/embed/medias/b2artvvu6f/swatch" style={{filter:'blur(5px)', height:'100%', objectFit:'contain', width:'100%'}} alt="" aria-hidden="true" onLoad={(e) => (e.target as HTMLElement).parentElement!.style.opacity = '1'} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <CheckoutButton className="w-full md:w-auto min-w-[300px]" />
          </div>
        </div>
      </section>

      {/* 2. PRODUCT GALLERY */}
      <section className="py-16 bg-secondary/50 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Monitor, Change, and Be Motivated</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">See exactly what's inside. Visual tracking that makes consistency addictive.</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                <CarouselItem className="md:basis-2/3 lg:basis-1/2">
                  <div className="p-2">
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                      <img src="https://i.imgur.com/Lvz0YgW.png" alt="Dashboard View" className="w-full h-auto object-cover" />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-2/3 lg:basis-1/2">
                  <div className="p-2">
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                      <img src="https://i.imgur.com/NMSeeEj.png" alt="Tracking Calendar" className="w-full h-auto object-cover" />
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-2/3 lg:basis-1/2">
                  <div className="p-2">
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                      <img src="https://i.imgur.com/fC8VGfF.png" alt="Progress Stats" className="w-full h-auto object-cover" />
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </Carousel>
          </div>
        </div>
      </section>

      {/* 3. AUTHORITY SECTION */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                <ShieldCheck className="w-5 h-5" /> Proven Results
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-display leading-tight">
                A System Proven to Work
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Most habit trackers fail because they lack accountability and visual feedback. 
                DailyFlow is engineered to leverage psychological triggers that build momentum.
              </p>
              
              <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl border border-border">
                <div className="text-4xl font-bold text-primary">95%</div>
                <div className="text-sm font-medium leading-tight">
                  Consistency Rate<br/>among active members
                </div>
              </div>

              <CheckoutButton size="default" className="w-full md:w-auto" showGuarantee={false}>Start Building Habits</CheckoutButton>
            </div>
            
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl opacity-30 transform translate-x-10 translate-y-10"></div>
              <img 
                src="https://imgur.com/rZr4lXR.png" 
                alt="Consistency Graph" 
                className="relative z-10 w-full h-auto rounded-2xl shadow-2xl border border-border/50 bg-white" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURES SECTION */}
      <section className="py-16 bg-gray-50 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col-reverse md:flex-row items-center gap-12 max-w-6xl mx-auto">
            <div className="flex-1">
              <img 
                src="https://imgur.com/MESGGpO.png" 
                alt="Multi-device support" 
                className="w-full h-auto drop-shadow-2xl transform hover:scale-[1.02] transition-transform duration-500" 
              />
            </div>

            <div className="flex-1 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold font-display">
                Access on multiple devices
              </h2>
              <div className="space-y-6">
                {[
                  { title: "Instant email delivery", desc: "Get started immediately after purchase." },
                  { title: "Track habits 24/7", desc: "Always accessible from your phone or laptop." },
                  { title: "Universal Compatibility", desc: "Works seamlessly with Excel & Google Sheets." },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOCIAL PROOF (TESTIMONIALS) */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display">
              Reviews from our customers! 😊
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Ethan M.",
                quote: "Finally staying consistent! The visual feedback loop is exactly what my ADHD brain needed.",
                img: "https://i.imgur.com/LTnRs1q.png"
              },
              {
                name: "Jordan R.",
                quote: "The visuals really help. I can see my streaks building up and it makes me not want to break the chain.",
                img: "https://i.imgur.com/BKidlur.png"
              },
              {
                name: "Daniel S.",
                quote: "Exactly what I needed. Simple, effective, and no monthly subscription fees. Just pure utility.",
                img: "https://i.imgur.com/uWMQW8p.png"
              }
            ].map((review, i) => (
              <Card key={i} className="bg-white border-border/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8 space-y-6">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">"{review.quote}"</p>
                  <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                    <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                      <AvatarImage src={review.img} />
                      <AvatarFallback>{review.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-bold">{review.name}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Check className="w-3 h-3 text-primary" /> Verified User
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS (MASONRY) */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Real Results from Real Users</h2>
            <p className="text-muted-foreground">Join thousands of others building better habits.</p>
          </div>

          {/* Simple Masonry Layout using Columns */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 max-w-7xl mx-auto">
            {[
              "https://i.imgur.com/g0CNb2K.jpeg",
              "https://i.imgur.com/lljtVDi.jpeg",
              "https://i.imgur.com/N75NYfx.jpeg",
              "https://i.imgur.com/L02yoXd.jpeg",
              "https://i.imgur.com/LzqklM5.jpeg",
              "https://i.imgur.com/c1O2GCp.jpeg",
              "https://i.imgur.com/ocMGX2w.jpeg",
              "https://i.imgur.com/tw47ESl.jpeg",
              "https://i.imgur.com/bkairnX.jpeg",
              "https://i.imgur.com/J7FzXVu.jpeg",
              "https://i.imgur.com/ie1tOyP.jpeg"
            ].map((imgUrl, i) => (
              <div key={i} className="break-inside-avoid bg-white rounded-xl overflow-hidden shadow-sm border border-border/50 group">
                <div className="relative">
                  <img src={imgUrl} alt="User review" className="w-full h-auto" loading="lazy" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                    <div className="flex items-center gap-2">
                       <img src="https://i.imgur.com/rzXkCH7.png" alt="Verified" className="h-5 w-auto" />
                       <span className="text-white text-xs font-medium">Verified Purchase</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-16 md:py-24 max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {[
            {
              q: "Is this a one-time payment?",
              a: "Yes! You pay £7.99 once and get lifetime access to the DailyFlow system. No monthly subscriptions, ever."
            },
            {
              q: "Do I need special software?",
              a: "DailyFlow is compatible with Microsoft Excel and Google Sheets. You can use it on any device that supports these free apps."
            },
            {
              q: "Can I use it on my phone?",
              a: "Absolutely. The Google Sheets app works perfectly on iPhone and Android, allowing you to track habits on the go."
            },
            {
              q: "How is it delivered?",
              a: "You will receive an email immediately after purchase with your download link and setup instructions."
            }
          ].map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-border rounded-lg px-6 shadow-sm">
              <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary">{item.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base pb-6">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* 8. FOOTER / STICKY CTA */}
      <section className="py-24 bg-gray-900 text-white text-center">
        <div className="container mx-auto px-4 space-y-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold">Ready to master your day?</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join the 95% of members who finally found consistency.
          </p>
          <div className="flex justify-center">
             <CheckoutButton size="lg" className="text-xl px-12 py-8" />
          </div>
          <p className="text-sm text-gray-500 pt-12">
            © {new Date().getFullYear()} DailyFlow. All rights reserved.<br/>
            This site is not a part of the Facebook website or Facebook Inc.
          </p>
        </div>
      </section>

      {/* MOBILE STICKY CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-border shadow-[0_-5px_20px_rgba(0,0,0,0.1)] md:hidden z-50">
        <CheckoutButton className="w-full" size="default" showGuarantee={false}>
          Get DailyFlow - £7.99
        </CheckoutButton>
      </div>

    </div>
  );
}
