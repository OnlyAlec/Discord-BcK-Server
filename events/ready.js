const { Events } = require("discord.js");

const cc = require("./utils/consoleColors.js");
const bckConsole = new cc();

module.exports = {
  name: Events.ClientReady,
  once: true,
  async execute(BcK) {
    await require("../utils/deploy.js").execute();
    await sleep(2500);

    bckConsole.success(`Client ${BcK.user.tag} logged-in! 🆗`);
    const nowmoment = Intl.DateTimeFormat("es-MX", {
      timeStyle: "long",
    }).format(Date.now());
    // TODO: Cambiar a un embed, usando otra funcion
    BcK.channels.cache
      .get("832335604611547186")
      .send(`> MAIN - Bot Encendido || ${nowmoment}`);

    BcK.user.setActivity("tus peticiones...", {
      type: "LISTENING",
    });

    BcK.auto_commands.forEach((command) => command.execute(BcK));

    function sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }
  },
};
