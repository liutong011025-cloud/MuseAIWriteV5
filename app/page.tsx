"use client"

import { useState, useEffect } from "react"
import HomePage from "@/components/stages/home-page"
import WelcomePage from "@/components/stages/welcome-page"
import BookReviewWelcome from "@/components/stages/book-review-welcome"
import CharacterCreation from "@/components/stages/character-creation"
import CharacterCreationNoAi from "@/components/stages/character-creation-no-ai"
import PlotBrainstorm from "@/components/stages/plot-brainstorm"
import PlotBrainstormNoAi from "@/components/stages/plot-brainstorm-no-ai"
import StoryStructure from "@/components/stages/story-structure"
import StoryStructureNoAi from "@/components/stages/story-structure-no-ai"
import GuidedWriting from "@/components/stages/guided-writing"
import GuidedWritingNoAi from "@/components/stages/guided-writing-no-ai"
import StoryReview from "@/components/stages/story-review"
import LoginPage from "@/components/auth/login-page"
import Dashboard from "@/components/teacher/dashboard"
import PlanQuiz from "@/components/stages/plan-quiz"
import PlanResult from "@/components/stages/plan-result"
import WriteTypeSelection from "@/components/stages/write-type-selection"
import BookReviewTypeSelection from "@/components/stages/book-review-type-selection"
import BookSelection from "@/components/stages/book-selection"
import BookSelectionNoAi from "@/components/stages/book-selection-no-ai"
import BookReviewLoading from "@/components/stages/book-review-loading"
import BookReviewWriting from "@/components/stages/book-review-writing"
import BookReviewWritingNoAi from "@/components/stages/book-review-writing-no-ai"
import BookReviewComplete from "@/components/stages/book-review-complete"
import AboutPage from "@/components/stages/about-page"

export type Language = "en" | "zh"

export interface StoryState {
  character: {
    name: string
    age: number
    traits: string[]
    description: string
    imageUrl?: string
    species?: string
  } | null
  plot: {
    setting: string
    conflict: string
    goal: string
  } | null
  structure: {
    type: "freytag" | "threeAct" | "fichtean"
    outline: string[]
    imageUrl?: string
  } | null
  story: string
}

