"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Phone,
  Bell,
  Wifi,
  Users,
  BarChart3,
  Lock,
  Check,
  X,
  Play,
  Download,
  Menu,
  Mail,
  MapPin,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  Zap,
  Shield,
  Database,
  MessageSquare,
  TrendingUp,
  Calendar,
  Target,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setMobileMenuOpen(false);
  };

  const testimonials = [
    {
      quote:
        "We tried Salesforce, HubSpot, and Pipedrive. They all required too much data entry. Simplylead works the way we actually sell - from our phones.",
      author: "Priya Sharma",
      role: "Founder, TechStart Solutions",
      company: "B2B SaaS",
    },
    {
      quote:
        "The SIM-based calling changed everything. Now every sales call is automatically logged with context. No more manual data entry at end of day.",
      author: "Rajesh Kumar",
      role: "Sales Director, CloudEdge",
      company: "Enterprise Software",
    },
    {
      quote:
        "Our team was stuck between WhatsApp and Excel. Simplylead gave us a real CRM without the complexity. Setup took 10 minutes.",
      author: "Anita Desai",
      role: "CEO, GrowthHub Marketing",
      company: "Marketing Agency",
    },
    {
      quote:
        "Working offline was crucial for our field sales team. Simplylead syncs perfectly when we're back online. Game changer.",
      author: "Vikram Patel",
      role: "VP Sales, RetailConnect",
      company: "Distribution",
    },
    {
      quote:
        "The reminders actually work because they're tied to my calls. I never miss a follow-up anymore. My close rate doubled.",
      author: "Meera Singh",
      role: "Independent Consultant",
      company: "Solo Seller",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <Image
                src="/logo_no_bg.png"
                alt="Simplylead CRM"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="text-2xl font-bold" style={{ color: "#022334" }}>
                Simplylead
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("features")}
                className="text-gray-700 hover:text-[#022334] transition-colors font-medium"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="text-gray-700 hover:text-[#022334] transition-colors font-medium"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-gray-700 hover:text-[#022334] transition-colors font-medium"
              >
                Pricing
              </button>
              <Button
                style={{ backgroundColor: "#022334", color: "#ADFF6C" }}
                className="hover:opacity-90 transition-opacity rounded-full"
              >
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-6 w-6" style={{ color: "#022334" }} />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection("features")}
                className="block w-full text-left py-2 text-gray-700"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="block w-full text-left py-2 text-gray-700"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="block w-full text-left py-2 text-gray-700"
              >
                Pricing
              </button>
              <Button
                style={{ backgroundColor: "#022334", color: "#ADFF6C" }}
                className="w-full hover:opacity-90 transition-opacity"
              >
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Asymmetric Design */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-white via-[#f8fef5] to-white">
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#ADFF6C]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#022334]/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-6">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border-2 border-[#ADFF6C]/30 bg-white/50 backdrop-blur-sm">
                <Sparkles className="h-4 w-4" style={{ color: "#ADFF6C" }} />
                <span
                  className="text-sm font-semibold"
                  style={{ color: "#022334" }}
                >
                  No signup. No complexity. Just calls.
                </span>
              </div>

              <h1
                className="text-5xl md:text-7xl font-bold leading-tight"
                style={{ color: "#022334" }}
              >
                Your CRM lives
                <span className="relative inline-block ml-4">
                  <span className="relative z-10">inside</span>
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-[#ADFF6C]/30 -rotate-1"></span>
                </span>
                <br />
                your calls
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-xl">
                SIM-based calling. Smart reminders. Offline-first. The mobile
                CRM that actually works like you sell.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  style={{ backgroundColor: "#022334", color: "#ADFF6C" }}
                  className="text-lg px-8 py-7 hover:opacity-90 transition-all rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Start Free Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                {/* <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-7 border-2 rounded-full"
                  style={{ borderColor: "#022334", color: "#022334" }}
                >
                  <Play className="mr-2 h-5 w-5" />
                  60s demo
                </Button> */}
              </div>

              <div className="flex items-center space-x-6 pt-8">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-[#ADFF6C] flex items-center justify-center border-2 border-white">
                    <Phone className="h-5 w-5" style={{ color: "#022334" }} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#022334] flex items-center justify-center border-2 border-white">
                    <Users className="h-5 w-5" style={{ color: "#ADFF6C" }} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#ADFF6C] flex items-center justify-center border-2 border-white">
                    <Bell className="h-5 w-5" style={{ color: "#022334" }} />
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Join 10,000+ sellers who've ditched their desktop CRM
                </p>
              </div>
            </div>

            <div className="relative lg:ml-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ADFF6C]/20 to-[#022334]/10 rounded-[3rem] transform rotate-6 scale-105"></div>
              <div className="relative h-[600px] flex items-center justify-center transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/WhatsApp Image 2025-11-28 at 1.42.07 PM.jpeg"
                  alt="Simplylead CRM App"
                  width={300}
                  height={600}
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-20"
            preserveAspectRatio="none"
          >
            <path
              fill="#ffffff"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Pain Points - Chat bubble style */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "#022334" }}
            >
              Selling from your phone?
              <br />
              <span className="text-red-500">
                Then you're not really using a CRM.
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Here's what's actually happening...
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                text: "Your CRM lives on desktop",
                sub: "You make calls, then manually log them later. Half the context is lost.",
              },
              {
                text: "Reminders don't actually remind you",
                sub: "Pop-ups and emails get ignored. You still miss follow-ups.",
              },
              {
                text: "Setup takes weeks",
                sub: "Complex fields, pipelines, and integrations before you can make a single call.",
              },
              {
                text: "No internet = no work",
                sub: "Spotty connection means you can't access leads or update data.",
              },
              {
                text: "Switching between apps kills momentum",
                sub: "Phone dialer, CRM app, WhatsApp, notes. Your workflow is fragmented.",
              },
              {
                text: "It's built for managers, not sellers",
                sub: "Dashboards and reports, but actually making calls feels like an afterthought.",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-2xl transform hover:scale-105 transition-transform">
                  <div className="flex items-start space-x-4">
                    <X className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900">
                        {item.text}
                      </h3>
                      <p className="text-gray-600 text-sm">{item.sub}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-3xl p-8">
              <p className="text-2xl font-bold text-gray-900 leading-relaxed">
                So you end up with notes in WhatsApp, leads in your phone
                contacts, and follow-ups in your head.
                <br />
                <span className="text-red-600">
                  That's not a CRM. That's chaos.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution - Conversational Layout */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#f8fef5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block">
              <div className="relative">
                <h2
                  className="text-4xl md:text-6xl font-bold mb-6"
                  style={{ color: "#022334" }}
                >
                  Meet the CRM that lives
                  <br />
                  inside your calls
                </h2>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#ADFF6C] via-[#022334] to-[#ADFF6C] rounded-full"></div>
              </div>
            </div>
            <p className="text-xl text-gray-600 mt-8 max-w-3xl mx-auto leading-relaxed">
              We started with one belief:{" "}
              <span className="font-bold" style={{ color: "#022334" }}>
                if your CRM doesn't make calling easier, it's working against
                you.
              </span>
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: Phone,
                title: "SIM-Integrated Calling",
                desc: "Call through your phone's native dialer. Every call is automatically logged with duration, time, and lead context. Zero manual entry.",
                color: "#ADFF6C",
              },
              {
                icon: Bell,
                title: "Contextual Reminders",
                desc: "Reminders that show up when you're actually ready to call - with full lead history, last conversation notes, and one-tap dialing.",
                color: "#022334",
              },
              {
                icon: Wifi,
                title: "Offline-First",
                desc: "Work without internet. Add leads, update deals, set reminders. Everything syncs automatically when you're back online.",
                color: "#ADFF6C",
              },
            ].map((feature, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform"></div>
                <div className="relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-[#ADFF6C]/50">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transform -rotate-6 group-hover:rotate-0 transition-transform"
                    style={{ backgroundColor: feature.color }}
                  >
                    <feature.icon
                      className="h-8 w-8"
                      style={{
                        color:
                          feature.color === "#ADFF6C" ? "#022334" : "#ADFF6C",
                      }}
                    />
                  </div>
                  <h3
                    className="text-2xl font-bold mb-4"
                    style={{ color: "#022334" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Bento Grid Style */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4"
            style={{ color: "#022334" }}
          >
            Everything you need.
            <br />
            Nothing you don't.
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            Six features. Zero complexity.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Phone,
                label: "A",
                title: "Native SIM Calling",
                desc: "Uses your phone's default dialer and carrier minutes. No internet calling, no extra costs.",
                detail:
                  "Tap to call from the lead card. Simplylead detects the call, logs duration automatically.",
              },
              {
                icon: Bell,
                label: "B",
                title: "Smart Follow-Up",
                desc: "Set reminders by date/time. Get notifications with the lead's full context and a Call Now button.",
                detail:
                  "Not just a calendar alert. Your CRM tapping you on the shoulder with context.",
              },
              {
                icon: Wifi,
                label: "C",
                title: "True Offline Mode",
                desc: "Add leads, update stages, log calls - all without internet. Changes sync seamlessly.",
                detail:
                  "Field sales, basement meetings, rural areas. Your CRM works everywhere.",
              },
              {
                icon: BarChart3,
                label: "D",
                title: "Auto Analytics",
                desc: "No manual tracking. Calls, durations, pipeline velocity - all calculated automatically.",
                detail:
                  "See which leads are hot, who you haven't called, your close rate by stage.",
              },
              {
                icon: Users,
                label: "E",
                title: "Zero-Friction Capture",
                desc: "Name and phone number. That's it to get started. Add details later if you want.",
                detail:
                  "Met someone at an event? Add them in 5 seconds. Set a reminder. Done.",
              },
              {
                icon: Target,
                label: "F",
                title: "Custom Pipeline",
                desc: "Start with defaults (New, In Progress, Hot, Closed). Customize to match your process.",
                detail:
                  "B2B enterprise? Add Proposal Sent. Quick sales? Keep it simple with 3 stages.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#ADFF6C]/5 to-[#022334]/5 rounded-2xl transform group-hover:scale-105 transition-transform"></div>
                <div className="relative bg-white p-6 rounded-2xl border-2 border-gray-200 hover:border-[#ADFF6C] transition-all h-full">
                  <div className="flex items-start space-x-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: idx % 2 === 0 ? "#ADFF6C" : "#022334",
                      }}
                    >
                      <feature.icon
                        className="h-6 w-6"
                        style={{ color: idx % 2 === 0 ? "#022334" : "#ADFF6C" }}
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-400 mb-1">
                        {feature.label}
                      </div>
                      <h3
                        className="text-xl font-bold"
                        style={{ color: "#022334" }}
                      >
                        {feature.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3 leading-relaxed">
                    {feature.desc}
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {feature.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Timeline Style */}
      <section
        id="how-it-works"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#f8fef5]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "#022334" }}
            >
              Start in under 60 seconds
            </h2>
            <p className="text-xl text-gray-600">
              No signup. No credit card. No tutorial videos.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ADFF6C] to-[#022334] transform md:-translate-x-1/2"></div>

            <div className="space-y-16">
              {[
                {
                  num: "1",
                  title: "Download & Open",
                  desc: "Install Simplylead from Play Store or App Store. Open it. That's it - you're in. No account creation, no email verification.",
                },
                {
                  num: "2",
                  title: "Add Your First Lead",
                  desc: "Tap the + button. Enter name and phone number. Optional: add company, deal amount, notes. Hit save.",
                },
                {
                  num: "3",
                  title: "Make a Call",
                  desc: "Tap the call button on the lead card. Your phone dialer opens. Make the call. Simplylead logs it automatically with timestamp and duration.",
                },
                {
                  num: "4",
                  title: "Set a Reminder",
                  desc: "After the call, set a follow-up reminder. Choose date and time. Done. You'll get a notification with full context when it's time to call back.",
                },
              ].map((step, idx) => (
                <div
                  key={idx}
                  className={`relative flex items-start ${
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`flex-1 ${
                      idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                    }`}
                  >
                    <div
                      className={`bg-white p-8 rounded-3xl shadow-lg border-2 border-gray-100 transform hover:scale-105 transition-transform ${
                        idx % 2 === 0 ? "ml-16 md:ml-0" : "ml-16"
                      }`}
                    >
                      <h3
                        className="text-2xl font-bold mb-3"
                        style={{ color: "#022334" }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                  <div
                    className="absolute left-0 md:left-1/2 w-16 h-16 md:transform md:-translate-x-1/2 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg z-10"
                    style={{ backgroundColor: "#ADFF6C", color: "#022334" }}
                  >
                    {step.num}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-[#ADFF6C] inline-block">
              <p
                className="text-xl font-bold mb-6"
                style={{ color: "#022334" }}
              >
                That's the entire workflow.
              </p>
              <p className="text-gray-600 mb-6">
                Add lead → Call → Remind → Repeat
              </p>
              <Button
                size="lg"
                style={{ backgroundColor: "#022334", color: "#ADFF6C" }}
                className="text-lg px-10 py-6 hover:opacity-90 transition-opacity rounded-full shadow-lg"
              >
                Try It Now - No Signup Needed
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Speech Bubble Style */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4"
            style={{ color: "#022334" }}
          >
            Trusted by sellers who actually sell
          </h2>
          <p className="text-xl text-center text-gray-600 mb-16">
            From solo consultants to growing teams
          </p>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div
                className="transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentTestimonial * 100}%)`,
                }}
              >
                <div className="flex">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="w-full flex-shrink-0 px-4">
                      <div className="relative">
                        <div className="absolute bottom-0 left-12 w-8 h-8 bg-[#f8fef5] transform rotate-45 translate-y-1/2"></div>

                        <div className="bg-gradient-to-br from-[#f8fef5] to-white p-10 rounded-3xl shadow-xl border-2 border-[#ADFF6C]/30">
                          <MessageSquare
                            className="h-10 w-10 mb-4 opacity-20"
                            style={{ color: "#ADFF6C" }}
                          />
                          <p className="text-xl text-gray-800 mb-8 leading-relaxed">
                            "{testimonial.quote}"
                          </p>
                          <div className="flex items-center space-x-4">
                            <div
                              className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold"
                              style={{
                                backgroundColor: "#ADFF6C",
                                color: "#022334",
                              }}
                            >
                              {testimonial.author.charAt(0)}
                            </div>
                            <div>
                              <p
                                className="font-bold text-lg"
                                style={{ color: "#022334" }}
                              >
                                {testimonial.author}
                              </p>
                              <p className="text-gray-600">
                                {testimonial.role}
                              </p>
                              <p className="text-sm text-gray-500">
                                {testimonial.company}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-12 gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === currentTestimonial
                      ? "w-10 bg-[#022334]"
                      : "w-3 bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#f8fef5]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#ADFF6C]/20 mb-6">
              <Sparkles className="h-4 w-4" style={{ color: "#022334" }} />
              <span
                className="text-sm font-semibold"
                style={{ color: "#022334" }}
              >
                Coming Soon
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "#022334" }}
            >
              Built for today.
              <br />
              Ready for tomorrow.
            </h2>
            <p className="text-xl text-gray-600">
              Here's what's coming in the next 6 months
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: MessageSquare,
                title: "WhatsApp Integration",
                desc: "Send and receive WhatsApp messages from within the CRM. Full conversation history tied to each lead.",
              },
              {
                icon: Zap,
                title: "AI Call Summaries",
                desc: "After each call, get AI-generated notes and suggested next steps. Review and save with one tap.",
              },
              {
                icon: Users,
                title: "Team Features",
                desc: "Shared lead pools, assignment rules, team analytics. Still simple, now collaborative.",
              },
              {
                icon: Mail,
                title: "Email Integration",
                desc: "Send emails from the app. Automatic thread tracking. Email opens and clicks logged.",
              },
              {
                icon: Calendar,
                title: "Calendar Sync",
                desc: "Reminders appear in your Google/Apple calendar. Meeting links auto-attached to leads.",
              },
              {
                icon: TrendingUp,
                title: "Smart Lead Scoring",
                desc: "ML-powered predictions: which leads are most likely to close based on your patterns.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow-sm border-2 border-gray-100 hover:border-[#ADFF6C]/50 transition-all hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ADFF6C]/20 to-[#022334]/10 flex items-center justify-center mb-4">
                  <feature.icon
                    className="h-6 w-6"
                    style={{ color: "#022334" }}
                  />
                </div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "#022334" }}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">
              <span className="font-semibold" style={{ color: "#022334" }}>
                The philosophy stays the same:
              </span>{" "}
              Make calling easier. No bloat. Mobile-first.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing - Card Style with Personality */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-4"
            style={{ color: "#022334" }}
          >
            Free vs Pro
          </h2>
          <p className="text-xl text-center text-gray-600 mb-16">
            Start free. Upgrade when you need more.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform"></div>
              <div className="relative bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-lg">
                <div className="text-sm font-bold text-gray-500 mb-2">
                  FREE FOREVER
                </div>
                <h3
                  className="text-3xl font-bold mb-2"
                  style={{ color: "#022334" }}
                >
                  $0
                </h3>
                <p className="text-gray-600 mb-8">For solo sellers</p>

                <div className="space-y-3 mb-8">
                  {[
                    "Unlimited leads",
                    "Unlimited calls & reminders",
                    "SIM-based calling",
                    "Offline mode",
                    "Basic analytics",
                    "1 user",
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: "#ADFF6C" }}
                      >
                        <Check
                          className="h-3 w-3"
                          style={{ color: "#022334" }}
                        />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full text-lg py-6 border-2 rounded-full"
                  style={{ borderColor: "#022334", color: "#022334" }}
                >
                  Start Free
                </Button>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#ADFF6C] to-[#022334] rounded-3xl transform -rotate-3 group-hover:-rotate-6 transition-transform"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl border-2 border-[#ADFF6C]">
                <div
                  className="absolute -top-4 right-8 px-4 py-2 rounded-full text-xs font-bold shadow-lg"
                  style={{ backgroundColor: "#ADFF6C", color: "#022334" }}
                >
                  MOST POPULAR
                </div>

                <div
                  className="text-sm font-bold mb-2"
                  style={{ color: "#ADFF6C" }}
                >
                  PRO
                </div>
                <div className="mb-2">
                  <span
                    className="text-5xl font-bold"
                    style={{ color: "#022334" }}
                  >
                    ₹ETA
                  </span>
                  {/* <span className="text-gray-600">/month</span> */}
                </div>
                <p className="text-gray-600 mb-8">For small teams</p>

                <div className="space-y-3 mb-8">
                  {[
                    { text: "All Free features", bold: false },
                    { text: "Cloud Sync", bold: false },
                    { text: "Advanced analytics & reports", bold: false },
                    { text: "Custom pipeline stages", bold: false },
                    { text: "Manager dashboard", bold: false },
                    { text: "Priority support", bold: false },
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: "#022334" }}
                      >
                        <Check
                          className="h-3 w-3"
                          style={{ color: "#ADFF6C" }}
                        />
                      </div>
                      <span
                        className={`${
                          feature.bold ? "font-bold" : ""
                        } text-gray-700`}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full text-lg py-6 rounded-full shadow-lg"
                  style={{ backgroundColor: "#022334", color: "#ADFF6C" }}
                >
                  Upgrade to Pro
                </Button>
              </div>
            </div>
          </div>

          <p className="text-center mt-12 text-gray-600">
            No long-term contracts • Cancel anytime • 14-day money-back
            guarantee
          </p>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#f8fef5]">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{ color: "#022334" }}
          >
            Your data. Your privacy. Your control.
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Lock,
                title: "End-to-End Encryption",
                desc: "Your lead data is encrypted on your device and in transit. We can't read it even if we wanted to.",
              },
              {
                icon: Database,
                title: "Local-First Storage",
                desc: "Data lives on your device. Cloud sync is optional. You control where your leads are stored.",
              },
              {
                icon: Shield,
                title: "No Tracking, No Ads",
                desc: "We don't sell your data. No third-party trackers. No ads. Your customer relationships are yours.",
              },
              {
                icon: Download,
                title: "Easy Export",
                desc: "Export your entire database as CSV anytime. No lock-in. Your data is portable.",
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center group">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform"
                  style={{
                    backgroundColor: idx % 2 === 0 ? "#ADFF6C" : "#022334",
                  }}
                >
                  <item.icon
                    className="h-10 w-10"
                    style={{ color: idx % 2 === 0 ? "#022334" : "#ADFF6C" }}
                  />
                </div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#022334" }}
                >
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Bold & Direct */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#022334] via-[#033d52] to-[#022334] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ADFF6C]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ADFF6C]/10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Stop fighting your CRM.
            <br />
            <span style={{ color: "#ADFF6C" }}>Start selling.</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Download Simplylead. Add a lead. Make a call.
            <br />
            You'll be up and running before you finish your coffee.
          </p>

          <Button
            size="lg"
            style={{ backgroundColor: "#ADFF6C", color: "#022334" }}
            className="text-xl px-12 py-8 hover:opacity-90 transition-all rounded-full shadow-2xl transform hover:scale-105"
          >
            Start Free - No Signup Required
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>

          <p className="mt-8 text-gray-400">
            Available on Android and iOS • No credit card required • Free
            forever plan
          </p>
        </div>
      </section>

      {/* FAQ - Accordion with Style */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{ color: "#022334" }}
          >
            Questions? Answered.
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {[
              {
                q: "Do I really not need to sign up?",
                a: "Correct. Download the app, open it, start using it. No email, no password, no verification. Your data stays on your device unless you choose to enable cloud sync later (which requires creating an account for backup purposes).",
              },
              {
                q: "How does the SIM-based calling work?",
                a: "When you tap \"Call\" on a lead, Simplylead opens your phone's native dialer with the number pre-filled. You make the call using your regular carrier minutes (not internet calling). Our app detects when you're on a call with a CRM contact and automatically logs the duration and timestamp when you hang up.",
              },
              {
                q: "What happens if I lose my phone?",
                a: "If you've enabled cloud sync (optional), your data is backed up and you can restore it on a new device. If you haven't enabled sync, your data is only on your device - which is more private but means you should enable sync if device loss is a concern. You can toggle this anytime in settings.",
              },
              {
                q: "Can I import leads from my existing CRM or spreadsheet?",
                a: "Yes. Pro users can import CSV files with leads. Format: Name, Phone, Email (optional), Company (optional), Deal Amount (optional), Notes (optional). We'll guide you through the import process in the app.",
              },
              {
                q: "Is there a desktop version?",
                a: "Not yet. Simplylead is designed for how modern sellers actually work - from their phones. A desktop companion app is on our roadmap for teams who want to review analytics or bulk-edit data on a larger screen, but the core experience will always be mobile-first.",
              },
            ].map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="bg-gray-50 rounded-2xl px-6 border-2 border-gray-200 hover:border-[#ADFF6C]/50 transition-colors"
              >
                <AccordionTrigger
                  className="text-lg font-semibold text-left hover:no-underline py-6"
                  style={{ color: "#022334" }}
                >
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-6">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer - Simple & Clean */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-[#022334] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/logo_green.png"
                  alt="Simplylead CRM"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
                <span className="text-xl font-bold">Simplylead</span>
              </div>
              <p className="text-gray-400 mb-6">
                The mobile CRM that makes calling easier.
              </p>
              <div className="flex space-x-4">
                {[Twitter, Linkedin, Facebook, Instagram].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="text-gray-400 hover:text-[#ADFF6C] transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Product</h3>
              <ul className="space-y-3">
                {["Features", "Pricing", "Roadmap", "Changelog"].map(
                  (item, idx) => (
                    <li key={idx}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-[#ADFF6C] transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Company</h3>
              <ul className="space-y-3">
                {["About Us", "Blog", "Careers", "Contact"].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-[#ADFF6C] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Legal</h3>
              <ul className="space-y-3 mb-6">
                {["Privacy Policy", "Terms of Service", "Security"].map(
                  (item, idx) => (
                    <li key={idx}>
                      {item === "Privacy Policy" ? (
                        <a
                          href="/privacy-policy"
                          className="text-gray-400 hover:text-[#ADFF6C] transition-colors"
                        >
                          {item}
                        </a>
                      ) : (
                        <span className="text-gray-400">{item}</span>
                      )}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">
                © 2026 Simplylead CRM. All rights reserved.
              </p>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>Made in India</span>
                <span className="mx-2">•</span>
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:hello@simplylead.com"
                  className="hover:text-[#ADFF6C] transition-colors"
                >
                  hello@simplylead.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
