const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.post('/generate', async (req, res) => {

    try {

        const prompt = req.body.prompt;

        const response = await fetch(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'Authorization':
                        'Bearer ' + process.env.GROQ_API_KEY
                },

                body: JSON.stringify({
                    model: 'llama-3.3-70b-versatile',

                    messages: [
                        {
                            role: 'system',
                            content:
                                'Generate only complete HTML website code with inline CSS and JS'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],

                    temperature: 0.7,
                    max_tokens: 5000
                })
            }
        );

        const data = await response.json();

        res.json(data);

    }

    catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

app.listen(process.env.PORT, () => {

    console.log('Server Running');

});