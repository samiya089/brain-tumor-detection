"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { UploadBox } from "@/components/upload-box"
import { AnalysisLoader } from "@/components/analysis-loader"
import { ResultPanel } from "@/components/result-panel"
import { Button } from "@/components/ui/button"
import { Brain, Scan } from "lucide-react"
// auth protection removed for demo

interface PredictionResult {
  tumorDetected: boolean
  tumorType: string | null
  confidence: number
  probabilities: {
    glioma: number
    meningioma: number
    pituitary: number
    noTumor: number
  }
}

export default function ScanPage() {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)

  const handleImageUpload = (file: File, preview: string) => {
    setImageFile(file)
    setImagePreview(preview)
    setResult(null)
  }

  const handleClearImage = () => {
    setImageFile(null)
    setImagePreview(null)
    setResult(null)
  }

  const handleAnalyze = async () => {
    if (!imageFile) return

    setIsAnalyzing(true)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("image", imageFile)

      const response = await fetch("/api/predict", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Analysis failed")
      }

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("[v0] Analysis error:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleNewScan = () => {
    setImageFile(null)
    setImagePreview(null)
    setResult(null)
    setIsAnalyzing(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-4">
              <Brain className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">Neural Analysis</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              MRI Brain <span className="gradient-text">Scan Analysis</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Upload your MRI scan below and our AI will analyze it for potential brain tumors.
              Results include tumor type classification and confidence metrics.
            </p>
          </div>

          {/* Content */}
          {isAnalyzing ? (
            <AnalysisLoader />
          ) : result && imagePreview ? (
            <ResultPanel 
              result={result} 
              imagePreview={imagePreview} 
              onNewScan={handleNewScan}
            />
          ) : (
            <div className="space-y-8">
              <UploadBox 
                onImageUpload={handleImageUpload}
                preview={imagePreview}
                onClear={handleClearImage}
              />

              {imagePreview && (
                <div className="flex justify-center">
                  <Button 
                    onClick={handleAnalyze}
                    size="lg"
                    className="px-8 py-6 text-lg glow-blue hover:glow-purple transition-all duration-500"
                  >
                    <Scan className="mr-2 h-5 w-5" />
                    Analyze Scan
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Instructions */}
          {!isAnalyzing && !result && (
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="text-center p-6 rounded-xl border border-border/50 bg-card/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">1</span>
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Upload</h3>
                <p className="text-sm text-muted-foreground">Upload your MRI scan in JPG or PNG format</p>
              </div>
              <div className="text-center p-6 rounded-xl border border-border/50 bg-card/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">2</span>
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Analyze</h3>
                <p className="text-sm text-muted-foreground">Click analyze and let our AI process the scan</p>
              </div>
              <div className="text-center p-6 rounded-xl border border-border/50 bg-card/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">3</span>
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Results</h3>
                <p className="text-sm text-muted-foreground">Get detailed analysis with confidence metrics</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
