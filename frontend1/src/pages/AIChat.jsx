import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const AIChat = () => {
    const [prompt, setPrompt] = useState("")
    const [answer, setAnswer] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!prompt.trim()) return

        try {
            setAnswer("")

            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

            const response = await fetch(`${API_URL}/ai/ask`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ prompt })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || "AI request failed")
            }

            setAnswer(data.answer)

        } catch (error) {
            console.error("AI Error:", error)
            setAnswer("Something went wrong")
        }
    }

    return (
        <div>
            <h1>AI assistant</h1>

            <form onSubmit={handleSubmit}>
                <Textarea
                    rows={4}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />

                <Button type="submit">Ask AI</Button>
            </form>

            {answer && (
                <>
                    <h1>AI response:</h1>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {answer}
                    </ReactMarkdown>
                </>
            )}
        </div>
    )
}

export default AIChat
