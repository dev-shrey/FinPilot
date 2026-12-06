import React, { useState } from 'react'
import { askGemini } from '../utils/gemini'

const STORAGE_KEY = "finpilot_ai_chat"

const quickQuestions = [
  "How much can I save",
  "How much can I save",
  "How much can I save",
  "How much can I save",
]

const welcomeMessage = {
  role:"assistant",
  text:"Hey I'm your finpilot ai "
}

const Ai = () => {
  const [message,setMessage] = useState(()=>{
    try{
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved?JSON.parse(saved) : [welcomeMessage]
    }
    catch{
      return[welcomeMessage]
    }
  })

  return (
    <div>

    </div>
  )
}

export default Ai
