const { Events } = require("discord.js");

const cc = require("../utils/consoleColors.js");
const bckConsole = new cc();

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    bckConsole.event(
      `=>\t${interaction.user.tag} - #${interaction.channel.name} interaction!`,
    );

    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      bckConsole.failed(
        `[ERROR] Command not found: ${interaction.commandName} 🚫`,
      );
      return;
    }

    try {
      await command.execute(interaction, BcK);
    } catch (error) {
      bckConsole.failed(`${error} 🚫`);
      // TODO: Cambiar a un embed, usando otra funcion
      BcK.users.cache
        .get("443998731310858242")
        .send(`**[ERROR - ${interaction.commandName}]**`);

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({
          content: "Ups... Hubo un error al ejecutar el comando!",
          ephemeral: true,
        });
      } else {
        await interaction.reply({
          content: "Ups... Hubo un error al ejecutar el comando!",
          ephemeral: true,
        });
      }
    }
  },
};
