import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Book, 
  BookOpen, 
  Activity, 
  Users, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRightLeft,
  GraduationCap,
  Globe,
  Award,
  BookMarked,
  Search,
  ArrowLeft,
  X,
  Star,
  Zap,
  LayoutGrid,
  Info,
  ChevronLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { toast, Toaster } from "sonner";
import { grammarModules } from "@/data/grammarData";
import { GrammarModule, GrammarRule } from "@/types";

const IconMap: Record<string, any> = {
  Book: Book,
  Activity: Activity,
  Users: Users,
  Star: Star,
  Zap: Zap,
};

function App() {
  const [activeModule, setActiveModule] = useState<GrammarModule | null>(null);
  const [language, setLanguage] = useState<"en" | "or">("en");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [showExplanation, setShowExplanation] = useState<number | null>(null);

  const filteredModules = useMemo(() => {
    return grammarModules.filter((module) => {
      const title = language === "en" ? module.titleEn : module.titleOr;
      return title.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [searchQuery, language]);

  const toggleLanguage = () => {
    const newLang = language === "en" ? "or" : "en";
    setLanguage(newLang);
    toast.info(newLang === "or" ? "Afaan Oromootti jijjiirameera!" : "Switched to English!");
  };

  const handleQuizAnswer = (index: number, correct: number) => {
    if (showExplanation !== null) return;
    
    setShowExplanation(index);
    if (index === correct) {
      setScore((prev) => prev + 1);
      toast.success(language === "en" ? "Correct!" : "Sirrii dha!");
    } else {
      toast.error(language === "en" ? "Oops! That's not quite right." : "Kufaatii! Kun sirrii miti.");
    }
  };

  const nextQuestion = () => {
    if (activeModule && currentQuizIndex < activeModule.quizzes.length - 1) {
      setCurrentQuizIndex((prev) => prev + 1);
      setShowExplanation(null);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuizIndex(0);
    setScore(0);
    setQuizComplete(false);
    setShowExplanation(null);
  };

  const handleModuleClick = (module: GrammarModule) => {
    setActiveModule(module);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Toaster position="top-center" richColors />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/70 backdrop-blur-xl transition-all">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setActiveModule(null)}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200 transition-transform group-hover:scale-110">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-900 leading-none">
                Oromo<span className="text-blue-600">Grammar</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest mt-1">
                {language === "en" ? "Learning Hub" : "Wiirtuu Barumsaa"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleLanguage}
              className="rounded-full hover:bg-blue-50 text-slate-600 font-medium"
            >
              <Globe className="h-4 w-4 mr-2 text-blue-600" />
              <span className="hidden sm:inline">{language === "en" ? "English" : "Afaan Oromo"}</span>
              <span className="sm:hidden">{language === "en" ? "EN" : "OR"}</span>
            </Button>
            <Button 
              size="sm" 
              className="rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-md shadow-slate-200 px-5"
              onClick={() => {
                const modSec = document.getElementById("modules");
                if (modSec) modSec.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {language === "en" ? "Start Learning" : "Jalqabi"}
            </Button>
          </div>
        </div>
      </nav>

      <main>
        <AnimatePresence mode="wait">
          {!activeModule ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Hero Section */}
              <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-40">
                {/* Background Decoration */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-7xl h-[600px] opacity-40 bg-[radial-gradient(ellipse_at_top,theme(colors.blue.100),transparent_50%)]" />
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
                <div className="absolute top-1/2 -left-24 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50" />

                <div className="container mx-auto px-4">
                  <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="text-center lg:text-left space-y-8">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <Badge variant="secondary" className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 border-blue-100 font-semibold mb-6">
                          <span className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                            {language === "en" ? "Bilingual Learning Platform" : "Platformii Barumsaa Afaan Lamaa"}
                          </span>
                        </Badge>
                        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                          {language === "en" ? (
                            <>Master <span className="text-blue-600 relative inline-block">
                              Afaan Oromo
                              <svg className="absolute -bottom-2 left-0 w-full h-3 text-blue-200 -z-10" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none"><path d="M0 10C50 2 150 2 200 10" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/></svg>
                            </span> & English</>
                          ) : (
                            <>Afaan Oromoo fi Ingiliffa <span className="text-blue-600">Gadi Fageenyaan</span> Baradhu</>
                          )}
                        </h1>
                      </motion.div>

                      <motion.p 
                        className="text-xl text-slate-500 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {language === "en" 
                          ? "Unlock the beauty of Afaan Oromo and English grammar through comparative lessons and interactive exercises built for everyone."
                          : "Seerota afaanota lamaanii wal bira qabuun baradhu, madaalliiwwan adda addaa hojjechuun dandeettii kee guddisi." }
                      </motion.p>

                      <motion.div 
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <Button 
                          size="lg" 
                          className="rounded-2xl h-16 px-10 text-lg bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all hover:-translate-y-1"
                          onClick={() => {
                            const modSec = document.getElementById("modules");
                            if (modSec) modSec.scrollIntoView({ behavior: "smooth" });
                          }}
                        >
                          {language === "en" ? "Explore Lessons" : "Barumsa Ilaali"}
                          <ChevronRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="lg" className="rounded-2xl h-16 px-10 text-lg border-slate-200 bg-white hover:bg-slate-50 transition-all">
                          {language === "en" ? "Quick Guide" : "Qajeelcha Gabaabaa"}
                        </Button>
                      </motion.div>
                    </div>
                    
                    <motion.div 
                      className="relative"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                    >
                      <div className="relative z-10 p-4 bg-white rounded-[2.5rem] shadow-2xl border border-slate-100">
                        <img 
                          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/50ab8c2e-e14c-4dc3-867a-61ca428d8722/hero-student-87f10413-1776078587119.webp" 
                          alt="Language Student"
                          className="rounded-[2rem] w-full h-auto object-cover aspect-[4/3]"
                        />
                        {/* Stats Floating Card */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 max-w-[200px] hidden sm:block">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="h-8 w-8 rounded-lg bg-green-100 flex items-center justify-center">
                              <CheckCircle2 className="h-5 w-5 text-green-600" />
                            </div>
                            <span className="text-xs font-bold text-slate-800">Progress Tracker</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-green-500 h-full w-[70%]" />
                          </div>
                          <p className="text-[10px] text-slate-400 mt-2 font-medium">70% Concepts Mastered</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Grammar Explorer */}
              <section id="modules" className="py-24 bg-white">
                <div className="container mx-auto px-4">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="max-w-xl space-y-4">
                      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                        {language === "en" ? "Grammar Explorer" : "Seerluga Qoradhu"}
                      </h2>
                      <p className="text-slate-500 text-lg leading-relaxed">
                        {language === "en" 
                          ? "Dive into specific categories to master the foundations of both languages." 
                          : "Kutaalee seerluga adda addaa barachuun dandeettii kee mirkaneeffadhu." }
                      </p>
                    </div>

                    <div className="relative w-full md:w-80 group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                      <Input 
                        placeholder={language === "en" ? "Search grammar topics..." : "Mata-duree barbaadi..."}
                        className="pl-11 h-12 rounded-xl border-slate-200 focus:ring-blue-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      {searchQuery && (
                        <button 
                          onClick={() => setSearchQuery("")}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                      {filteredModules.length > 0 ? (
                        filteredModules.map((module, idx) => {
                          const Icon = IconMap[module.icon] || Book;
                          return (
                            <motion.div
                              layout
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.2, delay: idx * 0.05 }}
                              key={module.id}
                            >
                              <Card 
                                className="group h-full relative overflow-hidden cursor-pointer border-slate-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-300 rounded-[2rem]"
                                onClick={() => handleModuleClick(module)}
                              >
                                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 transition-transform group-hover:translate-x-1">
                                    <ChevronRight className="h-5 w-5" />
                                  </div>
                                </div>
                                <CardHeader className="pt-10 px-8 pb-4">
                                  <div className="h-16 w-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                    <Icon className="h-8 w-8" />
                                  </div>
                                  <CardTitle className="text-2xl font-bold tracking-tight mb-2">
                                    {language === "en" ? module.titleEn : module.titleOr}
                                  </CardTitle>
                                  <CardDescription className="text-slate-400 font-medium">
                                    {module.rules.length} {language === "en" ? "Lessons" : "Barumsa"} \u2022 {module.quizzes.length} {language === "en" ? "Quizzes" : "Qormaata"}
                                  </CardDescription>
                                </CardHeader>
                                <CardContent className="px-8 pb-10">
                                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-50">
                                    {module.rules.slice(0, 2).map((r) => (
                                      <Badge key={r.id} variant="secondary" className="bg-blue-50/50 text-blue-600 hover:bg-blue-100 transition-colors border-none py-1.5 px-3">
                                        {language === "en" ? r.titleEn : r.titleOr}
                                      </Badge>
                                    ))}
                                    {module.rules.length > 2 && (
                                      <span className="text-xs text-slate-400 font-medium self-center">+{module.rules.length - 2} more</span>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            </motion.div>
                          );
                        })
                      ) : (
                        <div className="col-span-full py-20 text-center space-y-4">
                          <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                            <Search className="h-10 w-10" />
                          </div>
                          <p className="text-slate-500 font-medium">{language === "en" ? "No topics found matching your search." : "Waan barbaaddan hin arganne."}</p>
                          <Button variant="link" onClick={() => setSearchQuery("")} className="text-blue-600">
                            {language === "en" ? "Clear search" : "Qulqulleessi"}
                          </Button>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </section>

              {/* Quick Comparison Section */}
              <section className="py-24 bg-slate-900 overflow-hidden relative">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                  <div className="max-w-4xl mx-auto">
                    <div className="text-center space-y-4 mb-16">
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-4 py-1.5 rounded-full">
                        {language === "en" ? "Comparison Tool" : "Meeshaa Wal Bira Qabduu"}
                      </Badge>
                      <h2 className="text-3xl sm:text-5xl font-bold text-white">
                        {language === "en" ? "Structural Comparison" : "Garaagarummaa Caasaa"}
                      </h2>
                      <p className="text-slate-400 text-lg">
                        {language === "en" 
                          ? "Understand the fundamental differences in sentence structure between the two languages." 
                          : "Caasaa sentence afaanota lamaanii gidduu jiru salphaatti hubadhu." }
                      </p>
                    </div>

                    <div className="grid gap-8">
                      <Card className="bg-white/5 backdrop-blur-md border-white/10 overflow-hidden group hover:bg-white/[0.08] transition-all">
                        <div className="grid md:grid-cols-2">
                          <div className="p-8 border-r border-white/10">
                            <div className="flex justify-between items-center mb-6">
                              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">English (SVO)</span>
                              <Badge className="bg-blue-500/20 text-blue-400">Subject + Verb + Object</Badge>
                            </div>
                            <div className="space-y-4">
                              <p className="text-2xl font-semibold text-white">I (S) am drinking (V) water (O).</p>
                              <p className="text-slate-500 text-sm">The action (verb) follows the subject.</p>
                            </div>
                          </div>
                          <div className="p-8 bg-blue-600/10">
                            <div className="flex justify-between items-center mb-6">
                              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">Afaan Oromo (SOV)</span>
                              <Badge className="bg-blue-500/20 text-blue-400">Subject + Object + Verb</Badge>
                            </div>
                            <div className="space-y-4">
                              <p className="text-2xl font-semibold text-white">Ani (S) bishaan (O) dhugaan jira (V).</p>
                              <p className="text-slate-500 text-sm">The action (verb) usually comes at the end.</p>
                            </div>
                          </div>
                        </div>
                      </Card>

                      <div className="flex justify-center">
                        <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 ring-4 ring-slate-900">
                          <ArrowRightLeft className="h-6 w-6" />
                        </div>
                      </div>

                      <Card className="bg-white/5 backdrop-blur-md border-white/10 overflow-hidden group hover:bg-white/[0.08] transition-all">
                        <div className="grid md:grid-cols-2">
                          <div className="p-8 border-r border-white/10">
                            <div className="flex justify-between items-center mb-6">
                              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">Adjectives (EN)</span>
                              <Badge className="bg-blue-500/20 text-blue-400">Adj + Noun</Badge>
                            </div>
                            <p className="text-2xl font-semibold text-white">Beautiful (Adj) girl (Noun).</p>
                          </div>
                          <div className="p-8 bg-blue-600/10">
                            <div className="flex justify-between items-center mb-6">
                              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">Adjectives (OR)</span>
                              <Badge className="bg-blue-500/20 text-blue-400">Noun + Adj</Badge>
                            </div>
                            <p className="text-2xl font-semibold text-white">Intala (Noun) bareedduu (Adj).</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="container mx-auto px-4 py-12 pb-24"
            >
              <div className="max-w-5xl mx-auto">
                <button 
                  onClick={() => { setActiveModule(null); resetQuiz(); }}
                  className="group mb-12 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center transition-all group-hover:-translate-x-1">
                    <ArrowLeft className="h-5 w-5" />
                  </div>
                  {language === "en" ? "Back to Dashboard" : "Deebi'i"}
                </button>

                <div className="grid lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2 space-y-12">
                    <header className="space-y-6">
                      <div className="flex items-center gap-5">
                        <div className="h-16 w-16 rounded-[1.25rem] bg-blue-600 text-white flex items-center justify-center shadow-xl shadow-blue-100">
                          {React.createElement(IconMap[activeModule.icon] || Book, { className: "h-8 w-8" })}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="border-blue-100 text-blue-600">Grammar Module</Badge>
                          </div>
                          <h1 className="text-4xl font-bold text-slate-900">
                            {language === "en" ? activeModule.titleEn : activeModule.titleOr}
                          </h1>
                        </div>
                      </div>
                    </header>

                    <Tabs defaultValue="lessons" className="w-full">
                      <TabsList className="bg-slate-100/80 p-1.5 rounded-2xl mb-10 w-full sm:w-auto grid grid-cols-2">
                        <TabsTrigger value="lessons" className="rounded-xl px-8 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">
                          <BookMarked className="h-4 w-4 mr-2" />
                          {language === "en" ? "Study Guide" : "Barnoota"}
                        </TabsTrigger>
                        <TabsTrigger value="quiz" className="rounded-xl px-8 py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">
                          <Award className="h-4 w-4 mr-2" />
                          {language === "en" ? "Practice Quiz" : "Madaallii"}
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="lessons" className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {activeModule.rules.map((rule, ridx) => (
                          <motion.div
                            key={rule.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: ridx * 0.1 }}
                          >
                            <Card className="border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow rounded-[1.5rem]">
                              <CardHeader className="bg-slate-50/50 border-b border-slate-100/60 p-8">
                                <div className="flex items-center gap-3 mb-2">
                                  <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">
                                    {ridx + 1}
                                  </div>
                                  <CardTitle className="text-2xl font-bold">
                                    {language === "en" ? rule.titleEn : rule.titleOr}
                                  </CardTitle>
                                </div>
                                <div className="pl-9">
                                  <p className="text-slate-500 leading-relaxed max-w-2xl">
                                    {language === "en" ? rule.descriptionEn : rule.descriptionOr}
                                  </p>
                                </div>
                              </CardHeader>
                              <CardContent className="p-8 space-y-8">
                                <div className="space-y-6">
                                  <h4 className="font-bold text-slate-900 flex items-center gap-2 text-lg">
                                    <LayoutGrid className="h-5 w-5 text-blue-600" />
                                    {language === "en" ? "Bilingual Examples" : "Fakkeenyota"}
                                  </h4>
                                  <div className="grid gap-4">
                                    {rule.examples.map((ex, idx) => (
                                      <div key={idx} className="grid md:grid-cols-2 gap-4">
                                        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:border-blue-100 transition-colors">
                                          <div className="flex items-center justify-between mb-3">
                                            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">English</span>
                                            <div className="h-1.5 w-1.5 rounded-full bg-slate-200" />
                                          </div>
                                          <p className="text-lg font-bold text-slate-900 mb-2">{ex.english}</p>
                                          {ex.explanationEn && (
                                            <div className="flex items-start gap-2 text-sm text-slate-500 mt-3 pt-3 border-t border-slate-50 italic">
                                              <Info className="h-4 w-4 shrink-0 mt-0.5" />
                                              <p>{ex.explanationEn}</p>
                                            </div>
                                          )}
                                        </div>
                                        <div className="bg-blue-50/30 border border-blue-100/50 rounded-2xl p-6 shadow-sm hover:border-blue-200 transition-colors">
                                          <div className="flex items-center justify-between mb-3">
                                            <span className="text-[10px] font-bold uppercase text-blue-400 tracking-widest">Afaan Oromo</span>
                                            <div className="h-1.5 w-1.5 rounded-full bg-blue-300" />
                                          </div>
                                          <p className="text-lg font-bold text-slate-900 mb-2">{ex.afaanOromo}</p>
                                          {ex.explanationOr && (
                                            <div className="flex items-start gap-2 text-sm text-blue-600/70 mt-3 pt-3 border-t border-blue-100/50 italic">
                                              <Info className="h-4 w-4 shrink-0 mt-0.5" />
                                              <p>{ex.explanationOr}</p>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        ))}
                      </TabsContent>

                      <TabsContent value="quiz" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {activeModule.quizzes.length > 0 ? (
                          <div className="max-w-2xl mx-auto py-8">
                            {!quizComplete ? (
                              <div className="space-y-10">
                                <div className="space-y-4">
                                  <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                                      {language === "en" ? "Question" : "Gaaffii"} {currentQuizIndex + 1} of {activeModule.quizzes.length}
                                    </span>
                                    <Badge className="bg-blue-600 rounded-full px-4 py-1">{score} / {activeModule.quizzes.length}</Badge>
                                  </div>
                                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div 
                                      className="h-full bg-blue-600"
                                      initial={{ width: 0 }}
                                      animate={{ width: `${((currentQuizIndex + 1) / activeModule.quizzes.length) * 100}%` }}
                                      transition={{ duration: 0.5 }}
                                    />
                                  </div>
                                </div>
                                
                                <div className="space-y-8">
                                  <h3 className="text-3xl font-bold text-slate-900 leading-tight">
                                    {activeModule.quizzes[currentQuizIndex].question}
                                  </h3>
                                  
                                  <div className="grid gap-4">
                                    {activeModule.quizzes[currentQuizIndex].options.map((option, idx) => (
                                      <button
                                        key={idx}
                                        onClick={() => handleQuizAnswer(idx, activeModule.quizzes[currentQuizIndex].correctAnswer)}
                                        disabled={showExplanation !== null}
                                        className={`
                                          group w-full p-6 rounded-2xl text-left transition-all duration-300 border-2 text-lg font-medium
                                          ${showExplanation === null 
                                            ? "border-slate-100 bg-white hover:border-blue-600 hover:shadow-xl hover:-translate-y-0.5" 
                                            : showExplanation === idx
                                              ? idx === activeModule.quizzes[currentQuizIndex].correctAnswer
                                                ? "border-green-500 bg-green-50 text-green-900"
                                                : "border-red-500 bg-red-50 text-red-900"
                                              : idx === activeModule.quizzes[currentQuizIndex].correctAnswer
                                                ? "border-green-500 bg-green-50 text-green-900 scale-[1.02] shadow-lg"
                                                : "border-slate-100 opacity-40"
                                          }
                                        `}
                                      >
                                        <div className="flex items-center justify-between">
                                          <span>{option}</span>
                                          <div className="flex items-center">
                                            {showExplanation !== null && idx === activeModule.quizzes[currentQuizIndex].correctAnswer && (
                                              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                                <CheckCircle2 className="h-5 w-5" />
                                              </div>
                                            )}
                                            {showExplanation === idx && idx !== activeModule.quizzes[currentQuizIndex].correctAnswer && (
                                              <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                                                <X className="h-5 w-5" />
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </button>
                                    ))}
                                  </div>

                                  <AnimatePresence>
                                    {showExplanation !== null && (
                                      <motion.div 
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-blue-50/50 border border-blue-100/50 p-8 rounded-[2rem] space-y-6"
                                      >
                                        <div className="flex gap-4">
                                          <div className="h-10 w-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                            <Info className="h-6 w-6" />
                                          </div>
                                          <div>
                                            <h4 className="font-bold text-slate-900 mb-2">Explanation</h4>
                                            <p className="text-slate-600 leading-relaxed">
                                              {activeModule.quizzes[currentQuizIndex].explanation}
                                            </p>
                                          </div>
                                        </div>
                                        <Button 
                                          onClick={nextQuestion} 
                                          className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-2xl h-14 font-bold text-lg transition-all"
                                        >
                                          {currentQuizIndex < activeModule.quizzes.length - 1 
                                            ? (language === "en" ? "Next Question" : "Gaaffii Itti Aanu") 
                                            : (language === "en" ? "See Results" : "Xumuri")
                                          }
                                          <ChevronRight className="ml-2 h-5 w-5" />
                                        </Button>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              </div>
                            ) : (
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center space-y-10 py-16 bg-white rounded-[3rem] shadow-2xl border border-slate-100 px-10"
                              >
                                <div className="relative mx-auto w-32 h-32">
                                  <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20" />
                                  <div className="relative h-32 w-32 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-blue-200">
                                    <Award className="h-16 w-16" />
                                  </div>
                                </div>
                                <div className="space-y-4">
                                  <h2 className="text-4xl font-bold text-slate-900">
                                    {language === "en" ? "Great Job!" : "Baay'ee Gaarii!"}
                                  </h2>
                                  <p className="text-xl text-slate-500 font-medium">
                                    {language === "en" 
                                      ? `You correctly answered ${score} out of ${activeModule.quizzes.length} questions.` 
                                      : `Gaaffii ${activeModule.quizzes.length} keessaa ${score} deebifteerta.`}
                                  </p>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                  <Button onClick={resetQuiz} variant="outline" className="rounded-2xl h-16 font-bold text-lg border-slate-200 hover:bg-slate-50">
                                    <ChevronLeft className="mr-2 h-5 w-5" />
                                    {language === "en" ? "Try Again" : "Irra Deebi'i"}
                                  </Button>
                                  <Button onClick={() => setActiveModule(null)} className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl h-16 font-bold text-lg shadow-xl shadow-blue-100">
                                    {language === "en" ? "Finish Module" : "Xumuri"}
                                  </Button>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        ) : (
                          <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                            <Zap className="h-16 w-16 text-slate-300 mx-auto mb-6" />
                            <h3 className="text-2xl font-bold text-slate-400">
                              {language === "en" ? "Quizzes Coming Soon" : "Qormaata dhiyootti..."}
                            </h3>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </div>

                  <aside className="space-y-8">
                    <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-none shadow-2xl shadow-blue-200 rounded-[2rem] overflow-hidden relative">
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Activity className="h-24 w-24" />
                      </div>
                      <CardHeader className="p-8 relative z-10">
                        <CardTitle className="text-xl">{language === "en" ? "Your Learning Pace" : "Adeemsa Kee"}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-8 pt-0 space-y-6 relative z-10">
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm font-bold">
                            <span className="uppercase tracking-widest opacity-70">Mastery</span>
                            <span>{Math.round((score / (activeModule.quizzes.length || 1)) * 100)}%</span>
                          </div>
                          <div className="h-2.5 bg-blue-400/30 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                              style={{ width: `${(score / (activeModule.quizzes.length || 1)) * 100}%` }}
                            />
                          </div>
                        </div>
                        <p className="text-sm text-blue-50 leading-relaxed font-medium">
                          {language === "en" 
                            ? "Consistency is key! Try to review at least one rule every day to solidify your memory." 
                            : "Guyyaa guyyaatti seera tokko tokko irra deebi'uun dandeettii kee cimsi."}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-100 rounded-[2rem] shadow-sm bg-white p-2">
                      <CardHeader className="px-6 pt-6 pb-2">
                        <CardTitle className="text-lg font-bold flex items-center gap-2">
                          <Star className="h-5 w-5 text-amber-500" />
                          {language === "en" ? "Language Tips" : "Gorsa Afaanii"}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="px-6 pb-6 space-y-4">
                        <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 group hover:bg-slate-100 transition-colors">
                          <div className="h-8 w-8 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          </div>
                          <p className="text-sm text-slate-600 font-medium">
                            {language === "en" 
                              ? "Afaan Oromo is an agglutinative language, suffixes change the meaning." 
                              : "Afaan Oromoo afaan suffixes irratti hirkatu dha."}
                          </p>
                        </div>
                        <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 group hover:bg-slate-100 transition-colors">
                          <div className="h-8 w-8 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                            <Globe className="h-4 w-4 text-blue-500" />
                          </div>
                          <p className="text-sm text-slate-600 font-medium">
                            {language === "en" 
                              ? "Compare sentences side-by-side to notice the word order shifts." 
                              : "Sentence-ota wal bira qabuun tartiiba jechootaa hubadhu."}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </aside>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">
                  Oromo<span className="text-blue-600">Grammar</span>
                </span>
              </div>
              <p className="text-slate-500 text-lg leading-relaxed max-w-sm">
                {language === "en" 
                  ? "A modern platform dedicated to bridging the language gap through grammar excellence." 
                  : "Platformii ammayyaa seerluga afaanotaa wal barsiisuuf qophaa'e."}
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Resources</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Grammar Rules</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Practice Quizzes</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Vocabulary</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm">\u00a9 {new Date().getFullYear()} OromoGrammar Hub. All rights reserved.</p>
            <div className="flex gap-6">
              <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                <Globe className="h-4 w-4" />
              </div>
              <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                <Users className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;