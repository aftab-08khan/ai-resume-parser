"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  Upload,
  FileText,
  Users,
  TrendingUp,
  Sparkles,
  CheckCircle,
  Zap,
  Shield,
  BarChart3,
  Clock,
  Target,
  Award,
  Globe,
  FolderUp,
  Bot,
  Cpu,
  Workflow,
  Star,
  Rocket,
  ChevronRight,
  Play,
  FileCheck,
  Brain,
  Search,
  Filter,
  Download,
  Eye,
  BarChart,
  ArrowLeft,
  Check,
  X,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setTheme, toggleTheme } from "./features/themeSlice";

export default function HomePage() {
  const router = useRouter();
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const theme = useSelector((state) => state.theme);
  const dispatch = useDispatch();
  const navigateToDashboard = () => {
    toast.success("Redirecting to dashboard...", {
      description: "Get ready to analyze resumes with AI!",
    });
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      dispatch(setTheme(savedTheme));
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleDemo = () => {
    setIsLoading(true);

    // Show loading toast
    toast.loading("Setting up demo...", {
      id: "demo-loading",
    });

    // Set demo job description
    setJobDescription(`# Senior Frontend Developer

## Responsibilities:
- Develop responsive web applications using React.js and TypeScript
- Collaborate with UX/UI designers to implement pixel-perfect designs
- Optimize applications for maximum performance
- Write clean, maintainable, and testable code

## Requirements:
- 4+ years of experience with React.js
- Strong proficiency in JavaScript/TypeScript
- Experience with modern frontend build tools
- Excellent problem-solving skills`);

    // Add demo files after a delay
    setTimeout(() => {
      setUploadedFiles([
        { name: "John_Doe_Resume.pdf", size: 245000 },
        { name: "Sarah_Smith_Resume.docx", size: 185000 },
        { name: "Alex_Johnson_Resume.pdf", size: 310000 },
      ]);

      toast.dismiss("demo-loading");
      toast.success("Demo loaded successfully!", {
        description: "Try analyzing the demo resumes with AI.",
        duration: 4000,
      });
      setIsLoading(false);
    }, 1500);
  };

  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Parsing",
      description:
        "Extract structured data from resumes using advanced AI models",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Smart Matching",
      description:
        "Intelligent algorithm matches candidates with job requirements",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Analytics Dashboard",
      description:
        "Visual insights and candidate rankings for easy decision making",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Workflow className="h-6 w-6" />,
      title: "Workflow Automation",
      description: "Automate screening process and save hours of manual work",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Data Security",
      description: "Enterprise-grade security with encrypted data storage",
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Multi-format Support",
      description: "Supports PDF, DOCX, TXT, and image-based resumes",
      color: "from-teal-500 to-cyan-500",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "HR Director @ TechCorp",
      content:
        "Reduced our screening time by 70%. The AI matching is incredibly accurate.",
      avatar: "SJ",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Talent Acquisition @ StartupLab",
      content:
        "Found our perfect candidate in the first batch. The insights were spot-on.",
      avatar: "MC",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Recruitment Lead @ GrowthScale",
      content:
        "The dashboard makes it so easy to compare candidates and make data-driven decisions.",
      avatar: "ER",
      rating: 5,
    },
  ];

  const stats = [
    {
      label: "Resumes Processed",
      value: "10K+",
      icon: <FileText className="h-5 w-5" />,
      color: "bg-blue-100 text-blue-700",
    },
    {
      label: "Time Saved",
      value: "5000+ hrs",
      icon: <Clock className="h-5 w-5" />,
      color: "bg-purple-100 text-purple-700",
    },
    {
      label: "Match Accuracy",
      value: "95%",
      icon: <Target className="h-5 w-5" />,
      color: "bg-green-100 text-green-700",
    },
    {
      label: "Client Satisfaction",
      value: "98%",
      icon: <Award className="h-5 w-5" />,
      color: "bg-amber-100 text-amber-700",
    },
  ];

  return (
    <div className="min-h-screen dark:bg-red-600 bg-yellow-300 bg-gradient-to-b from-gray-50 to-white">
      <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ResumeAI
                </span>
              </div>
              {/* <button
                onClick={() => dispatch(toggleTheme())}
                className=" dark:bg-amber-300 bg-red-600"
              >
                {theme}
              </button> */}
            </div>

            <div className="hidden md:flex items-center gap-6">
              <a
                href="#features"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                How it Works
              </a>
              <a
                href="#testimonials"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Testimonials
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  toast.info("Opening dashboard...");
                  router.push("/dashboard");
                }}
              >
                Dashboard
              </Button>
              <Button
                onClick={navigateToDashboard}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 transition-opacity"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-16 pb-24">
        <div className="flex justify-center gap-12 text-center items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-blue-200 px-4 py-1 w-fit">
                <Sparkles className="h-3 w-3 mr-2" />
                AI-Powered Recruitment Platform
              </Badge>

              <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                Find Your Perfect
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent bg-size-200 animate-gradient">
                  Candidate with AI
                </span>
              </h1>

              <p className="text-xl text-gray-600 max-w-2xl">
                Automate resume screening, analyze candidate-job fit, and hire
                faster with our intelligent AI resume parser designed for modern
                HR teams.
              </p>
            </div>

            <div className="flex flex-col justify-center sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={navigateToDashboard}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 px-8 shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Rocket className="mr-2 h-5 w-5" />
                )}
                Start Free Trial
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleDemo}
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Play className="mr-2 h-5 w-5" />
                )}
                See Live Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300 hover:-translate-y-1"
            >
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${stat.color.split(" ")[0]} ${
                      stat.color.split(" ")[1]
                    }`}
                  >
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 pb-24">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-purple-50 text-purple-700 hover:bg-purple-50 border-purple-200">
            <Zap className="h-3 w-3 mr-2" />
            Powerful Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need for
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Smart Recruitment
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our AI-powered platform transforms how you screen, analyze, and hire
            candidates
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer"
              onClick={() =>
                toast.info(`Learn more about ${feature.title}`, {
                  description: feature.description,
                })
              }
            >
              <CardContent className="pt-6">
                <div
                  className={`p-3 bg-gradient-to-r ${feature.color} rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform`}
                >
                  <div className="text-white">{feature.icon}</div>
                </div>
                <CardTitle className="mb-2 group-hover:text-gray-900 transition-colors">
                  {feature.title}
                </CardTitle>
                <CardDescription className="group-hover:text-gray-700 transition-colors">
                  {feature.description}
                </CardDescription>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 rounded-full"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="bg-gradient-to-b from-gray-50 to-white py-24"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-50 text-blue-700 hover:bg-blue-50 border-blue-200">
              <Workflow className="h-3 w-3 mr-2" />
              Simple Workflow
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works in
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                3 Simple Steps
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Upload & Parse",
                description:
                  "Upload job description and candidate resumes. Our AI extracts key information automatically.",
                icon: <Upload className="h-8 w-8" />,
                color: "from-blue-500 to-cyan-500",
              },
              {
                step: "02",
                title: "AI Analysis",
                description:
                  "Intelligent algorithms match candidates with job requirements and calculate fit scores.",
                icon: <Brain className="h-8 w-8" />,
                color: "from-purple-500 to-pink-500",
              },
              {
                step: "03",
                title: "Review & Hire",
                description:
                  "Review ranked candidates with detailed insights and make data-driven hiring decisions.",
                icon: <BarChart className="h-8 w-8" />,
                color: "from-green-500 to-emerald-500",
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <Card
                  className="border-0 shadow-lg h-full hover:shadow-xl transition-shadow group cursor-pointer"
                  onClick={() =>
                    toast.success(`Step ${step.step}: ${step.title}`, {
                      description: step.description,
                    })
                  }
                >
                  <CardContent className="pt-8 pb-6 px-6">
                    <div className="absolute -top-4 left-6">
                      <div
                        className={`bg-gradient-to-r ${step.color} text-white font-bold rounded-full w-8 h-8 flex items-center justify-center group-hover:scale-110 transition-transform`}
                      >
                        {step.step}
                      </div>
                    </div>
                    <div
                      className={`p-4 bg-gradient-to-r ${step.color} bg-opacity-10 rounded-xl w-fit mb-6 group-hover:scale-105 transition-transform`}
                    >
                      <div
                        className={`bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}
                      >
                        {step.icon}
                      </div>
                    </div>
                    <CardTitle className="mb-3 group-hover:text-gray-900 transition-colors">
                      {step.title}
                    </CardTitle>
                    <CardDescription className="group-hover:text-gray-700 transition-colors">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </Card>
                {/* {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="p-2 bg-gray-100 rounded-full">
                      <ArrowRight className="h-6 w-6 text-gray-400" />
                    </div>
                  </div>
                )} */}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="container mx-auto px-4 py-24">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-50 text-green-700 hover:bg-green-50 border-green-200">
            <Star className="h-3 w-3 mr-2" />
            Trusted by HR Teams
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our Users Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join hundreds of HR professionals who transformed their hiring
            process
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
              onClick={() =>
                toast.info(testimonial.name, {
                  description: testimonial.content,
                })
              }
            >
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="group-hover:scale-110 transition-transform">
                    <AvatarFallback className="bg-gradient-to-r from-blue-100 to-purple-100">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold group-hover:text-gray-900 transition-colors">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4 group-hover:text-gray-900 transition-colors">
                  "{testimonial.content}"
                </p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < testimonial.rating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ResumeAI
                </span>
                <p className="text-xs text-gray-600">AI-Powered Recruitment</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-600">
              <a
                href="#"
                className="hover:text-gray-900 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  toast.info("Privacy Policy", {
                    description: "Your data is secure with us.",
                  });
                }}
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-gray-900 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  toast.info("Terms of Service", {
                    description: "Read our terms and conditions.",
                  });
                }}
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="hover:text-gray-900 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  toast.info("Contact Us", {
                    description: "Email: support@resumeai.com",
                  });
                }}
              >
                Contact
              </a>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="text-center text-sm text-gray-600">
            <p>© {new Date().getFullYear()} ResumeAI. All rights reserved.</p>
            <p className="mt-2">
              AI-powered resume parsing and candidate matching platform
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
