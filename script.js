async function mejorarTexto() {
    const input = document.getElementById('inputPrompt').value;
    const resultadoDiv = document.getElementById('resultado');

    // 1. Validar que no esté vacío
    if (!input.trim()) {
        alert("Por favor, escribe algo primero.");
        return;
    }

    // 2. Mostrar estado de carga
    resultadoDiv.innerText = "Procesando tu texto... ⏳";
    
    // 3. Configuración de la API
    // RECUERDA: No compartas esta API Key si subes el código a GitHub.
    const API_KEY = "TU_API_KEY_AQUI"; 

    try {
        const respuesta = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo", // Puedes usar "gpt-4" si tienes acceso
                messages: [
                    {
                        role: "system",
                        content: "Eres un redactor corporativo experto. Transforma el texto del usuario en una versión profesional, clara y elegante, manteniendo el significado original."
                    },
                    {
                        role: "user",
                        content: input
                    }
                ],
                temperature: 0.7
            })
        });

        const data = await respuesta.json();

        // 4. Mostrar el resultado o error
        if (data.choices && data.choices.length > 0) {
            resultadoDiv.innerText = data.choices[0].message.content;
        } else {
            resultadoDiv.innerText = "Hubo un error con la respuesta de la IA.";
            console.error(data);
        }

    } catch (error) {
        resultadoDiv.innerText = "Error de conexión. Revisa la consola.";
        console.error("Error:", error);
    }
}
