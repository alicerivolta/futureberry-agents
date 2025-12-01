export async function handler(event) {
    try {
        const body = JSON.parse(event.body);
        const userMsg = body.message;

        const API_KEY = process.env.AIRIA_API_KEY;

        if (!API_KEY) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: "Missing AIRIA_API_KEY" })
            };
        }

        const response = await fetch("https://eu1.airia.ai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                agent: "BERRY_INT",
                messages: [
                    { role: "user", content: userMsg }
                ]
            })
        });

        const data = await response.json();

        return {
            statusCode: 200,
            body: JSON.stringify({
                output: data.output ?? "Errore nella risposta di Berry INT."
            })
        };

    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: err.toString()
            })
        };
    }
}
