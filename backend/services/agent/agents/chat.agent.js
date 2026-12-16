import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages"
import { getModel } from "../config/llmModels.js"

export const chatAgent = async (state) => {
    try {

         const llm = await getModel("chat")
    const messages = [
        new SystemMessage("You are CortexAI, an intelligent AI assistant.")
    ]
    const response = await llm.invoke(messages)
     
    return {
        ...state,
        aiResponse: response.content,
        
    }
    } catch (error) {
        console.log(error)
         return {
            ...state,
            aiResponse:error?.data?.message || "failed to generate chat"
        }
        
    }
}