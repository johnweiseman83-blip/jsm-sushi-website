// The 22 Wikimedia Commons photos the owner approved (picks: briefs docs/reviews/2026-12-07-sushi-photo-picks.md).
// Nothing outside this list may be downloaded. Author and license are as Commons credits them.
export const SOURCES = {
  hero: { title: 'Sushi (14931027625).jpg', author: 'Tim Reckmann from Hamm, Deutschland', license: 'CC BY 2.0' },
  sashimi: { title: 'Salmon sashimi Yuichiro Haga.jpeg', author: 'Yuichiro Haga', license: 'CC BY 2.0' },
  ebi: { title: 'Kurumaebi (Japanese tiger prawn) Nigiri.jpg', author: 'Zheng Zhou', license: 'CC BY-SA 4.0' },
  tamago: { title: 'Nigiri Sushi (26505096851).jpg', author: 'Tim Reckmann from Hamm, Deutschland', license: 'CC BY 2.0' },
  salmon: { title: 'Nigiri Sushi (26478725732).jpg', author: 'Tim Reckmann from Hamm, Deutschland', license: 'CC BY 2.0' },
  ramen: { title: 'Tonkotsu Ramen - Goemon Ramen Bar 2023-06-06.jpg', author: 'Andy Li', license: 'CC0' },
  maguro: { title: 'Maguro Akami (lean tuna) Nigiri.jpg', author: 'Zheng Zhou', license: 'CC BY-SA 4.0' },
  tekkamaki: { title: 'Kaiten-zushi 005.jpg', author: 'Ocdp', license: 'CC0' },
  sencha: { title: '2018 Uji lightly steamed sencha - first infusion.jpg', author: 'Difference engine', license: 'CC BY-SA 4.0' },
  udon: { title: 'Shabu shabu udon in Tokyo.jpg', author: 'Syced', license: 'CC0' },
  dango: { title: 'Mitarashi dango 003.jpg', author: 'Ocdp', license: 'CC0' },
  'g-board': { title: 'Sushi (26478755502).jpg', author: 'Tim Reckmann from Hamm, Deutschland', license: 'CC BY 2.0' },
  'g-dragon': { title: 'Double dragon roll (3432813605).jpg', author: 'Geoff Peters from Vancouver, BC, Canada', license: 'CC BY 2.0' },
  'g-golden': { title: 'Golden Maki Vegetarian Dragon sushi roll.jpg', author: 'Loozrboy', license: 'CC BY-SA 2.0' },
  'g-sashimi': { title: 'Deluxe sashimi platter 01.jpg', author: 'T.Tseng', license: 'CC BY 2.0' },
  'g-shoyu': { title: 'Shoyu ramen - Goemon Ramen Bar 2024-01-26.jpg', author: 'Andy Li', license: 'CC0' },
  'g-dango': { title: 'Mitarashi dango 001.jpg', author: 'Ocdp', license: 'CC0' },
  'g-matcha': { title: 'Japanese cup of matcha during the tea ceremony.jpg', author: 'WorldContributor', license: 'CC BY-SA 4.0' },
  'g-sake': { title: 'Tokkuri sake and takowasa.JPG', author: 'User:Kentin', license: 'CC BY-SA 3.0' },
  'g-tempura': { title: 'Tempura 001.jpg', author: 'Ocdp', license: 'CC0' },
  'g-gyoza': { title: 'Gyoza no Antei - 3.jpg', author: 'Enming Yan / 闫恩铭', license: 'CC BY-SA 4.0' },
  'g-edamame': { title: 'Edamame - Massachusetts.jpg', author: 'Daderot', license: 'CC0' },
};

// Gallery G6 (udon) is the same file as the udon chip, so it reuses the `udon` source.

export const LICENSE_URLS = {
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
};

export function filePage(title) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(title.replaceAll(' ', '_'))}`;
}
