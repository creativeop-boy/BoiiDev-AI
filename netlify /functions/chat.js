import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
  });

  export const handler = async (event) => {
    const { message } = JSON.parse(event.body);

      const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini",
              messages: [
                    {
                            role: "system",
                                    content:
                                              "You are BoiiDev AI. You help with Minecraft plugins, DeluxeMenus, Skript, Discord bots, and YAML configs."
                                                    },
                                                          { role: "user", content: message }
                                                              ]
                                                                });

                                                                  return {
                                                                      statusCode: 200,
                                                                          body: JSON.stringify({
                                                                                reply: completion.choices[0].message.content
                                                                                    })
                                                                                      };
                                                                                      };