export default function Home() {
  const [user, setUser] = useState<{ username: string; role: 'teacher' | 'student'; noAi?: boolean } | null>(null)
  const [stage, setStage] = useState<"login" | "home" | "plan" | "planResult" | "writeTypeSelection" | "bookReviewWelcome" | "bookReviewTypeSelection" | "bookSelection" | "bookReviewLoading" | "bookReviewWriting" | "bookReviewComplete" | "bookReviewWritingNoAi" | "bookReviewCompleteNoAi" | "welcome" | "character" | "plot" | "structure" | "writing" | "review" | "dashboard" | "about">("login")
  const [language, setLanguage] = useState<Language>("en")
  const [planRecommendation, setPlanRecommendation] = useState<{
    type: "Story" | "Book Review" | "Letter"
    goal: string
    tips: string[]
    startPrompt: string
    skills?: string[]
    length?: string
    structure?: string[]
  } | null>(null)
  const [storyState, setStoryState] = useState<StoryState>({
    character: null,
    plot: null,
    structure: null,
    story: "",
  })
  const [bookReviewState, setBookReviewState] = useState<{
    reviewType: "recommendation" | "critical" | "literary" | null
    bookTitle: string | null
    structure: {
      type: "recommendation" | "critical" | "literary"
      outline: string[]
    } | null
    review: string
    bookCoverUrl?: string
    bookSummary?: string
  }>({
    reviewType: null,
    bookTitle: null,
    structure: null,
    review: "",
    bookCoverUrl: undefined,
    bookSummary: undefined,
  })

  // Hydration safety
  const [isReady, setIsReady] = useState(false)
  useEffect(() => {
    setIsReady(true)
    
    // 监听Header的Write!按钮点击事件
    const handleNavigateToWriteTypeSelection = () => {
      if (user) {
        setStage("writeTypeSelection")
      }
    }
    
    // 监听Header的Home按钮点击事件
    const handleNavigateToHome = () => {
      if (user) {
        setStage("home")
      }
    }
    
    // 监听Header的About us按钮点击事件
    const handleNavigateToAbout = () => {
      if (user) {
        setStage("about")
      }
    }
    
    window.addEventListener('navigateToWriteTypeSelection', handleNavigateToWriteTypeSelection)
    window.addEventListener('navigateToHome', handleNavigateToHome)
    window.addEventListener('navigateToAbout', handleNavigateToAbout)
    
    return () => {
      window.removeEventListener('navigateToWriteTypeSelection', handleNavigateToWriteTypeSelection)
      window.removeEventListener('navigateToHome', handleNavigateToHome)
      window.removeEventListener('navigateToAbout', handleNavigateToAbout)
    }
  }, [user])

  if (!isReady) return null

  const handleLogin = (user: { username: string; role: 'teacher' | 'student'; noAi?: boolean }) => {
    setUser(user)
    if (user.role === 'teacher') {
      setStage("dashboard")
    } else {
      setStage("home")
    }
  }
  
  const isNoAi = user?.noAi || false

  const handleCharacterCreate = (character: StoryState["character"]) => {
    setStoryState((prev) => ({ ...prev, character }))
    setStage("plot")
  }

  const handlePlotCreate = (plot: StoryState["plot"]) => {
    setStoryState((prev) => ({ ...prev, plot }))
    setStage("structure")
  }

  const handleStructureSelect = (structure: StoryState["structure"]) => {
    setStoryState((prev) => ({ ...prev, structure }))
    setStage("writing")
  }

  const handleStoryWrite = (story: string) => {
    setStoryState((prev) => ({ ...prev, story }))
    setStage("review")
  }

  const handleReset = () => {
    setStoryState({ character: null, plot: null, structure: null, story: "" })
    setStage("home")
  }

  const handleBackToStage = (targetStage: typeof stage) => {
    setStage(targetStage)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 via-pink-50 to-orange-50" data-stage={stage}>
      {stage === "login" && <div data-login-page><LoginPage onLogin={handleLogin} /></div>}
      {stage === "dashboard" && user?.role === 'teacher' && (
        <Dashboard onBack={() => setStage("home")} />
      )}
      {stage === "home" && user && (
        <HomePage
          onStartStory={() => setStage("welcome")}
          onStartBookReview={() => setStage("bookReviewWelcome")}
          onStartLetter={() => {
            // TODO: 后续实现 Letter 功能
            console.log("Letter coming soon")
          }}
          onStartPlan={() => {
            // 非AI用户直接进入文章类型选择，跳过问答题
            if (isNoAi) {
              setStage("writeTypeSelection")
            } else {
              setStage("plan")
            }
          }}
        />
      )}
      {stage === "plan" && user && !isNoAi && (
        <PlanQuiz
          onComplete={(recommendation) => {
            setPlanRecommendation(recommendation)
            setStage("planResult")
          }}
          onBack={() => setStage("home")}
          onSkipToSelection={() => setStage("writeTypeSelection")}
        />
      )}
      {stage === "planResult" && user && planRecommendation && !isNoAi && (
        <PlanResult
          recommendation={planRecommendation}
          onStart={() => {
            if (planRecommendation.type === "Story") {
              setStage("welcome")
            } else if (planRecommendation.type === "Book Review") {
              setStage("bookReviewWelcome")
            } else {
              console.log("Letter coming soon")
            }
          }}
          onBack={() => setStage("home")}
          onChooseOther={() => setStage("writeTypeSelection")}
        />
      )}
      {stage === "writeTypeSelection" && user && (
        <WriteTypeSelection
          onSelectStory={() => setStage("welcome")}
          onSelectBookReview={() => setStage("bookReviewWelcome")}
          onSelectLetter={() => {
            // TODO: 后续实现 Letter 功能
            console.log("Letter coming soon")
          }}
          onBack={() => setStage("home")}
        />
      )}
      {stage === "bookReviewWelcome" && user && (
        <BookReviewWelcome
          onStartBookReview={() => {
            setBookReviewState({ reviewType: null, bookTitle: null })
            setStage("bookReviewTypeSelection")
          }}
          onBack={() => setStage("home")}
        />
      )}
      {stage === "bookReviewTypeSelection" && user && (
        <BookReviewTypeSelection
          onSelectType={(type) => {
            setBookReviewState(prev => ({ ...prev, reviewType: type }))
            setStage("bookSelection")
          }}
          onBack={() => setStage("bookReviewWelcome")}
        />
      )}
      {stage === "bookSelection" && user && bookReviewState.reviewType && (
        isNoAi ? (
          <BookSelectionNoAi
            reviewType={bookReviewState.reviewType}
            onBookSelected={(bookTitle) => {
              // 为review类型生成默认结构
              const defaultStructures = {
                recommendation: {
                  type: "recommendation" as const,
                  outline: ["Introduction", "What I Loved", "Recommendation"],
                },
                critical: {
                  type: "critical" as const,
                  outline: ["Introduction", "Strengths", "Weaknesses", "Conclusion"],
                },
                literary: {
                  type: "literary" as const,
                  outline: ["Introduction", "Themes & Symbols", "Writing Style", "Conclusion"],
                },
              }
              setBookReviewState(prev => ({ 
                ...prev, 
                bookTitle,
                structure: defaultStructures[bookReviewState.reviewType!]
              }))
              // 非AI用户直接进入写作界面
              setStage("bookReviewWriting")
            }}
            onBack={() => setStage("bookReviewTypeSelection")}
          />
        ) : (
          <BookSelection
            reviewType={bookReviewState.reviewType}
            onBookSelected={(bookTitle) => {
              // 为review类型生成默认结构
              const defaultStructures = {
                recommendation: {
                  type: "recommendation" as const,
                  outline: ["Introduction", "What I Loved", "Recommendation"],
                },
                critical: {
                  type: "critical" as const,
                  outline: ["Introduction", "Strengths", "Weaknesses", "Conclusion"],
                },
                literary: {
                  type: "literary" as const,
                  outline: ["Introduction", "Themes & Symbols", "Writing Style", "Conclusion"],
                },
              }
              setBookReviewState(prev => ({ 
                ...prev, 
                bookTitle,
                structure: defaultStructures[bookReviewState.reviewType!]
              }))
              // AI用户进入loading界面
              setStage("bookReviewLoading")
            }}
            onBack={() => setStage("bookReviewTypeSelection")}
          />
        )
      )}
      {stage === "bookReviewLoading" && user && bookReviewState.reviewType && bookReviewState.bookTitle && bookReviewState.structure && (
        <BookReviewLoading
          reviewType={bookReviewState.reviewType}
          bookTitle={bookReviewState.bookTitle}
          structure={bookReviewState.structure}
          onCoverReady={(bookCoverUrl, bookSummary) => {
            setBookReviewState(prev => ({ ...prev, bookCoverUrl, bookSummary }))
            setStage("bookReviewWriting")
          }}
          onBack={() => setStage("bookSelection")}
        />
      )}
      {stage === "bookReviewWriting" && user && bookReviewState.reviewType && bookReviewState.bookTitle && bookReviewState.structure && (
        <BookReviewWriting
          reviewType={bookReviewState.reviewType}
          bookTitle={bookReviewState.bookTitle}
          structure={bookReviewState.structure}
          initialCoverUrl={bookReviewState.bookCoverUrl}
          initialBookSummary={bookReviewState.bookSummary}
          onReviewWrite={(review, bookCoverUrl) => {
            setBookReviewState(prev => ({ ...prev, review, bookCoverUrl: bookCoverUrl || prev.bookCoverUrl }))
            setStage("bookReviewComplete")
          }}
          onBack={() => setStage("bookReviewLoading")}
          userId={user.username}
        />
      )}
      {(stage === "bookReviewComplete" || stage === "bookReviewCompleteNoAi") && user && bookReviewState.review && (
        <BookReviewComplete
          reviewType={bookReviewState.reviewType!}
          bookTitle={bookReviewState.bookTitle!}
          review={bookReviewState.review}
          bookCoverUrl={bookReviewState.bookCoverUrl}
          isNoAi={isNoAi}
          onReset={() => {
            setBookReviewState({ reviewType: null, bookTitle: null, structure: null, review: "", bookCoverUrl: undefined, bookSummary: undefined })
            setStage("home")
          }}
          onBack={() => setStage(stage === "bookReviewCompleteNoAi" ? "bookReviewWritingNoAi" : "bookReviewWriting")}
          userId={user.username}
        />
      )}
      {stage === "welcome" && user && (
        <WelcomePage
          language={language}
          onLanguageChange={setLanguage}
          onStart={() => setStage("character")}
          onBack={() => setStage("home")}
          userId={user.username}
        />
      )}
      {stage === "character" && user && (
        isNoAi ? (
          <CharacterCreationNoAi
            language={language}
            onCharacterCreate={handleCharacterCreate}
            onBack={() => setStage("welcome")}
            userId={user.username}
          />
        ) : (
          <CharacterCreation
            language={language}
            onCharacterCreate={handleCharacterCreate}
            onBack={() => setStage("welcome")}
            userId={user.username}
          />
        )
      )}
      {stage === "plot" && user && (
        isNoAi ? (
          <PlotBrainstormNoAi
            language={language}
            character={storyState.character}
            onPlotCreate={handlePlotCreate}
            onBack={() => setStage("character")}
            userId={user.username}
          />
        ) : (
          <PlotBrainstorm
            language={language}
            character={storyState.character}
            onPlotCreate={handlePlotCreate}
            onBack={() => setStage("character")}
            userId={user.username}
          />
        )
      )}
      {stage === "structure" && user && (
        isNoAi ? (
          <StoryStructureNoAi
            language={language}
            plot={storyState.plot}
            character={storyState.character}
            onStructureSelect={handleStructureSelect}
            onBack={() => setStage("plot")}
            userId={user.username}
          />
        ) : (
          <StoryStructure
            language={language}
            plot={storyState.plot}
            character={storyState.character}
            onStructureSelect={handleStructureSelect}
            onBack={() => setStage("plot")}
            userId={user.username}
          />
        )
      )}
      {stage === "writing" && user && (
        isNoAi ? (
          <GuidedWritingNoAi
            language={language}
            storyState={storyState}
            onStoryWrite={handleStoryWrite}
            onBack={() => setStage("structure")}
            userId={user.username}
          />
        ) : (
          <GuidedWriting
            language={language}
            storyState={storyState}
            onStoryWrite={handleStoryWrite}
            onBack={() => setStage("structure")}
            userId={user.username}
          />
        )
      )}
      {stage === "review" && user && (
        <StoryReview
          language={language}
          storyState={storyState}
          onReset={handleReset}
          onEdit={(targetStage) => handleBackToStage(targetStage)}
          onBack={() => setStage("writing")}
          userId={user.username}
        />
      )}
      {stage === "about" && user && (
        <AboutPage />
      )}
    </main>
  )
}
