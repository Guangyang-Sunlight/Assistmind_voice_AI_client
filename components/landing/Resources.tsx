"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  FileText,
  Play,
  Users,
  Download,
  Calendar,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const resources = [
  {
    type: "Guide",
    icon: BookOpen,
    title: "Getting Started Guide",
    description:
      "Complete step-by-step guide to set up your first AI agent and start automating customer interactions.",
    duration: "15 min read",
    category: "Documentation",
  },
  {
    type: "Case Study",
    icon: Users,
    title: "How Company X Increased Leads by 300%",
    description:
      "Real-world example of how a SaaS company transformed their sales process with AI agents.",
    duration: "8 min read",
    category: "Success Stories",
  },
  {
    type: "Video",
    icon: Play,
    title: "AI Agent Setup Tutorial",
    description:
      "Video walkthrough showing how to configure your AI agent for optimal performance.",
    duration: "12 min video",
    category: "Tutorials",
  },
  {
    type: "Whitepaper",
    icon: FileText,
    title: "The Future of Customer Support",
    description:
      "In-depth analysis of how AI is revolutionizing customer service and what it means for businesses.",
    duration: "20 min read",
    category: "Research",
  },
  {
    type: "Template",
    icon: Download,
    title: "Response Templates Library",
    description:
      "Collection of proven response templates for common customer scenarios and use cases.",
    duration: "Free download",
    category: "Templates",
  },
  {
    type: "Webinar",
    icon: Calendar,
    title: "AI in Customer Service Webinar",
    description:
      "Join industry experts as they discuss the latest trends and best practices in AI-powered customer support.",
    duration: "60 min webinar",
    category: "Events",
  },
];

const categories = [
  "All",
  "Documentation",
  "Success Stories",
  "Tutorials",
  "Research",
  "Templates",
  "Events",
];

const testimonials = [
  {
    name: "John M.",
    role: "Plumbing Contractor",
    rating: 5,
    review:
      "We booked 27 appointments in the first month - without answering a single call manually. This thing just works.",
    avatar: "/images/landing/John M.png",
  },
  {
    name: "Sarah L.",
    role: "Dental Clinic Manager",
    rating: 5,
    review:
      "Our patients love how quickly they get confirmed appointments. It's like having a receptionist who never takes a break.",
    avatar: "/images/landing/Sarah L.png",
  },
  {
    name: "Mark R.",
    role: "HVAC Business Owner",
    rating: 5,
    review:
      "This AI saved us countless hours on the phone. We're closing more jobs because no call goes unanswered anymore.",
    avatar: "/images/landing/Mark R.png",
  },
];

const faqs = [
  {
    question: "How human-like is the AI voice?",
    answer:
      "Our AI voice technology is incredibly human-like, with natural intonation, pacing, and emotional expression that makes conversations feel natural and engaging.",
  },
  {
    question: "Can I customize what my agent says?",
    answer:
      "Absolutely! You have full control over your agent's responses, tone, and personality. You can customize scripts, add specific phrases, and adjust the communication style to match your brand.",
  },
  {
    question: "What if a caller asks something unexpected?",
    answer:
      "Your AI agent is trained to handle unexpected questions gracefully. It can ask clarifying questions, provide relevant information, or escalate to a human when needed.",
  },
  {
    question: "Does it work with my current phone number?",
    answer:
      "Yes! AssistMind AI can work with your existing phone number. We'll help you set up call forwarding or port your number to our system seamlessly.",
  },
  {
    question: "How fast can I get started?",
    answer:
      "You can go live in under 15 minutes. Just answer a few setup questions, connect your calendar, and your agent is ready.",
  },
  {
    question: "Can it handle multiple calls at once?",
    answer:
      "Yes! Our system can handle multiple simultaneous calls, ensuring no customer is left waiting. The number of concurrent calls depends on your plan.",
  },
  {
    question: "What happens after hours or on weekends?",
    answer:
      "Your AI agent works 24/7, including weekends and holidays. It never takes breaks and is always ready to help your customers.",
  },
  {
    question: "Does it integrate with my calendar or CRM?",
    answer:
      "Yes! AssistMind AI integrates with popular calendar systems and CRMs, allowing seamless scheduling and lead management.",
  },
  {
    question: "How much does it cost?",
    answer:
      "We offer flexible pricing plans starting at $99/month. Each plan includes different features and call volumes to suit your business needs.",
  },
  {
    question: "What if I want to change the voice or role later?",
    answer:
      "You can switch voices, update responses, or add new roles anytime through your dashboard.",
  },
];

