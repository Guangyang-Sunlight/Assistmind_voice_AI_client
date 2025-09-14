"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import {
  Clock,
  Brain,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  MessageSquare,
  Users,
  Globe,
  Target,
  Check,
  Play,
  Pause,
  Wrench,
  Home,
  Stethoscope,
  Scale,
  Scissors,
  Car,
  CircleCheckBig,
  CircleCheck,
  CircleX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

const features = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Your AI agents never sleep, ensuring round-the-clock customer support and lead generation.",
  },
  {
    icon: Brain,
    title: "Intelligent Conversations",
    description:
      "Advanced AI that understands context, remembers conversations, and provides human-like responses.",
  },
  {
    icon: TrendingUp,
    title: "Lead Generation",
    description:
      "Automatically identify and qualify leads from every customer interaction, boosting your sales pipeline.",
  },
  {
    icon: Shield,
    title: "Secure & Compliant",
    description:
      "Enterprise-grade security with built-in compliance for data protection and privacy regulations.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Instant responses and real-time processing for seamless customer experiences.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Comprehensive reporting and analytics to track performance and optimize your campaigns.",
  },
  {
    icon: MessageSquare,
    title: "Multi-Channel Support",
    description:
      "Handle calls, chats, emails, and social media from a single unified platform.",
  },
  {
    icon: Users,
    title: "Scalable Team",
    description:
      "Easily scale your customer support team without hiring additional staff.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Support customers worldwide with multi-language capabilities and local business hours.",
  },
  {
    icon: Target,
    title: "Customizable Workflows",
    description:
      "Tailor your AI agents to match your business processes and brand voice.",
  },
];

const companyLogos = [
  {
    name: "Internal Equilibrium",
    subtitle: "ARINA CAZAC. RD",
    logo: "/images/landing/logo1.png",
  },
  {
    name: "Imperium Building Services Ltd.",
    subtitle: "Building Services Ltd.",
    logo: "/images/landing/logo2.png",
  },
  {
    name: "HVAC Group",
    subtitle: "GROUP",
    logo: "/images/landing/logo3.png",
  },
  {
    name: "Joyful Arrangements",
    subtitle: "Arrangements",
    logo: "/images/landing/logo4.png",
  },
  {
    name: "RM/PM",
    subtitle: "Stylized Logo",
    logo: "/images/landing/logo5.png",
  },
];

const aiAgentProfiles = [
  {
    name: "Clara",
    avatar: "/images/landing/clara.png",
    audioFile: "/audios/Plumber_voice_Clara.mp3",
  },
  {
    name: "Sam",
    avatar: "/images/landing/sam.png",
    audioFile: "/audios/law.mp3",
  },
  {
    name: "Emily",
    avatar: "/images/landing/emily.png",
    audioFile: "/audios/real eatate_Emily.mp3",
  },
  {
    name: "Jordan",
    avatar: "/images/landing/jordan.png",
    audioFile: "/audios/hvac_eric-realistic_connversational.mp3",
  },
];

const serviceBusinesses = [
  {
    icon: Wrench,
    title: "Plumbing & HVAC",
    description:
      "Book emergency service calls, answer availability questions, and qualify leads.",
    highlighted: false,
  },
  {
    icon: Home,
    title: "Real Estate",
    description:
      "Schedule property showings, screen buyer/seller calls, and capture lead data.",
    highlighted: true,
  },
  {
    icon: Stethoscope,
    title: "Dental & Medical Clinics",
    description:
      "Book appointments, handle patient FAQs, and manage insurance queries.",
    highlighted: false,
  },
  {
    icon: Scale,
    title: "Law Offices",
    description:
      "Pre-screen clients, redirect urgent calls, and book consultations.",
    highlighted: false,
  },
  {
    icon: Scissors,
    title: "Salons & Spas",
    description:
      "Schedule hair, beauty, or massage appointments, upsell packages.",
    highlighted: false,
  },
  {
    icon: Car,
    title: "Auto Repair Shops",
    description:
      "Book service slots, confirm appointments, and explain pricing.",
    highlighted: false,
  },
];

