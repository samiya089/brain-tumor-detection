"use client"

import { AlertTriangle, CheckCircle2, Download, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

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

interface ResultPanelProps {
  result: PredictionResult
  imagePreview: string
  onNewScan: () => void
}

export function ResultPanel({ result, imagePreview, onNewScan }: ResultPanelProps) {
  const handleDownloadReport = () => {
    const report = `
NeuraScan - Brain Tumor Detection Report
=========================================
Date: ${new Date().toLocaleString()}

ANALYSIS RESULT
---------------
${result.tumorDetected ? `TUMOR DETECTED: ${result.tumorType}` : "NO TUMOR DETECTED"}
Confidence: ${result.confidence}%

DETAILED PROBABILITIES
----------------------
Glioma: ${result.probabilities.glioma}%
Meningioma: ${result.probabilities.meningioma}%
Pituitary: ${result.probabilities.pituitary}%
No Tumor: ${result.probabilities.noTumor}%

DISCLAIMER
----------
This analysis is for educational purposes only and should not be used for medical diagnosis.
Please consult a qualified medical professional for proper diagnosis and treatment.
    `.trim()

    const blob = new Blob([report], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `neurascan-report-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Main Result Card */}
      <Card className={cn(
        "border-2 transition-all duration-500",
        result.tumorDetected 
          ? "border-destructive/50 bg-destructive/5" 
          : "border-green-500/50 bg-green-500/5"
      )}>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Image Preview */}
            <div className="relative w-48 h-48 rounded-xl overflow-hidden border border-border shrink-0">
              <img
                src={imagePreview}
                alt="Analyzed MRI"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>

            {/* Result Info */}
            <div className="flex-1 text-center md:text-left">
              <div className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4",
                result.tumorDetected 
                  ? "bg-destructive/20 text-destructive" 
                  : "bg-green-500/20 text-green-400"
              )}>
                {result.tumorDetected ? (
                  <AlertTriangle className="h-5 w-5" />
                ) : (
                  <CheckCircle2 className="h-5 w-5" />
                )}
                <span className="font-semibold">
                  {result.tumorDetected ? "Tumor Detected" : "No Tumor Detected"}
                </span>
              </div>

              {result.tumorDetected && result.tumorType && (
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {result.tumorType} Tumor
                </h2>
              )}

              <p className="text-muted-foreground mb-4">
                Confidence: <span className="text-foreground font-semibold">{result.confidence}%</span>
              </p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Button onClick={onNewScan} variant="outline" className="border-primary/50 hover:bg-primary/10">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  New Scan
                </Button>
                <Button onClick={handleDownloadReport} className="glow-blue">
                  <Download className="mr-2 h-4 w-4" />
                  Download Report
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Probability Bars */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg">Detection Probabilities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ProbabilityBar 
            label="Glioma" 
            value={result.probabilities.glioma} 
            color="from-red-500 to-orange-500"
            isHighest={result.tumorType === "Glioma"}
          />
          <ProbabilityBar 
            label="Meningioma" 
            value={result.probabilities.meningioma} 
            color="from-purple-500 to-pink-500"
            isHighest={result.tumorType === "Meningioma"}
          />
          <ProbabilityBar 
            label="Pituitary" 
            value={result.probabilities.pituitary} 
            color="from-blue-500 to-cyan-500"
            isHighest={result.tumorType === "Pituitary"}
          />
          <ProbabilityBar 
            label="No Tumor" 
            value={result.probabilities.noTumor} 
            color="from-green-500 to-emerald-500"
            isHighest={!result.tumorDetected}
          />
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <p className="text-xs text-muted-foreground text-center px-4">
        This analysis is for educational purposes only and should not be used for medical diagnosis.
        Please consult a qualified medical professional for proper diagnosis and treatment.
      </p>
    </div>
  )
}

interface ProbabilityBarProps {
  label: string
  value: number
  color: string
  isHighest: boolean
}

function ProbabilityBar({ label, value, color, isHighest }: ProbabilityBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className={cn(
          "font-medium",
          isHighest ? "text-foreground" : "text-muted-foreground"
        )}>
          {label}
          {isHighest && <span className="ml-2 text-xs text-primary">(Highest)</span>}
        </span>
        <span className={cn(
          "font-mono",
          isHighest ? "text-foreground" : "text-muted-foreground"
        )}>
          {value}%
        </span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out",
            color,
            isHighest && "shadow-lg"
          )}
          style={{ 
            width: `${value}%`,
            boxShadow: isHighest ? `0 0 10px currentColor` : undefined
          }}
        />
      </div>
    </div>
  )
}