export default function Resources() {
  const router = useRouter();

  const [activeTestimonial, setActiveTestimonial] = useState(1);

  return (
    <>
      {/* Custom AI Solution CTA */}
      <section id="resources" className="bg-white">
        <div className="max-w-7xl mx-auto w-full">
          <Card className="bg-[#080686] rounded-3xl max-w-7xl mx-auto px-6 py-12 relative">
            <div
              className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-1/3 aspect-square rounded-full blur-3xl opacity-60"
              style={{
                background:
                  "radial-gradient(circle, #4342E8 0%, rgba(67, 66, 232, 0.8) 30%, rgba(6, 4, 131, 0.6) 70%, transparent 100%)",
              }}
            />
            <CardContent className="text-center relative flex flex-col gap-6 items-center px-0 sm:px-6">
              <h2 className="text-2xl md:text-[40px] font-bold font-poppins text-white mb-4 leading-tight">
                Need a custom AI solution for your enterprise team?
              </h2>
              <p className="text-base font-semibold text-white mb-0 sm:mb-8 sm:text-lg">
                Let's tailor AssistMind AI to your workflow.
              </p>
              <Button
                className="bg-white hover:bg-white text-[#414651] hover:text-[#414651] font-bold h-14 rounded-xl text-base w-fit px-8 sm:text-xl"
                onClick={() => {
                  window.location.href = "mailto:hello@assistmind.ai";
                }}
              >
                Request A Quote
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-gradient-to-b from-[#E6E8FF] via-white to-white w-screen -mx-4 md:-mx-[47px]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-20 pt-12">
          <div className="text-center">
            <h2 className="text-2xl md:text-[40px] font-bold font-poppins text-[#1C1C1E] mb-6">
              Why Businesses Love AssistMind AI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`bg-gray-200 border-0 rounded-xl relative`}
              >
                <CardContent className="p-6 relative">
                  <Image
                    src="/images/landing/business.svg"
                    alt={testimonial.name}
                    width={260}
                    height={137}
                    className="absolute -top-10 -left-4 object-cover"
                  />
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={100}
                    height={100}
                    className="absolute -top-14 right-0 w-20 h-20 rounded-full object-cover"
                  />
                  <div className="absolute -top-9 left-4 text-white flex flex-col gap-2">
                    <h3 className="text-lg font-bold">{testimonial.name}</h3>
                    <p>{testimonial.role}</p>
                  </div>

                  <div className="flex items-start space-x-3 pt-10">
                    <div className="w-1 h-32 bg-[#1E1CAF] rounded-full"></div>
                    <div className="flex-1">
                      <div className="flex space-x-1 mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-yellow-500 fill-current"
                          />
                        ))}
                      </div>
                      <p className="text-gray-700 leading-relaxed font-medium">
                        {testimonial.review}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === activeTestimonial ? "bg-[#1E1CAF]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="text-center flex flex-col gap-6">
            <h2 className="text-2xl md:text-[40px] font-bold font-poppins text-[#1C1C1E] leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="shadow-md rounded-xl bg-white border border-gray-200"
              >
                <Accordion type="single" collapsible>
                  <AccordionItem value={`item-${index}`} className="border-0">
                    <AccordionTrigger className="text-left hover:no-underline p-6">
                      <span className="font-extrabold font-manrope text-gray-900">
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="p-6">
                      <p className="text-gray-900 leading-relaxed font-semibold font-manrope">
                        {faq.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Work Smarter CTA */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto">
          <Card className="bg-[#080686] border-0 rounded-2xl py-12 px-6 relative overflow-hidden">
            <div
              className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-1/2 aspect-square rounded-full blur-3xl opacity-60"
              style={{
                background:
                  "radial-gradient(circle, #4342E8 0%, rgba(67, 66, 232, 0.8) 30%, rgba(6, 4, 131, 0.6) 70%, transparent 100%)",
              }}
            />

            {/* Grid Pattern Background */}
            <div className="absolute inset-0 opacity-20">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                  backgroundSize: "40px 40px",
                }}
              />
            </div>
            <CardContent className="text-center relative z-10 flex flex-col gap-6 items-center justify-center">
              <div className="flex flex-col gap-7">
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  Ready to Work Smarter with Voice?
                </h2>
                <p className="text-base text-white mb-0 sm:mb-8 sm:text-xl">
                  Start automating tasks, scheduling meetings, and syncing data
                  — all by speaking naturally.
                </p>
              </div>
              <Button
                className="bg-white px-8 hover:bg-white text-[#414651] hover:text-[#414651] font-bold h-14 rounded-xl text-base w-fit sm:text-xl"
                onClick={() => {
                  router.push("/signup/meet-agent");
                }}
              >
                Try it for free
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