const integrations = [
  {
    name: "Google Calendar",
    logo: "/images/landing/logo1.png",
    status: "Active",
    description:
      "Schedule and manage appointments directly from your AI agent.",
    features: [
      "Real-time sync",
      "Auto-create event w/ details",
      "Send confirmation/reminders",
    ],
    buttons: ["Configure", "Test", "Disconnect"],
  },
  {
    name: "Calendly",
    logo: "/images/landing/logo2.png",
    status: "Active",
    description: "Automate appointment booking and management.",
    features: [
      "Sync with calendars",
      "Auto-book meeting",
      "Send confirmation",
      "Smart lead scoring",
    ],
    buttons: ["Configure", "Test", "Disconnect"],
  },
  {
    name: "GoHighLevel",
    logo: "/images/landing/logo3.png",
    status: "Active",
    description: "Powerful marketing and CRM platform for agencies.",
    features: [
      "Lead mapping (name, phone, email)",
      "Trigger campaigns",
      "Automate follow-up",
    ],
    buttons: ["Configure", "Test", "Disconnect"],
  },
];

// Helper functions for AI Agent profiles
const getProfileIndustry = (index: number) => {
  const industries = ["Plumbing", "Law Office", "Real Estate", "HVAC Services"];
  return industries[index] || "General";
};

const getProfileTitle = (index: number) => {
  const titles = [
    "Plumbing Service",
    "Legal Intake",
    "Property Inquiry",
    "AC Maintenance",
  ];
  return titles[index] || "AI Agent Service";
};

const getProfileDescription = (index: number) => {
  const descriptions = [
    "Helps caller book an emergency plumbing visit.",
    "Screens for urgency and offers to book a legal consult.",
    "Answers listing question and offers to schedule viewing.",
    "Schedules seasonal AC checkup based on past visit.",
  ];
  return (
    descriptions[index] || "Experience the power of AI-driven customer service."
  );
};

