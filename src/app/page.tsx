"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Award, Coffee, Globe, Heart, HelpCircle, Star, TrendingUp, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="medium"
      background="circleGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Apetito"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Reserve a Table",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="APETITO"
          description="Discover the art of exceptional coffee. From our hand-selected beans to expertly crafted espresso, every cup tells a story of passion and precision."
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "Explore Menu", href: "#products" },
            { text: "Visit Us", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          layoutOrder="default"
          imageSrc="http://img.b2bpic.net/free-photo/cafe-maker-heat-black-cup_1172-479.jpg"
          imageAlt="Artisan espresso with latte art"
          mediaAnimation="opacity"
          frameStyle="card"
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Crafted with" },
            { type: "image", src: "http://img.b2bpic.net/free-photo/vintage-light-lamp_1203-2834.jpg", alt: "Premium café interior" },
            { type: "text", content: "passion, served with pride" }
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Learn Our Story", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <FeatureCardOne
          title="Our Signature Collection"
          description="Each blend is thoughtfully roasted and prepared to bring out the finest flavors and aromas in every sip."
          tag="Premium Selection"
          tagIcon={Coffee}
          tagAnimation="slide-up"
          features={[
            {
              title: "Single Origin Espresso",              description: "Sourced from award-winning farms in Ethiopia and Colombia, delivering bold and complex notes",              imageSrc: "http://img.b2bpic.net/free-photo/cup-coffee-with-spoon-near-box-sugar-cinnamon-sticks_23-2148180195.jpg",              imageAlt: "Single origin espresso beans",              button: { text: "Add to Cart", href: "#" }
            },
            {
              title: "Pour Over Excellence",              description: "Hand-crafted brewing method that highlights the delicate nuances of our specialty beans",              imageSrc: "http://img.b2bpic.net/free-photo/view-process-making-pressed-coffee_23-2149709915.jpg",              imageAlt: "Pour over coffee setup",              button: { text: "Learn Method", href: "#" }
            },
            {
              title: "Artisan Cappuccino",              description: "Creamy microfoam and perfectly extracted espresso create the ultimate coffee experience",              imageSrc: "http://img.b2bpic.net/free-photo/delicious-coffee-with-milk_23-2147985001.jpg",              imageAlt: "Cappuccino with latte art",              button: { text: "Order Now", href: "#" }
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Why Choose Apetito"
          description="Trusted by coffee enthusiasts and celebrated for our commitment to excellence"
          tag="By the Numbers"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",              value: "15",              title: "Years",              description: "Of crafting exceptional coffee experiences",              icon: Award
            },
            {
              id: "2",              value: "8K",              title: "Members",              description: "In our passionate coffee community",              icon: Users
            },
            {
              id: "3",              value: "100%",              title: "Satisfaction",              description: "Guaranteed on every order",              icon: Heart
            },
            {
              id: "4",              value: "25",              title: "Blends",              description: "Sourced from 12 countries worldwide",              icon: Globe
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Loved by Coffee Aficionados"
          description="Hear from our customers about their Apetito experience"
          tag="Customer Stories"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              title: "The Best Espresso in the City",              quote: "Apetito has become my daily ritual. The consistency and quality of their espresso is unmatched. Every barista knows exactly how to craft my perfect cup.",              name: "Marco Benedetti",              role: "Coffee Sommelier",              imageSrc: "http://img.b2bpic.net/free-photo/talk-coffee-break_1098-16160.jpg",              imageAlt: "Marco Benedetti"
            },
            {
              id: "2",              title: "A Sanctuary for Coffee Lovers",              quote: "The ambiance is warm and inviting, the coffee is exceptional, and the team genuinely cares. It's more than a café, it's a community.",              name: "Sarah Mitchell",              role: "Marketing Director",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-relaxed-serious-woman-leaning-wall_1262-1750.jpg",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "3",              title: "Artistry in Every Cup",              quote: "I've visited coffee shops across three continents. Apetito's attention to detail and passion for the craft is truly exceptional. Highly recommended.",              name: "James Chen",              role: "Travel Blogger",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-modern-male_23-2148514900.jpg",              imageAlt: "James Chen"
            },
            {
              id: "4",              title: "My Morning Essential",              quote: "The baristas here are true artists. They remember my order, recommend new blends, and make me feel valued every single visit.",              name: "Emma Rodriguez",              role: "Graphic Designer",              imageSrc: "http://img.b2bpic.net/free-photo/business-woman-banner-concept-with-copy-space_23-2149601533.jpg",              imageAlt: "Emma Rodriguez"
            },
            {
              id: "5",              title: "Excellence in Every Detail",              quote: "From the sourcing of beans to the final presentation, everything about Apetito speaks to their commitment to quality. Truly outstanding.",              name: "David Thompson",              role: "Food Critic",              imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1676.jpg",              imageAlt: "David Thompson"
            },
            {
              id: "6",              title: "A Coffee Experience Like No Other",              quote: "Apetito isn't just serving coffee, they're sharing their passion. The education and care they put into each drink is remarkable.",              name: "Lisa Anderson",              role: "Wellness Coach",              imageSrc: "http://img.b2bpic.net/free-photo/pretty-smiling-business-woman-standing-window_1262-1069.jpg",              imageAlt: "Lisa Anderson"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about Apetito and our premium coffee offerings"
          tag="Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "What makes Apetito coffee special?",              content: "Our coffee is special because we meticulously source beans from award-winning farms, roast in small batches to preserve flavor complexity, and train our baristas to perfection. Every cup reflects our unwavering commitment to excellence."
            },
            {
              id: "2",              title: "Do you offer single-origin coffee?",              content: "Yes! We source single-origin beans from Ethiopia, Colombia, Kenya, and Indonesia. Each origin offers unique flavor profiles. Our baristas are happy to recommend the perfect blend for your preferences."
            },
            {
              id: "3",              title: "Can I order coffee online?",              content: "Absolutely. Visit our online store to browse our signature blends, single-origins, and equipment. We ship fresh-roasted beans within 48 hours of order to ensure maximum flavor."
            },
            {
              id: "4",              title: "Do you offer customization options?",              content: "Yes, we customize everything! From grind size to roast level, we work with you to create your perfect cup. Our team also offers personalized brewing consultations."
            },
            {
              id: "5",              title: "What are your operating hours?",              content: "We're open Monday-Friday from 7 AM to 7 PM, Saturday 8 AM to 6 PM, and Sunday 9 AM to 5 PM. Visit us for a fresh espresso or cozy afternoon with friends."
            },
            {
              id: "6",              title: "Do you offer a loyalty program?",              content: "Yes! Our Apetito Rewards program offers points on every purchase, exclusive member blends, early access to new releases, and special birthday perks."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/vintage-light-lamp_1203-2834.jpg"
          imageAlt="Apetito café interior"
          mediaAnimation="opacity"
          mediaPosition="left"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Apetito"
          columns={[
            {
              title: "Menu",              items: [
                { label: "Espresso Drinks", href: "#products" },
                { label: "Single Origins", href: "#products" },
                { label: "Brewing Guides", href: "#" },
                { label: "Coffee Blends", href: "#products" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Story", href: "#about" },
                { label: "Sustainability", href: "#" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Visit Us", href: "#" },
                { label: "Contact", href: "#contact" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Newsletter", href: "#" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "FAQ", href: "#faq" },
                { label: "Shipping", href: "#" },
                { label: "Returns", href: "#" },
                { label: "Help", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 Apetito | Premium Artisan Coffee"
        />
      </div>
    </ThemeProvider>
  );
}
