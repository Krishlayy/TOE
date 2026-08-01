/**
 * Simulates a connection to an LLM (e.g., Gemini) for NPC dialogue.
 * In production, this would call a server-side route that interfaces with the model
 * and uses a vector database for memory.
 */
export async function generateNpcResponse(npcId: string, playerPtn: string, message: string): Promise<{ text: string, emotion: string }> {
  // Artificial network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const lowerMsg = message.toLowerCase();

  if (npcId === 'dr_sparkle') {
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      return { text: "Greetings, traveler! I sense a unique resonance in your aura. Have you come to study the ancient texts?", emotion: "curious" };
    }
    if (lowerMsg.includes('ptn') || lowerMsg.includes('soul')) {
      return { text: `Ah, your PTN... it tells a fascinating story. Your element is strong here in Tröst.`, emotion: "happy" };
    }
    if (lowerMsg.includes('book') || lowerMsg.includes('secret')) {
      return { text: "The books in the Magical Library are restless today. Be careful which one you open first.", emotion: "mysterious" };
    }
    
    return { text: "Fascinating... truly fascinating. I must record this in my journal.", emotion: "thoughtful" };
  }

  return { text: "...", emotion: "neutral" };
}