export default function Features() {
  const [activeProfile, setActiveProfile] = useState(0);
  const [audioState, setAudioState] = useState<{
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    currentProfile: number | null;
  }>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    currentProfile: null,
  });

  const [audioDurations, setAudioDurations] = useState<string[]>([
    "Loading...",
    "Loading...",
    "Loading...",
    "Loading...",
  ]);

  // Fallback durations in case real ones fail to load
  const fallbackDurations = ["1m 12s", "2m 34s", "1m 45s", "2m 18s"];

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Auto-rotate AI Agent profiles (only when no audio is playing)
  // useEffect(() => {
  //   // Don't auto-rotate if audio is currently playing
  //   if (audioState.isPlaying) {
  //     return;
  //   }

  //   const interval = setInterval(() => {
  //     setActiveProfile((prev) => (prev + 1) % aiAgentProfiles.length);
  //   }, 10000); // Change every 10 seconds

  //   return () => clearInterval(interval);
  // }, [audioState.isPlaying]);

  // Handle audio play/pause
  const handleAudioPlay = (profileIndex: number) => {
    if (audioState.currentProfile === profileIndex && audioState.isPlaying) {
      // Pause current audio
      if (audioRef.current) {
        audioRef.current.pause();
        setAudioState((prev) => ({ ...prev, isPlaying: false }));
      }
    } else {
      // Play new audio or resume current
      if (audioRef.current) {
        audioRef.current.pause(); // Stop any currently playing audio
      }

      const audio = new Audio(aiAgentProfiles[profileIndex].audioFile);
      audioRef.current = audio;

      audio.addEventListener("loadedmetadata", () => {
        setAudioState((prev) => ({
          ...prev,
          duration: audio.duration,
          currentProfile: profileIndex,
          isPlaying: true,
          currentTime: 0,
        }));
      });

      audio.addEventListener("timeupdate", () => {
        setAudioState((prev) => ({
          ...prev,
          currentTime: audio.currentTime,
        }));
      });

      audio.addEventListener("ended", () => {
        setAudioState((prev) => ({
          ...prev,
          isPlaying: false,
          currentTime: 0,
        }));
        audioRef.current = null;
      });

      audio.play();
    }
  };

  // Stop audio when switching profiles
  const handleProfileSwitch = (profileIndex: number) => {
    if (audioState.currentProfile !== profileIndex && audioState.isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setAudioState((prev) => ({
        ...prev,
        isPlaying: false,
        currentTime: 0,
        currentProfile: null,
      }));
    }
    setActiveProfile(profileIndex);
  };

  // Format time for display
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}m ${seconds.toString().padStart(2, "0")}s`;
  };

  // Calculate progress percentage
  const getProgressPercentage = () => {
    if (audioState.duration === 0) return 0;
    return (audioState.currentTime / audioState.duration) * 100;
  };

  // Get real durations from state (loaded dynamically from audio files)
  const getProfileDuration = (index: number) => {
    if (audioDurations[index] === "Loading...") {
      return "Loading...";
    }
    // If we have a valid duration, return it
    if (
      audioDurations[index] &&
      audioDurations[index].includes("m") &&
      audioDurations[index].includes("s")
    ) {
      return audioDurations[index];
    }
    // Fallback to estimated duration if real one failed to load
    return fallbackDurations[index] || "1m 30s";
  };

  // Load real audio durations when component mounts
  useEffect(() => {
    const loadAudioDurations = async () => {
      const durations: string[] = [];

      for (let i = 0; i < aiAgentProfiles.length; i++) {
        durations[i] = "Loading...";
      }

      // Set initial loading state
      setAudioDurations([...durations]);

      for (let i = 0; i < aiAgentProfiles.length; i++) {
        try {
          const audio = new Audio(aiAgentProfiles[i].audioFile);

          await new Promise((resolve) => {
            const timeoutId = setTimeout(() => {
              console.warn(`Timeout loading audio ${i}`);
              resolve(true);
            }, 15000); // Increased timeout to 15 seconds

            audio.addEventListener("loadedmetadata", () => {
              clearTimeout(timeoutId);
              if (
                audio.duration &&
                isFinite(audio.duration) &&
                audio.duration > 0
              ) {
                const minutes = Math.floor(audio.duration / 60);
                const seconds = Math.floor(audio.duration % 60);
                durations[i] = `${minutes}m ${seconds
                  .toString()
                  .padStart(2, "0")}s`;

                // Update state immediately for this duration
                setAudioDurations((prev) => {
                  const newDurations = [...prev];
                  newDurations[i] = durations[i];
                  return newDurations;
                });
              }
              resolve(true);
            });

            audio.addEventListener("error", (e) => {
              clearTimeout(timeoutId);
              console.warn(`Error loading audio ${i}:`, e);
              resolve(true);
            });

            // Preload the audio to trigger metadata loading
            audio.load();
          });
        } catch (error) {
          console.warn(`Exception loading audio ${i}:`, error);
        }
      }
    };

    loadAudioDurations();
  }, []);

  // Retry loading audio duration for a specific profile
  const retryAudioDuration = async (profileIndex: number) => {
    try {
      const audio = new Audio(aiAgentProfiles[profileIndex].audioFile);

      await new Promise((resolve) => {
        const timeoutId = setTimeout(() => {
          console.warn(`Retry timeout for audio ${profileIndex}`);
          resolve(true);
        }, 10000);

        audio.addEventListener("loadedmetadata", () => {
          clearTimeout(timeoutId);
          if (
            audio.duration &&
            isFinite(audio.duration) &&
            audio.duration > 0
          ) {
            const minutes = Math.floor(audio.duration / 60);
            const seconds = Math.floor(audio.duration % 60);
            const newDuration = `${minutes}m ${seconds
              .toString()
              .padStart(2, "0")}s`;

            setAudioDurations((prev) => {
              const newDurations = [...prev];
              newDurations[profileIndex] = newDuration;
              return newDurations;
            });
          }
          resolve(true);
        });

        audio.addEventListener("error", (e) => {
          clearTimeout(timeoutId);
          console.warn(`Retry error for audio ${profileIndex}:`, e);
          resolve(true);
        });

        audio.load();
      });
    } catch (error) {
      console.warn(`Retry exception for audio ${profileIndex}:`, error);
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Stop audio when active profile changes
  useEffect(() => {
    if (audioState.currentProfile !== activeProfile && audioState.isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setAudioState((prev) => ({
        ...prev,
        isPlaying: false,
        currentTime: 0,
        currentProfile: null,
      }));
    }
  }, [activeProfile, audioState.currentProfile, audioState.isPlaying]);

  return (
    <>
      {/* Company Logos Section */}
      <section className="py-10 bg-[#F1F1F4] w-screen -mx-4 md:-mx-[47px] flex flex-col gap-16">
        <h2 className="text-2xl sm:text-[40px] leading-tight max-w-2xl mx-auto font-bold font-poppins text-[#1C1C1E] text-center">
          Used by 300+ Small Businesses and Growing
        </h2>

        <div className="relative w-full">
          <Marquee direction="right" speed={50} pauseOnHover>
            <div className="flex items-center justify-center">
              {/* Duplicate logos to fill the width and ensure seamless looping */}
              {[...companyLogos, ...companyLogos, ...companyLogos].map(
                (company, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 transition-all duration-500 ease-in-out mr-10 sm:mr-20"
                  >
                    <Image
                      src={company.logo}
                      alt={company.name}
                      width={260}
                      height={86}
                      className="w-full h-12 object-contain sm:h-[86px]"
                    />
                  </div>
                )
              )}
            </div>
          </Marquee>
        </div>
      </section>

      {/* AI Agent Demo Section */}
      <section
        id="ai-agent-demo"
        className="bg-white px-4 sm:px-6 flex flex-col gap-6"
      >
        <h2 className="text-[20px] sm:text-[24px] md:text-[32px] lg:text-[40px] font-bold font-poppins text-[#1C1C1E] text-center px-4">
          Hear Your AI Agent in Action
        </h2>

        {/* Horizontal Carousel Container */}
        <div className="relative w-full overflow-auto">
          <div className="flex flex-col justify-start mx-auto my-4 w-full gap-4 sm:gap-6 sm:flex-row 2xl:justify-center">
            {aiAgentProfiles.map((profile, index) => (
              <div
                key={index}
                className={`flex-shrink-0 transition-all duration-500 ease-in-out w-full sm:w-min ${
                  index === activeProfile ? "w-60 sm:w-[560px]" : "w-44"
                }`}
              >
                <Card
                  className="border-0 p-0 rounded-xl shadow-lg overflow-hidden w-full cursor-pointer transition-all duration-500"
                  onClick={() => handleProfileSwitch(index)}
                >
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row gap-4 w-full shadow-md">
                      {/* Profile Image */}
                      <div className="relative flex flex-col items-center justify-center w-full">
                        <Image
                          src={profile.avatar}
                          alt={profile.name}
                          width={213}
                          height={393}
                          className="object-cover rounded-lg w-full min-w-40 h-72 sm:h-60 sm:min-w-60 md:h-72 lg:h-80"
                        />
                        <div className="bg-white text-gray-800 text-base px-4 py-2 rounded-lg font-extrabold absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 shadow-sm flex items-center gap-2">
                          {profile.name}
                          {audioState.currentProfile === index &&
                            audioState.isPlaying && (
                              <div className="flex items-center gap-1">
                                <div className="w-1 h-2 bg-[#4A48FF] rounded-full animate-pulse"></div>
                                <div
                                  className="w-1 h-3 bg-[#4A48FF] rounded-full animate-pulse"
                                  style={{ animationDelay: "0.1s" }}
                                ></div>
                                <div
                                  className="w-1 h-2 bg-[#4A48FF] rounded-full animate-pulse"
                                  style={{ animationDelay: "0.2s" }}
                                ></div>
                              </div>
                            )}
                        </div>
                      </div>

                      {/* Content - Only show for active profile */}
                      {index === activeProfile ? (
                        <div className="flex flex-col justify-center gap-3 pr-2 pl-2 py-2 sm:py-0 sm:pl-0 sm:gap-4 min-w-[200px] sm:min-w-[250px] lg:min-w-[300px]">
                          <div className="bg-[#4A48FF] text-white px-3 sm:px-5 py-2 sm:py-3 rounded-xl text-sm sm:text-base font-bold w-fit">
                            {getProfileIndustry(index)}
                          </div>
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-[#1C1C1E]">
                            {getProfileTitle(index)}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#38383C] leading-relaxed font-medium">
                            {getProfileDescription(index)}
                          </p>

                          {/* Audio Player */}
                          <div className="flex items-center gap-2 px-4 py-2 bg-[#F9F9F9] border border-gray-200 rounded-xl">
                            <Button
                              className="w-8 h-8 sm:w-10 sm:h-10 bg-[#4A48FF] hover:bg-[#4A48FF] rounded-full p-0 shadow-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAudioPlay(index);
                              }}
                            >
                              {audioState.currentProfile === index &&
                              audioState.isPlaying ? (
                                <Pause
                                  className="w-3 h-3 sm:w-4 sm:h-4 text-white"
                                  fill="white"
                                />
                              ) : (
                                <Play
                                  className="w-3 h-3 sm:w-4 sm:h-4 text-white ml-0.5 sm:ml-1"
                                  fill="white"
                                />
                              )}
                            </Button>
                            <div className="flex-1 relative">
                              <div
                                className="w-full bg-gray-300 rounded-full h-1.5 sm:h-2 cursor-pointer"
                                onClick={(e) => {
                                  if (
                                    audioState.currentProfile === index &&
                                    audioRef.current
                                  ) {
                                    e.stopPropagation();
                                    const rect =
                                      e.currentTarget.getBoundingClientRect();
                                    const clickX = e.clientX - rect.left;
                                    const percentage = clickX / rect.width;
                                    const newTime =
                                      percentage * audioState.duration;
                                    audioRef.current.currentTime = newTime;
                                  }
                                }}
                              >
                                <div
                                  className="bg-[#4A48FF] h-1.5 sm:h-2 rounded-full transition-all duration-300 relative"
                                  style={{
                                    width:
                                      audioState.currentProfile === index
                                        ? `${getProgressPercentage()}%`
                                        : "0%",
                                  }}
                                >
                                  {/* Progress Bar Handle/Thumb */}
                                  {audioState.currentProfile === index &&
                                    audioState.isPlaying && (
                                      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 w-2.5 h-2.5 sm:w-4 sm:h-4 bg-white rounded-full border-2 border-[#4A48FF] shadow-sm sm:border-4"></div>
                                    )}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs sm:text-sm text-gray-600 font-semibold">
                              {audioState.currentProfile === index ? (
                                `${formatTime(
                                  audioState.currentTime
                                )} / ${formatTime(audioState.duration)}`
                              ) : audioDurations[index] === "Loading..." ? (
                                <span className="flex items-center gap-1">
                                  <div className="w-3 h-3 border-2 border-gray-400 border-t-[#4A48FF] rounded-full animate-spin"></div>
                                  Loading...
                                </span>
                              ) : (
                                getProfileDuration(index)
                              )}
                            </span>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2">
          {aiAgentProfiles.map((_, index) => (
            <button
              key={index}
              onClick={() => handleProfileSwitch(index)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-colors ${
                index === activeProfile ? "bg-[#4A48FF]" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Dashboard Features Section */}
      <section className="bg-white max-w-7xl mx-auto px-0 mb-10 sm:mb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Text Features */}
          <div>
            <h2 className="text-2xl sm:text-[40px] font-bold font-poppins text-[#1C1C1E] mb-8 leading-tight">
              Smarter Than a Voicemail.
              <br />
              Cheaper Than a Receptionist.
            </h2>

            <div className="space-y-4 text-[#38383C] text-sm">
              {[
                "Human-like conversations with smart pauses",
                "24/7 call handling with custom flows",
                "Appointment booking & lead qualification",
                "CRM & calendar integrations",
                "Transcripts and summaries sent instantly",
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CircleCheckBig className="w-5 h-5 text-[#4A48FF] flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <Image
            src="/images/landing/voicemail.svg"
            alt="Features"
            width={680}
            height={512}
            className="-mb-20"
          />
        </div>
      </section>

      {/* Service Business Cards Section */}
      <section className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="text-center flex flex-col gap-4">
          <h2 className="text-2xl sm:text-[40px] font-bold font-poppins text-[#1C1C1E] leading-tight">
            Works for Any Service-Based Business
          </h2>
          <p className="text-[#38383C] text-base font-semibold max-w-3xl mx-auto">
            Whether you're booking appointments, qualifying leads, or handling
            routine questions - AssistMind adapts to your industry needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceBusinesses.map((business, index) => (
            <Card
              key={index}
              className={`hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 ${
                business.highlighted
                  ? "bg-[#1614A0] text-white"
                  : "bg-white border-2 border-gray-200"
              }`}
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    business.highlighted ? "bg-white" : "bg-[#4A48FF]"
                  }`}
                >
                  <business.icon
                    className={`w-8 h-8 ${
                      business.highlighted
                        ? "text-[#1614A0] fill-[#1614A0]"
                        : "text-white fill-[#4A48FF]"
                    }`}
                  />
                </div>
                <h3
                  className={`text-xl font-bold mb-3 ${
                    business.highlighted ? "text-white" : "text-gray-900"
                  }`}
                >
                  {business.title}
                </h3>
                <p
                  className={`leading-relaxed font-medium ${
                    business.highlighted ? "text-blue-100" : "text-gray-600"
                  }`}
                >
                  {business.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Integrations Section */}
      <section className="bg-[#080686] rounded-3xl max-w-7xl mx-auto px-6 md:px-[90px] py-12 md:py-[90px] relative">
        <div
          className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-1/3 aspect-square rounded-full blur-3xl opacity-60"
          style={{
            background:
              "radial-gradient(circle, #4342E8 0%, rgba(67, 66, 232, 0.8) 30%, rgba(6, 4, 131, 0.6) 70%, transparent 100%)",
          }}
        />
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Dashboard UI */}
            <Image
              src="/images/landing/integrate.svg"
              alt="Integrations"
              width={430}
              height={336}
              className="w-[430px] h-[336px] object-contain"
            />

            {/* Right Side - Text Content */}
            <div className="text-white flex flex-col gap-5">
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl sm:text-[40px] font-bold font-poppins leading-tight">
                  Integrate Your Voice Agent with Leading Tools
                </h2>
                <p className="text-lg font-medium text-[#EDEDEE]">
                  Instantly sync your AI assistant with essential business
                  platforms like Google Calendar, GoHighLevel, Calendly, and
                  Webhooks.
                </p>
              </div>

              <div className="flex flex-col gap-4 text-base font-medium text-[#EDEDEE]">
                {[
                  "Real-time call-to-calendar sync",
                  "Auto-push lead data into CRMs",
                  "Secure webhook & API integrations",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="bg-[#4A48FF] rounded-full">
                      <Check className="w-5 h-5 text-[#080686] p-0.5 flex-shrink-0" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section
        id="features"
        className="px-0 max-w-min mx-auto w-full sm:max-w-7xl"
      >
        <div className="text-center mb-12">
          <h2 className="max-w-2xl mx-auto text-2xl md:text-[40px] font-bold font-poppins text-[#1C1C1E] mb-4 leading-tight">
            Wondering If an AI Agent Is Worth It? Check This Out.
          </h2>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-x-auto w-full">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#080686] text-white border-none hover:bg-[#080686]">
                <TableHead className="min-w-32 px-4 py-6 text-left font-semibold font-manrope text-lg text-white border-none">
                  Features
                </TableHead>
                <TableHead className="min-w-80 px-4 py-6 text-left font-semibold font-manrope text-lg text-white border-none">
                  AI Agent (AssistMind)
                </TableHead>
                <TableHead className="min-w-32 px-4 py-6 text-left font-semibold font-manrope text-lg text-white border-none">
                  Voicemail
                </TableHead>
                <TableHead className="min-w-60 px-4 py-6 text-left font-semibold font-manrope text-lg text-white border-none">
                  Human Receptionist
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody className="text-lg font-manrope">
              {/* Available 24/7 */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 font-medium text-gray-900 border-none">
                  Available 24/7
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <div>
                      <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    </div>
                    <span className="text-[#2B2B2E] ml-2">
                      Always on - nights, weekends, holidays
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <div>
                      <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                    </div>
                    <span className="text-[#2B2B2E] ml-2">
                      (Office hours only)
                    </span>
                  </div>
                </TableCell>
              </TableRow>

              {/* Answers Every Call */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 font-medium text-gray-900 border-none">
                  Answers Every Call
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <div>
                      <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    </div>
                    <span className="text-[#2B2B2E] ml-2">
                      Never misses a call
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <div>
                      <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    </div>
                    <span className="text-[#2B2B2E] ml-2">(during hours)</span>
                  </div>
                </TableCell>
              </TableRow>

              {/* Books Appointments Automatically */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 font-medium text-gray-900 border-none">
                  Books Appointments Automatically
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <div>
                      <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    </div>
                    <span className="text-[#2B2B2E] ml-2">
                      Syncs with your calendar in real time
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div>
                    <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    <span className="text-[#2B2B2E] ml-2">(manually)</span>
                  </div>
                </TableCell>
              </TableRow>

              {/* Monthly Cost */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 font-medium text-gray-900 border-none">
                  Monthly Cost
                </TableCell>
                <TableCell className="px-4 py-6 text-left font-medium text-[#2B2B2E] border-none">
                  From $99
                </TableCell>
                <TableCell className="px-4 py-6 text-left font-medium text-[#2B2B2E] border-none">
                  $0
                </TableCell>
                <TableCell className="px-4 py-6 text-left font-medium text-[#2B2B2E] border-none">
                  $2,500+
                </TableCell>
              </TableRow>

              {/* Handles Multiple Calls at Once */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 font-medium text-gray-900 border-none">
                  Handles Multiple Calls at Once
                </TableCell>
                <TableCell className="px-4 py-6 text-left font-medium text-[#2B2B2E] border-none">
                  Up to 20 concurrent calls
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                </TableCell>
              </TableRow>

              {/* Call Summaries & Transcripts */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 font-medium text-gray-900 border-none">
                  Call Summaries & Transcripts
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <div>
                      <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    </div>
                    <span className="text-[#2B2B2E] ml-2">
                      Instant email or CRM delivery
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                </TableCell>
              </TableRow>

              {/* Customizable Scripts & Tone */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 font-medium text-gray-900 border-none">
                  Customizable Scripts & Tone
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    <span className="text-[#2B2B2E] ml-2">
                      Fully editable responses
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <CircleX className="w-8 h-8 text-white fill-[#4A48FF]" />
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                </TableCell>
              </TableRow>

              {/* Setup Time */}
              <TableRow className="hover:bg-gray-50 border-gray-200">
                <TableCell className="px-4 py-6 text-left font-medium text-gray-900 border-none">
                  Setup Time
                </TableCell>
                <TableCell className="px-4 py-6 text-left border-none">
                  <div className="flex items-center">
                    <CircleCheck className="w-8 h-8 text-white fill-[#4A48FF]" />
                    <span className="text-[#2B2B2E] ml-2">
                      Live in 15 minutes
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-6 text-left font-medium text-[#2B2B2E] border-none">
                  None
                </TableCell>
                <TableCell className="px-4 py-6 text-left font-medium text-[#2B2B2E] border-none">
                  Weeks to hire/train
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>
    </>
  );
}
