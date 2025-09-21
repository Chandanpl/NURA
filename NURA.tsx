"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Brain,
  Heart,
  Shield,
  Smartphone,
  Users,
  Zap,
  MessageCircle,
  BarChart3,
  Phone,
  Mail,
  Github,
  Play,
  ExternalLink,
  CheckCircle,
  Target,
  Lightbulb,
  Menu,
  X,
  ArrowRight,
  Activity,
  BookOpen,
  AlertTriangle,
  Lock,
  Clock,
  Send,
  MapPin,
  Calendar,
  Sparkles,
} from "lucide-react"

export default function NuraWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [journalText, setJournalText] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleJournalSubmit = () => {
    if (journalText.trim()) {
      setAiResponse(
        "I notice you're feeling overwhelmed today. Here are some personalized strategies: Try the 4-7-8 breathing technique, take a 5-minute walk outside, or listen to your calming playlist. Remember, it's okay to feel this way - you're taking positive steps by journaling.",
      )
    }
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Contact form submitted:", formData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  NURA
                </span>
                <p className="text-xs text-muted-foreground">Mental Wellness Companion</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm hover:text-primary transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm hover:text-primary transition-colors">
                How It Works
              </a>
              <a href="#about" className="text-sm hover:text-primary transition-colors">
                About
              </a>
              <a href="#demo" className="text-sm hover:text-primary transition-colors">
                Demo
              </a>
              <a href="#contact" className="text-sm hover:text-primary transition-colors">
                Contact
              </a>
              <Button size="sm" className="bg-gradient-to-r from-primary to-secondary">
                Try NURA Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t">
              <div className="flex flex-col gap-3 pt-4">
                <a href="#features" className="text-sm hover:text-primary transition-colors">
                  Features
                </a>
                <a href="#how-it-works" className="text-sm hover:text-primary transition-colors">
                  How It Works
                </a>
                <a href="#about" className="text-sm hover:text-primary transition-colors">
                  About
                </a>
                <a href="#demo" className="text-sm hover:text-primary transition-colors">
                  Demo
                </a>
                <a href="#contact" className="text-sm hover:text-primary transition-colors">
                  Contact
                </a>
                <Button size="sm" className="bg-gradient-to-r from-primary to-secondary w-fit">
                  Try NURA Now
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20">
                <Sparkles className="w-4 h-4" />
                AI-Powered Mental Wellness for Youth
              </div>

              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent leading-tight">
                Your AI-powered mental wellness companion
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                NURA combines GenAI insights with evidence-based coping strategies to provide personalized,
                privacy-first mental health support designed specifically for young people.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary text-lg px-8 py-6 rounded-xl">
                <Heart className="w-5 h-5 mr-2" />
                Try NURA Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-xl bg-transparent">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Hero Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Brain className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">AI-Powered Insights</h3>
                  <p className="text-sm text-muted-foreground">
                    Advanced GenAI analyzes your mood and journal entries to provide personalized mental wellness
                    support
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-secondary/5 to-transparent border-secondary/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Privacy-First Design</h3>
                  <p className="text-sm text-muted-foreground">
                    On-device processing with secure, confidential data handling ensures your privacy is protected
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-accent/5 to-transparent border-accent/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Youth-Focused</h3>
                  <p className="text-sm text-muted-foreground">
                    Designed specifically for young people aged 13-24 with age-appropriate interface and content
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Comprehensive Mental Wellness Toolkit</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to support your mental health journey, powered by advanced AI and evidence-based
              practices
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Daily Mood Check-ins</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Track your emotional well-being with visual mood timelines, trend analysis, and exportable reports for
                  healthcare providers.
                </p>
                <div className="flex items-center gap-2 text-sm text-primary">
                  <CheckCircle className="w-4 h-4" />
                  <span>Mood timeline & trends</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-lg">AI-Powered Journaling</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Intelligent prompts, automatic sentiment analysis, cognitive distortion detection, and concise
                  reflection summaries.
                </p>
                <div className="flex items-center gap-2 text-sm text-secondary">
                  <CheckCircle className="w-4 h-4" />
                  <span>Smart insights & summaries</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg">Personalized Coping Strategies</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Breathing exercises, grounding techniques, CBT micro-exercises, suggested playlists, and quick
                  distraction games.
                </p>
                <div className="flex items-center gap-2 text-sm text-accent">
                  <CheckCircle className="w-4 h-4" />
                  <span>Evidence-based techniques</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="font-semibold text-lg">Crisis Support & Escalation</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  One-tap SOS button, emergency contacts, local helpline integration, and automatic escalation
                  protocols.
                </p>
                <div className="flex items-center gap-2 text-sm text-destructive">
                  <CheckCircle className="w-4 h-4" />
                  <span>24/7 emergency support</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Resource Navigation</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Peer-validated resources, therapist directory, educational content, and community support groups.
                </p>
                <div className="flex items-center gap-2 text-sm text-primary">
                  <CheckCircle className="w-4 h-4" />
                  <span>Curated mental health resources</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                    <Lock className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-lg">Privacy Controls</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Anonymous usage options, complete data export/delete, on-device processing, and granular privacy
                  settings.
                </p>
                <div className="flex items-center gap-2 text-sm text-secondary">
                  <CheckCircle className="w-4 h-4" />
                  <span>Your data, your control</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How NURA Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Simple 4-step process that provides immediate, personalized mental wellness support
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">1</span>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-3">Mood Check-in</h3>
              <p className="text-muted-foreground text-sm">
                Start your day with a quick mood assessment and optional journaling prompt
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">2</span>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-3">AI Analysis</h3>
              <p className="text-muted-foreground text-sm">
                Our GenAI analyzes your input using sentiment analysis and pattern recognition
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">3</span>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-3">Personalized Strategies</h3>
              <p className="text-muted-foreground text-sm">
                Receive tailored coping strategies and micro-interventions based on your needs
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold">4</span>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-3">Support & Escalation</h3>
              <p className="text-muted-foreground text-sm">
                Access immediate support resources or professional help when needed
              </p>
            </div>
          </div>

          {/* Flow Diagram */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="pt-6">
                <h3 className="text-2xl font-bold text-center mb-8">Complete User Journey</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <Smartphone className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">User opens app → daily mood prompt or journaling suggestion</h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
                    <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">User submits mood + optional journal text</h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                      <Brain className="w-4 h-4 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">
                        On-device/server-side GenAI generates summary & coping suggestions
                      </h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">
                        App displays personalized micro-intervention; user can save or mark helpful
                      </h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-destructive/5 rounded-lg border border-destructive/20">
                    <div className="w-8 h-8 bg-destructive/20 rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">
                        If high-risk flags detected, escalate to emergency contacts or suggest professional care
                      </h4>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">About Team CSR</h2>
              <p className="text-xl text-muted-foreground">
                Dedicated to transforming youth mental health through innovative AI technology
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                  <CardContent className="pt-6">
                    <div className="text-center mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Users className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold">Team CSR</h3>
                      <p className="text-muted-foreground">Led by Chandan P L</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-primary" />
                        <span className="text-sm">chandan2914ac@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Target className="w-5 h-5 text-secondary" />
                        <span className="text-sm">Hackathon 2024 Participant</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Making mental wellness support accessible, private, and effective for every young person. We believe
                    that technology can bridge the gap between traditional mental health services and the immediate
                    needs of today's youth.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">Problem Statement</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    NURA addresses the youth mental wellness crisis by providing an AI-powered companion that offers
                    mood tracking, AI-assisted journaling, personalized coping strategies, and resource navigation in a
                    privacy-first, youth-friendly environment.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-sm">Privacy-First</h4>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                      <Brain className="w-6 h-6 text-secondary" />
                    </div>
                    <h4 className="font-semibold text-sm">AI-Powered</h4>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                      <Users className="w-6 h-6 text-accent" />
                    </div>
                    <h4 className="font-semibold text-sm">Youth-Focused</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience NURA</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Try our interactive demo and see how NURA can support your mental wellness journey
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Live Demo */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Interactive Demo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Try AI Journaling</h4>
                  <Textarea
                    placeholder="How are you feeling today? Share your thoughts..."
                    value={journalText}
                    onChange={(e) => setJournalText(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <Button onClick={handleJournalSubmit} className="w-full">
                    <Brain className="w-4 h-4 mr-2" />
                    Get AI Insights
                  </Button>
                </div>

                {aiResponse && (
                  <Card className="bg-secondary/5 border-secondary/20">
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Lightbulb className="w-4 h-4 text-secondary" />
                        <span className="font-medium text-sm">AI Insights</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{aiResponse}</p>
                    </CardContent>
                  </Card>
                )}

                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Launch Full Demo
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Play className="w-4 h-4 mr-2" />
                    Watch 2-Minute Walkthrough
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Crisis Support Demo */}
            <Card className="bg-gradient-to-br from-destructive/5 to-transparent border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Crisis Support Demo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-sm text-muted-foreground">
                  NURA provides immediate access to crisis support when you need it most.
                </p>

                <div className="space-y-3">
                  <Button className="w-full bg-destructive hover:bg-destructive/90">
                    <Phone className="w-4 h-4 mr-2" />
                    SOS - Call Crisis Hotline
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Text Crisis Support
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Users className="w-4 h-4 mr-2" />
                    Contact Emergency Contact
                  </Button>
                </div>

                <Card className="bg-muted/50">
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-sm mb-2">Available 24/7</h4>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span>Crisis Hotline: 988</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-3 h-3" />
                        <span>Text HOME to 741741</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        <span>Local resources available</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>

          {/* Hackathon Ask */}
          <div className="mt-16 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-secondary/5 to-accent/5 border-secondary/20">
              <CardContent className="pt-6">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">Hackathon Support Needed</h3>
                  <p className="text-muted-foreground">
                    Help us scale NURA's impact and reach more young people in need
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Clinical Validation Mentorship</h4>
                      <p className="text-sm text-muted-foreground">
                        Guidance from mental health professionals to validate our evidence-based approach
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Cloud Credits for GenAI</h4>
                      <p className="text-sm text-muted-foreground">
                        API access for enhanced personalization and advanced AI capabilities
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h2>
              <p className="text-xl text-muted-foreground">
                Ready to join the mental wellness revolution? Let's connect!
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <Input
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="min-h-[120px]"
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-8">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-sm text-muted-foreground">chandan2914ac@gmail.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                        <Github className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Project Repository</h3>
                        <p className="text-sm text-muted-foreground">Available upon request</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Hackathon 2024</h3>
                        <p className="text-sm text-muted-foreground">Team CSR - Mental Wellness Innovation</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  NURA
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your AI-powered mental wellness companion, designed with privacy and youth in mind.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Mood Tracking</li>
                <li>AI Journaling</li>
                <li>Coping Strategies</li>
                <li>Crisis Support</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Crisis Hotline: 988</li>
                <li>Text HOME to 741741</li>
                <li>Local Resources</li>
                <li>Emergency Contacts</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Team CSR</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Hackathon 2024</li>
                <li>Led by Chandan P L</li>
                <li>Mental Health Innovation</li>
                <li>Privacy-First AI</li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2024 NURA - Team CSR. Built for Hackathon 2024.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Hackathon Credits
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
