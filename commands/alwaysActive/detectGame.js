const { SlashCommandBuilder } = require("discord.js");
const cc = require("../../utils/consoleColors.js");
const bckConsole = new cc();

const statusChannelID = "834220871177994250";
const randomChannelID = "833915268942135326";
const developChannelID = "832335604611547186";

module.exports = {
  auto: true,
  data: new SlashCommandBuilder()
    .setName("detectgame")
    .setDescription(
      "Detecta que juego esta juganado y renombra el canal de [ Random ]",
    ),

  execute(BcK) {
    BcK.on("presenceUpdate", (oldMember, newMember) => {
      if (
        !newMember.user.bot &&
        newMember.member.voice.channelId === randomChannelID
      ) {
        const oldGame = oldMember?.activities?.find(
          (act) => act.type === "PLAYING",
        )?.name;
        const newGame = newMember?.activities?.find(
          (act) => act.type === "PLAYING",
        )?.name;

        if (oldGame !== newGame) {
          calculateGame(newMember.member.voice.channel, BcK);
        }
      }
    });

    while (true) {
      try {
        const randomChannel = BcK.channels.cache.get(randomChannelID);

        if (randomChannel.members.size >= 1) {
          bckConsole.event("DetectGame - Iniciado! 🎮");
          calculateGame(randomChannel, BcK);
        } else {
          BcK.channels.cache
            .get(statusChannelID)
            .setName("No estan jugando! 😥");
        }
      } catch (err) {
        bckConsole.error("DetectGame - Error ❌");
        bckConsole.error(err);
        BcK.channels.cache.get("832335604611547186").send(`>>> ${err}`);
      }
    }
  },
};

function calculateGame(channel, BcK) {
  const games = {};

  const statusChannel = BcK.channels.cache.get(statusChannelID);
  const developChannel = BcK.channels.cache.get(developChannelID);
  const membersChannel = channel.members;

  //! Por cada miembro, detecte que juego esta y hacer un array agregando el juego y un contador.
  //! Si el juego ya esta entonces aumenta el contador del juego.
  membersChannel.map((member) => {
    if (member.presence?.activities.length >= 1) {
      const userGame = member.presence?.activities.find(
        (activity) => activity.type === "PLAYING",
      );
      if (userGame !== undefined && !(userGame in games)) {
        games[userGame] = 1;
      } else if (userGame !== undefined) {
        games[userGame]++;
      }
    }
  });

  if (Object.keys(games).length === 0) {
    bckConsole.event(`DetectGame - ${channel.name}: Dejaron de jugar!`);
    developChannel.send(`> DetectGame - <#${channel.name}>: Dejaron de jugar!`);
    statusChannel.setName("No estan jugando! 😥");
    return;
  }

  //! Obtiene el juego/s con mas cantidad de veces.
  const max = Math.max(...Object.values(games));

  //! Filtra los objetos que tienen la cantidad máxima
  const maxGames = Object.keys(games).filter((key) => games[key] === max);

  if (maxGames.length == 1) {
    bckConsole.event(`DetectGame - ${channel.name}: ${maxGames[0]}`);
    developChannel.send(`> DetectGame - <#${channel.name}>: ${maxGames[0]}`);

    statusChannel.setName(`"${maxGames[0]}"`);
  } else if (maxGames.length >= 2) {
    bckConsole.event(
      `DetectGame - ${channel.name}: Multiples juegos ${maxGames}`,
    );
    developChannel.send(
      `> DetectGame - <#${channel.name}>: Multiples juegos ${maxGames}`,
    );

    statusChannel.setName("Varios juegos! 🕹");
  }
}
