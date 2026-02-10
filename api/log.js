export default async function handler(req, res) {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.headers["x-real-ip"] ||
    "Unknown";

  const userAgent = req.headers["user-agent"] || "Unknown";
  const timestamp = new Date().toISOString();

  const WEBHOOK_URL = process.env.DISCORD_WEBHOOK || "";

  if (WEBHOOK_URL) {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [
            {
              title: "New Member Verified",
              color: 0x4a7af5,
              fields: [
                { name: "IP", value: `\`${ip}\``, inline: true },
                { name: "Time", value: timestamp, inline: true },
                { name: "Browser", value: `\`\`\`${userAgent.substring(0, 200)}\`\`\`` },
              ],
              footer: { text: "AGF Bot" },
            },
          ],
        }),
      });
    } catch (err) {
      console.error("Webhook error:", err);
    }
  }

  // Redirect to Discord after logging
  res.writeHead(302, { Location: "https://discord.gg/agf" });
  res.end();
}
