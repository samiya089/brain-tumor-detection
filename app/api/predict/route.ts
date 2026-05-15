import { NextRequest, NextResponse } from "next/server"

// Tumor types
const tumorTypes = ["Glioma", "Meningioma", "Pituitary"] as const

// Simulate AI processing delay
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Generate random probabilities that sum to 100
function generateProbabilities() {
  // Generate 4 random numbers
  const random = Array.from({ length: 4 }, () => Math.random())
  const sum = random.reduce((a, b) => a + b, 0)
  
  // Normalize to sum to 100
  const normalized = random.map((r) => Math.round((r / sum) * 100))
  
  // Adjust for rounding errors
  const currentSum = normalized.reduce((a, b) => a + b, 0)
  normalized[0] += 100 - currentSum
  
  return {
    glioma: normalized[0],
    meningioma: normalized[1],
    pituitary: normalized[2],
    noTumor: normalized[3],
  }
}

export async function POST(request: NextRequest) {
  try {
    // Simulate processing time (3-5 seconds)
    const processingTime = Math.random() * 2000 + 3000
    await delay(processingTime)

    // Get the form data (image is sent but not actually processed in mock)
    const formData = await request.formData()
    const image = formData.get("image")

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      )
    }

    // Generate mock prediction
    const probabilities = generateProbabilities()
    
    // Find the highest probability
    const probs = [
      { type: "Glioma", value: probabilities.glioma },
      { type: "Meningioma", value: probabilities.meningioma },
      { type: "Pituitary", value: probabilities.pituitary },
      { type: null, value: probabilities.noTumor },
    ]
    
    const highest = probs.reduce((prev, current) => 
      current.value > prev.value ? current : prev
    )
    
    const tumorDetected = highest.type !== null
    const tumorType = highest.type
    const confidence = highest.value

    return NextResponse.json({
      tumorDetected,
      tumorType,
      confidence,
      probabilities,
    })
  } catch (error) {
    console.error("Prediction error:", error)
    return NextResponse.json(
      { error: "Failed to analyze image" },
      { status: 500 }
    )
  }
}
