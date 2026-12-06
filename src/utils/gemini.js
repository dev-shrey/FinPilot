const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL = "gemini-3.8-flash"

const API_URL = `https://generativelanguage//${MODEL}:generateContent`;


// Sample Data

const financeData ={
  income : 50000,
  spent: 26500,
  emi:4500,
  insurance:1800,
  categories:{
    Home:15000,
    Food:6500,
  }
}


// Financial Value
const fixed = financeData.emi + financeData.insurance
const free = financeData.income - financeData.spent - fixed

// investment
const safeToInvest = Math.max(0,free*0.6)


// Instruction
const systemPrompt = `You are finpilot AI a personal finance assistant, your job is to help users understadn their finances
Current Financial Data: 
Montly Income: ${financeData.income}
Total expenses : ${}


Rules:
1.
2.
3.
4.
5.
.
.


Respond conversationally and directly 

`

export async function askGemini(question,previousMessages=[]){
  if(!API_KEY){
    throw new Error{
      "API key is missing"
    }
  }

  const history = previousMessages
  .filter((message)=>!message.error)
  .map((message)=>{
    role:message.role==="user"?"user":"model",
    // parts:[{text:message.text}]
  })

  const contents = [
    ...history,
    {
      role:"user",
      parts:[{text:question}]
    }
  ]


  try{
    const response = await fetch(API_URL,{
      method:"POST",

      headers:{
        "Content-Type":"application/json",
        "x-google-api-key":API_KEY
      },

      body:JSON.stringify({
        systemInstruction:{
          parts:[{text:systemPrompt}]
        },
        contents

        genetateconfig:{

        }
      })
    })

    const data = await response.json()

    if(!response.ok){
      throw new Error(data.error?.message || "Gemini API request failed")
    }
  }
}
