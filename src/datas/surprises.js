export const surprises = [
  {
    day: 1,
    type: "quote",
    title: "A Little Christmas Magic",
    content: "Christmas is not just a season, it's a feeling. ✨",
    icon: "⭐",
  },
  {
    day: 2,
    type: "joke",
    title: "Christmas Joke!",
    content: "What do elves learn in school? The elf-abet! 🎅",
    icon: "🎅",
  },
  {
    day: 3,
    type: "challenge",
    title: "Spread Happiness",
    content: "Make someone smile today. A little kindness goes a long way!",
    icon: "❤️",
  },
  {
    day: 4,
    type: "fact",
    title: "Christmas Fact",
    content: "Rudolph was created for a Christmas promotional story in 1939!",
    icon: "🦌",
  },
  {
    day: 5,
    type: "quote",
    title: "Christmas Wishes",
    content: "May your heart be warm and your days be merry!",
    icon: "🎄",
  },
  ...Array.from({ length: 19 }, (_, index) => ({
    day: index + 6,
    type: "gift",
    title: `Surprise ${index + 6}`,
    content: "A little Christmas surprise is waiting for you!",
    icon: "🎁",
  })),
];