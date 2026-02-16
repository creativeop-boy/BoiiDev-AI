async function send() {
      const input = document.getElementById("input");
        const chat = document.getElementById("chat");

          const message = input.value;
            if (!message) return;

              chat.innerHTML += `<p><b>You:</b> ${message}</p>`;

                const res = await fetch("/.netlify/functions/chat", {
                    method: "POST",
                        body: JSON.stringify({ message })
                          });

                            const data = await res.json();
                              chat.innerHTML += `<p><b>BoiiDev AI:</b> ${data.reply}</p>`;

                                input.value = "";
                                }
