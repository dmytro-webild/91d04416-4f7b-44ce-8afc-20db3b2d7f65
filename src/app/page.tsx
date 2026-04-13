"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Droplets, Leaf, Smile, Sparkles, Sun, Target } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="medium"
        background="circleGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Promise",
          id: "promise",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Book Now",
          id: "contact",
        },
      ]}
      brandName="CLIFTON COSMETICS"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Medical Precision. Natural Beauty."
      description="Dr-led non-surgical aesthetics in Clifton, Bristol. Combining clinical excellence with an artist's eye."
      buttons={[
        {
          text: "Explore Treatments",
          href: "#services",
        },
        {
          text: "Book Consultation",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/corporate-building-with-empty-room-chairs_23-2148727504.jpg"
      showDimOverlay={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/closeup-portrait-beautiful-smiling-brunette-model-dressed-summer-hipster-clothes-trendy-girl-posing-street-background-funny-positive-woman-having-fun_158538-16144.jpg",
          alt: "Happy client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-girl-dressed-plaid-blaizer-turtleneck-sweater-looking-thoughtful-outdoor_574295-2015.jpg",
          alt: "Happy client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-beautiful-brunette-girl-looking-happy-smiling-camera-outdoor-human-emotion-concept_574295-2802.jpg",
          alt: "Happy client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-beautiful-romantic-young-asian-woman-smiling-looking-happy-sitting-cozy_1258-199391.jpg",
          alt: "Happy client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-using-sign-language-converse-with-someone-outdoors_23-2148681029.jpg",
          alt: "Happy client 5",
        },
      ]}
      avatarText="Trusted by 500+ patients in Bristol"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          icon: Sparkles,
          title: "Anti-Wrinkle Injections",
          description: "Precise treatments to smooth expression lines.",
        },
        {
          icon: Droplets,
          title: "Dermal Fillers",
          description: "Volume enhancement for cheeks and contours.",
        },
        {
          icon: Smile,
          title: "Lip Enhancement",
          description: "Defining and contouring for natural lips.",
        },
        {
          icon: Sun,
          title: "Facial Rejuvenation",
          description: "Comprehensive anti-ageing protocols.",
        },
        {
          icon: Target,
          title: "Non-Surgical Facelift",
          description: "Lifting techniques without surgery.",
        },
        {
          icon: Leaf,
          title: "Skin Health",
          description: "Medical-grade skin texture improvement.",
        },
      ]}
      title="Our Treatments"
      description="Bespoke, medically-supervised aesthetic treatments designed to enhance your natural features."
    />
  </div>

  <div id="about" data-section="about">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "GMC Registered",
          description: "Full medical oversight on all care.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-collection-medicine-table_23-2148529763.jpg",
        },
        {
          id: "m2",
          value: "CQC",
          title: "Compliant",
          description: "Meeting the highest safety standards.",
          imageSrc: "http://img.b2bpic.net/free-vector/healthcare-health-medicine-hospital-laboratory-icon_53876-8043.jpg",
        },
        {
          id: "m3",
          value: "5★",
          title: "Rated",
          description: "Trusted by patients across Bristol.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-white-mask-pills_23-2148506699.jpg",
        },
      ]}
      title="Why Choose Us"
      description="Led by GMC-registered Dr James Hesford, we maintain the highest medical standards in Clifton."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Amazing Results",
          quote: "Extremely impressed with the service. Amazing work and natural results.",
          name: "Alexandra V.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/transgender-wearing-cool-jacket-medium-shot_23-2149105398.jpg",
        },
        {
          id: "t2",
          title: "Professional Care",
          quote: "I've had a few treatments and can't recommend them enough. Professional and friendly.",
          name: "Emily N.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-getting-lip-filler_23-2149313543.jpg",
        },
        {
          id: "t3",
          title: "Totally At Ease",
          quote: "I was nervous about Botox, but they explained everything perfectly. I felt totally at ease.",
          name: "Sarah M.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/patient-consulting-doctor_1170-2177.jpg",
        },
        {
          id: "t4",
          title: "Painless & Effective",
          quote: "Painless, effective, and professional. I would never go elsewhere for my aesthetic needs.",
          name: "Jessica T.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/redhead-female-supervisor-dressed-elegant-suit-grey-background_613910-1352.jpg",
        },
        {
          id: "t5",
          title: "Warm & Modern",
          quote: "The team treated me with so much care and warmth. They have a very modern vision.",
          name: "Elisabeta L.",
          role: "Patient",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-with-friends_23-2149152887.jpg",
        },
      ]}
      title="Patient Stories"
      description="Hear how we have helped our patients achieve their aesthetic goals with natural results."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "canvas-reveal",
      }}
      text="Ready for your transformation? Book a consultation with Dr James Hesford at The Body Centre, Clifton."
      buttons={[
        {
          text: "Call +44 (0)117 345 7890",
          href: "tel:+441173457890",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="CLIFTON COSMETICS"
      copyrightText="© 2026 Clifton Cosmetics. All treatments delivered by GMC-registered professionals."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
