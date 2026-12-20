/* ================================================================== *
 *  Nick & Mirre, Run Coach · van 5 naar 30 minuten non-stop
 *  Zelfde schema voor Nick en zijn vriendin Mirre; ieder kiest zijn naam en heeft eigen voortgang.
 *  Nick: zachte herstart, 16 weken t/m zo 28 mrt 2027. Mirre: 12 weken t/m zo 28 feb 2027.
 *  3 trainingen per week, de dagen kiest Nick zelf (ploegendienst). Sturing op tijd en gevoel.
 *  Gebouwd op de nieuwste Run Coach-app. Alles lokaal in de browser.
 * ================================================================== */

const CONFIG = {
  unit:       "min",
  zonePaceSuffix: "",
  footEmoji:  "🏃‍♂️",
  mottos: [
    "Zet 'm op, topper!",
    "Lekker begonnen, topper!",
    "Je zit er lekker in, topper.",
    "Halverwege, knap volgehouden! ⚡",
    "Bijna een half uur non-stop!",
    "30 minuten non-stop! Wat een topper 🏅",
  ],
  appName:    "Van 5 naar 30",
  runner:     "Nick",
  goal:       "30 minuten non-stop, fitter en lichter",
  startDate:  new Date(2026, 11, 7),
  storeKey:   "nick-lopen.log.v1",
  coachName:  "Coach Bart",
  coachHandle:"@bartlopen",
  coachPhoto: "coach.jpg",
  athleteWord:"topper",
  catchphrase:"Rustig is het geheim 💪",
};

const RUNNER = CONFIG.runner;
const GOAL = CONFIG.goal;
const START_DATE = CONFIG.startDate;
/* ----- Nick of Mirre? ----------------------------------------------- *
 *  Nick had de app eerst alleen; zijn voortgang blijft onder de oude sleutel.
 *  Mirre krijgt haar eigen sleutel. Nog niemand gekozen = Nicks sleutel.
 * --------------------------------------------------------------------- */
const WIE_KEY = "nick-lopen.wie";
const LOPERS = [["Nick", "🏃‍♂️"], ["Mirre", "🏃‍♀️"]];
const NICK_KEY = CONFIG.storeKey;
const MIRRE_KEY = "nick-lopen.log.mirre";
function wieBenIk() {
  try { return localStorage.getItem(WIE_KEY) || ""; } catch { return ""; }
}
const persoonsKey = () => (wieBenIk() === "Mirre" ? MIRRE_KEY : NICK_KEY);
const mijnNaam = () => wieBenIk() || "Nick en Mirre";
const GOAL_PERSOON = { Mirre: "30 minuten non-stop, lekker fit" };
let STORE_KEY = persoonsKey();
/* Nick en Mirre hebben elk een eigen schema. Wisselen herlaadt de app. */
const IS_MIRRE = wieBenIk() === "Mirre";
const TOTAL_WEEKS = IS_MIRRE ? 12 : 16;
const UNIT = CONFIG.unit === "min" ? "min" : "km";
const UNIT_LABEL = UNIT;
const nlNum = (v) => String(v).replace(".", ",");
const ZONE_SUFFIX = CONFIG.zonePaceSuffix ?? "/km";
const COACH_INITIAL = (CONFIG.coachName.replace(/^coach\s+/i, "")[0] || "C").toUpperCase();

/* Geen tempo's: gevoel is leidend. */
const ZONES = [
  { key: "opbouw", name: "Joggen en wandelen",  pace: "op gevoel", info: "RPE 3-4 · joggen mag heel langzaam" },
  { key: "duur",   name: "Rustig aan één stuk", pace: "op gevoel", info: "RPE 3-4 · praten moet nog lukken" },
];
const zoneByKey = Object.fromEntries(ZONES.map((z) => [z.key, z]));

const COACH = {
  opbouw: [
    "Joggen mag bijna wandeltempo zijn. Echt waar.",
    "Wandelen hoort erbij, het is geen falen.",
    "Kun je praten tijdens het joggen? Dan zit je goed.",
    "Rustig is het geheim, topper. Zo houd je het vol.",
  ],
  duur: [
    "Rustig starten, de rest gaat vanzelf.",
    "Het tempo maakt niet uit, aan één stuk wel.",
    "Ontspannen schouders, rustige adem.",
    "Elke minuut telt, topper.",
  ],
};
const coachLine = (zone) => {
  const arr = COACH[zone] || COACH.duur;
  return arr[Math.floor(Math.random() * arr.length)];
};

const DONE = [
  "💪 Sterk gedaan, topper!",
  "🔥 Weer eentje afgevinkt.",
  "⚡ Lekker bezig, topper.",
  "✅ Weer een stap fitter.",
  "🌟 Knap volgehouden!",
  "🏅 Zo bouw je het op, topper.",
];

const WHY = {
  opbouw: "Joggen en wandelen om en om is de slimste manier om te beginnen. Je hart en longen gaan snel vooruit, maar je spieren, pezen en botten hebben meer tijd nodig. De wandelstukjes geven ze die tijd, en zo blijft elke training goed te doen.",
  duur:   "Rustig aan één stuk lopen bouwt je conditie en verbrandt lekker wat calorieën. Het tempo maakt niet uit: zolang je kunt praten, word je hier fitter van.",
};

/* --- Helpers: drie trainingen per week, Nick kiest zelf de dagen --- */
const KIND_BY_ZONE = { opbouw: "Joggen en wandelen", duur: "Rustig aan één stuk" };
const d1 = (o) => ({ day: "d1", dayLabel: "Training 1", kind: KIND_BY_ZONE[o.zone], ...o });
const d2 = (o) => ({ day: "d2", dayLabel: "Training 2", kind: KIND_BY_ZONE[o.zone], ...o });
const d3 = (o) => ({ day: "d3", dayLabel: "Training 3", kind: KIND_BY_ZONE[o.zone], ...o });

/* Mirre houdt het oorspronkelijke schema. */
const PLAN_MIRRE = [
  /* ---------- Fase 1 · Rustig erin ---------- */
  { week: 1, dates: "7–13 dec", phase: "Fase 1 · Rustig erin", note: "Je eerste week! Joggen en wandelen om en om. Joggen mag echt heel langzaam, bijna wandeltempo. Dat is precies goed.", sessions: [
    d1({ zone: "opbouw", min: 30, title: "6× 2 min joggen", goal: "Je eerste training", why: "Rustig beginnen is het hele geheim. De vorige keren ging het waarschijnlijk te snel. Nu bouwen we het stap voor stap op, zodat je na elke training denkt: dat ging best goed.", blocks: ["5 min stevig wandelen om op te warmen", "6× 2 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 31, title: "5× 3 min joggen", goal: "Iets langer joggen", blocks: ["5 min stevig wandelen om op te warmen", "5× 3 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d3({ zone: "opbouw", min: 31, title: "4× 4 min joggen", goal: "4 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "4× 4 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
  ]},
  { week: 2, dates: "14–20 dec", phase: "Fase 1 · Rustig erin", note: "De blokjes worden langer, het wandelen korter. Aan het eind van de week ga je voorbij je oude grens van 5 minuten.", sessions: [
    d1({ zone: "opbouw", min: 36, title: "5× 4 min joggen", goal: "Lekker in het ritme", blocks: ["5 min stevig wandelen om op te warmen", "5× 4 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 35, title: "4× 5 min joggen", goal: "5 minuten: dat kon je al", blocks: ["5 min stevig wandelen om op te warmen", "4× 5 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d3({ zone: "opbouw", min: 32, title: "3× 6 min joggen", goal: "Voorbij je oude grens", blocks: ["5 min stevig wandelen om op te warmen", "3× 6 min rustig joggen, met 2 min wandelen ertussen", "5 min uitwandelen"] }),
  ]},
  { week: 3, dates: "21–27 dec", phase: "Fase 1 · Rustig erin", note: "Kerstweek. Drie keer lopen is mooi, twee keer is ook goed. Geniet van de feestdagen.", sessions: [
    d1({ zone: "opbouw", min: 39, title: "4× 6 min joggen", goal: "Ontspannen de kerst in", blocks: ["5 min stevig wandelen om op te warmen", "4× 6 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 34, title: "3× 7 min joggen", goal: "7 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "3× 7 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d3({ zone: "opbouw", min: 38, title: "3× 8 min joggen", goal: "8 minuten, knap!", blocks: ["5 min stevig wandelen om op te warmen", "3× 8 min rustig joggen, met 2 min wandelen ertussen", "5 min uitwandelen"] }),
  ]},
  { week: 4, dates: "28 dec–3 jan", phase: "Fase 1 · Rustig erin", recovery: true, note: "Rustweek rond oud en nieuw. Iets minder, zodat je lijf kan bijkomen. Daar word je sterker van.", sessions: [
    d1({ zone: "opbouw", min: 35, title: "4× 5 min joggen", goal: "Rustweek", blocks: ["5 min stevig wandelen om op te warmen", "4× 5 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 31, title: "3× 6 min joggen", goal: "Lekker het jaar in", blocks: ["5 min stevig wandelen om op te warmen", "3× 6 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d3({ zone: "opbouw", min: 34, title: "3× 7 min joggen", goal: "Fris de volgende fase in", blocks: ["5 min stevig wandelen om op te warmen", "3× 7 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
  ]},
  
  /* ---------- Fase 2 · Langer volhouden ---------- */
  { week: 5, dates: "4–10 jan", phase: "Fase 2 · Langer volhouden", note: "Nieuw jaar, langere blokken. Deze week loop je voor het eerst 10 minuten achter elkaar.", sessions: [
    d1({ zone: "opbouw", min: 40, title: "3× 9 min joggen", goal: "Bijna 10 minuten", blocks: ["5 min stevig wandelen om op te warmen", "3× 9 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 32, title: "🎯 2× 10 min joggen", goal: "Je eerste 10 minuten aan één stuk", mijlpaal: "tien", blocks: ["5 min stevig wandelen om op te warmen", "2× 10 min rustig joggen, met 2 min wandelen ertussen", "5 min uitwandelen"] }),
    d3({ zone: "opbouw", min: 32, title: "12 min + 8 min joggen", goal: "12 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "12 min rustig joggen", "2 min wandelen", "8 min rustig joggen", "5 min uitwandelen"] }),
  ]},
  { week: 6, dates: "11–17 jan", phase: "Fase 2 · Langer volhouden", note: "Steeds minder wandelen. Merk je dat het makkelijker gaat?", sessions: [
    d1({ zone: "opbouw", min: 36, title: "2× 12 min joggen", goal: "Twee keer 12 minuten", blocks: ["5 min stevig wandelen om op te warmen", "2× 12 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 34, title: "14 min + 8 min joggen", goal: "14 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "14 min rustig joggen", "2 min wandelen", "8 min rustig joggen", "5 min uitwandelen"] }),
    d3({ zone: "opbouw", min: 35, title: "15 min + 8 min joggen", goal: "Een kwartier!", blocks: ["5 min stevig wandelen om op te warmen", "15 min rustig joggen", "1,5 min wandelen", "8 min rustig joggen", "5 min uitwandelen"] }),
  ]},
  { week: 7, dates: "18–24 jan", phase: "Fase 2 · Langer volhouden", tuneup: true, tuneupTag: "Mijlpaal", raceLabel: "🎯 Mijlpaal", raceSub: "20 minuten aan één stuk", note: "Mijlpaalweek: aan het eind van de week loop je 20 minuten zonder te wandelen.", sessions: [
    d1({ zone: "opbouw", min: 37, title: "2× 13 min joggen", goal: "Twee keer 13 minuten", blocks: ["5 min stevig wandelen om op te warmen", "2× 13 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 34, title: "16 min + 6 min joggen", goal: "16 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "16 min rustig joggen", "2 min wandelen", "6 min rustig joggen", "5 min uitwandelen"] }),
    d3({ zone: "duur", min: 30, title: "🎯 20 minuten aan één stuk", goal: "20 minuten zonder te wandelen", countdown: "20 minuten aan één stuk", mijlpaal: "twintig", why: "In december was 5 minuten je grens. Nu loop je 20 minuten zonder te wandelen. Rustig starten, het tempo maakt niet uit. Lukt het niet helemaal? Wandel even en ga weer door. Dan proberen we het volgende week gewoon opnieuw.", blocks: ["5 min stevig wandelen om op te warmen", "20 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
  ]},
  
  /* ---------- Fase 3 · Naar 30 minuten ---------- */
  { week: 8, dates: "25–31 jan", phase: "Fase 3 · Naar 30 minuten", recovery: true, note: "Rustweek na je mijlpaal. Iets korter, zodat je fris de laatste fase in gaat.", sessions: [
    d1({ zone: "duur", min: 25, title: "15 min aan één stuk", goal: "Lekker kort", blocks: ["5 min stevig wandelen om op te warmen", "15 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 33, title: "3× 7 min joggen", goal: "Losjes blijven", blocks: ["5 min stevig wandelen om op te warmen", "3× 7 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"] }),
    d3({ zone: "duur", min: 30, title: "20 min aan één stuk", goal: "Nog een keer 20", blocks: ["5 min stevig wandelen om op te warmen", "20 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
  ]},
  { week: 9, dates: "1–7 feb", phase: "Fase 3 · Naar 30 minuten", note: "Op naar de 30. Elke week komen er een paar minuten bij.", sessions: [
    d1({ zone: "duur", min: 32, title: "22 min aan één stuk", goal: "22 minuten", blocks: ["5 min stevig wandelen om op te warmen", "22 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
    d2({ zone: "duur", min: 34, title: "18 min + versnellingen", goal: "Je benen wakker maken", blocks: ["5 min stevig wandelen om op te warmen", "18 min rustig joggen, aan één stuk", "Daarna 4× 20 sec soepel versnellen, met 1 min wandelen ertussen", "Soepel betekent: sneller, maar ontspannen. Nooit sprinten", "5 min uitwandelen"] }),
    d3({ zone: "duur", min: 34, title: "24 min aan één stuk", goal: "24 minuten", blocks: ["5 min stevig wandelen om op te warmen", "24 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
  ]},
  { week: 10, dates: "8–14 feb", phase: "Fase 3 · Naar 30 minuten", note: "Je loopt nu langer dan een kwartier zonder erbij na te denken. Mooi om te zien!", sessions: [
    d1({ zone: "duur", min: 35, title: "25 min aan één stuk", goal: "25 minuten", blocks: ["5 min stevig wandelen om op te warmen", "25 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
    d2({ zone: "opbouw", min: 37, title: "2× 13 min joggen", goal: "Lekker losjes", blocks: ["5 min stevig wandelen om op te warmen", "2× 13 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"] }),
    d3({ zone: "duur", min: 37, title: "27 min aan één stuk", goal: "27 minuten", blocks: ["5 min stevig wandelen om op te warmen", "27 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
  ]},
  { week: 11, dates: "15–21 feb", phase: "Fase 3 · Naar 30 minuten", note: "Bijna daar. Dit is je laatste stevige week.", sessions: [
    d1({ zone: "duur", min: 35, title: "25 min aan één stuk", goal: "25 minuten", blocks: ["5 min stevig wandelen om op te warmen", "25 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
    d2({ zone: "duur", min: 36, title: "20 min + versnellingen", goal: "Fris en soepel", blocks: ["5 min stevig wandelen om op te warmen", "20 min rustig joggen, aan één stuk", "Daarna 4× 20 sec soepel versnellen, met 1 min wandelen ertussen", "Soepel betekent: sneller, maar ontspannen. Nooit sprinten", "5 min uitwandelen"] }),
    d3({ zone: "duur", min: 38, title: "28 min aan één stuk", goal: "28 minuten, bijna!", blocks: ["5 min stevig wandelen om op te warmen", "28 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
  ]},
  { week: 12, dates: "22–28 feb", phase: "Fase 3 · Naar 30 minuten", finish: true, raceLabel: "🎉 Finale", raceSub: "30 minuten non-stop", note: "De laatste week. Eerst rustig, en aan het eind: 30 minuten non-stop. Weet je nog, 5 minuten in december?", sessions: [
    d1({ zone: "duur", min: 30, title: "20 min aan één stuk", goal: "Fris blijven", blocks: ["5 min stevig wandelen om op te warmen", "20 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
    d2({ zone: "duur", min: 31, title: "15 min + versnellingen", goal: "Kort en fris", blocks: ["5 min stevig wandelen om op te warmen", "15 min rustig joggen, aan één stuk", "Daarna 4× 20 sec soepel versnellen, met 1 min wandelen ertussen", "Soepel betekent: sneller, maar ontspannen. Nooit sprinten", "5 min uitwandelen"] }),
    d3({ zone: "duur", min: 40, title: "🎉 30 minuten non-stop", goal: "Een half uur hardlopen", countdown: "30 minuten non-stop", mijlpaal: "dertig", why: "Hier heb je naartoe gewerkt. Van 5 minuten in december naar een half uur hardlopen aan één stuk. Rustig starten en genieten. Stuur me na afloop even een berichtje, dan kijken we samen naar je volgende stap. Misschien wel een 5 km loopje?", blocks: ["5 min stevig wandelen om op te warmen", "30 min rustig joggen, aan één stuk", "5 min uitwandelen"] }),
  ]},
];

/* Nicks nieuwe start (11 dec 2026), op basis van zijn antwoorden: hij kan 4 min joggen en
 * praten, maar halverwege wordt het een moetje. Dus: korter, afwisselend (piramide,
 * ontdekkingsloop) en lichte pasjes voor de knieën. jog/wandel/stuk = minuten, voor de
 * verbrandingsteller. 16 weken t/m zo 28 mrt 2027. */
const PLAN_NICK = [
  { week: 1, dates: "7–13 dec", phase: "Fase 1 · Op jouw niveau", note: "Nieuwe start, op jouw niveau! Je kunt al 4 minuten joggen en praten lukt prima, dus daar beginnen we. Kortere trainingen, elke keer iets anders. En: kleine, lichte pasjes.", sessions: [
    d1({ zone: "opbouw", min: 27, title: "4× 3 min joggen", goal: "Lekker kort", blocks: ["5 min stevig wandelen om op te warmen", "4× 3 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 12, wandel: 14.5, stuk: 3, why: "Kort en overzichtelijk: vier blokjes en je bent klaar. Let op je pasjes: klein en licht, dan landen je voeten zacht en hebben je knieën het makkelijk." }),
    d2({ zone: "opbouw", min: 30, title: "🔺 Piramide 2-3-4-3-2", goal: "Omhoog en weer omlaag", why: "Eerst steeds een stukje langer, na de top weer korter. Vanaf de top tel je af, dus de tweede helft vliegt voorbij.", blocks: ["5 min stevig wandelen om op te warmen", "2 min rustig joggen", "1,5 min wandelen", "3 min rustig joggen", "1,5 min wandelen", "4 min rustig joggen", "1,5 min wandelen", "3 min rustig joggen", "1,5 min wandelen", "2 min rustig joggen", "5 min uitwandelen"], jog: 14, wandel: 16, stuk: 4 }),
    d3({ zone: "opbouw", min: 31, title: "4× 4 min joggen", goal: "Vier keer jouw 4 minuten", blocks: ["5 min stevig wandelen om op te warmen", "4× 4 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 16, wandel: 14.5, stuk: 4 }),
  ]},
  { week: 2, dates: "14–20 dec", phase: "Fase 1 · Op jouw niveau", note: "Deze week je eerste ontdekkingsloop. Zoek een stukje dat je nog niet kent!", sessions: [
    d1({ zone: "opbouw", min: 28, title: "3× 5 min joggen", goal: "5 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "3× 5 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 15, wandel: 13, stuk: 5 }),
    d2({ zone: "opbouw", min: 29, title: "🧭 5× 3 min joggen", goal: "Op avontuur", blocks: ["5 min stevig wandelen om op te warmen", "Ontdekkingsloop: kies een straat, park of bospad waar je nog nooit gelopen hebt", "5× 3 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 15, wandel: 14, stuk: 3, why: "Een nieuwe route maakt je hoofd nieuwsgierig in plaats van moe. Je kijkt om je heen en de minuten tikken vanzelf weg." }),
    d3({ zone: "opbouw", min: 31, title: "3× 6 min joggen", goal: "6 minuten, nieuw record", blocks: ["5 min stevig wandelen om op te warmen", "3× 6 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 18, wandel: 13, stuk: 6 }),
  ]},
  { week: 3, dates: "21–27 dec", phase: "Fase 1 · Op jouw niveau", note: "Kerstweek. Drie keer lopen is mooi, twee keer is ook goed. Geniet van de feestdagen.", sessions: [
    d1({ zone: "opbouw", min: 29, title: "4× 4 min joggen", goal: "Korter wandelen", blocks: ["5 min stevig wandelen om op te warmen", "4× 4 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 16, wandel: 13, stuk: 4 }),
    d2({ zone: "opbouw", min: 33, title: "🔺 Piramide 3-4-5-4-3", goal: "Een grotere piramide", why: "Eerst steeds een stukje langer, na de top weer korter. Vanaf de top tel je af, dus de tweede helft vliegt voorbij.", blocks: ["5 min stevig wandelen om op te warmen", "3 min rustig joggen", "1 min wandelen", "4 min rustig joggen", "1 min wandelen", "5 min rustig joggen", "1 min wandelen", "4 min rustig joggen", "1 min wandelen", "3 min rustig joggen", "5 min uitwandelen"], jog: 19, wandel: 14, stuk: 5 }),
    d3({ zone: "opbouw", min: 28, title: "2× 8 min joggen", goal: "8 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "2× 8 min rustig joggen, met 2 min wandelen ertussen", "5 min uitwandelen"], jog: 16, wandel: 12, stuk: 8 }),
  ]},
  { week: 4, dates: "28 dec–3 jan", phase: "Fase 1 · Op jouw niveau", recovery: true, note: "Rustweek rond oud en nieuw. Korte trainingen, zodat je lijf kan bijkomen. Daar word je sterker van.", sessions: [
    d1({ zone: "opbouw", min: 27, title: "4× 3 min joggen", goal: "Rustweek", blocks: ["5 min stevig wandelen om op te warmen", "4× 3 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 12, wandel: 14.5, stuk: 3 }),
    d2({ zone: "opbouw", min: 28, title: "🧭 3× 5 min joggen", goal: "Nieuw jaar, nieuwe route", blocks: ["5 min stevig wandelen om op te warmen", "Ontdekkingsloop: kies een straat, park of bospad waar je nog nooit gelopen hebt", "3× 5 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 15, wandel: 13, stuk: 5, why: "Een nieuwe route maakt je hoofd nieuwsgierig in plaats van moe. Je kijkt om je heen en de minuten tikken vanzelf weg." }),
    d3({ zone: "opbouw", min: 24, title: "2× 6 min joggen", goal: "Fris de volgende fase in", blocks: ["5 min stevig wandelen om op te warmen", "2× 6 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 12, wandel: 11.5, stuk: 6 }),
  ]},
  { week: 5, dates: "4–10 jan", phase: "Fase 2 · Langer volhouden", note: "Nieuw jaar, langere stukken. Deze week loop je voor het eerst 10 minuten achter elkaar.", sessions: [
    d1({ zone: "opbouw", min: 30, title: "3× 6 min joggen", goal: "Drie keer 6 minuten", blocks: ["5 min stevig wandelen om op te warmen", "3× 6 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 18, wandel: 12, stuk: 6 }),
    d2({ zone: "opbouw", min: 33, title: "🧭 4× 5 min joggen", goal: "Op ontdekking", blocks: ["5 min stevig wandelen om op te warmen", "Ontdekkingsloop: kies een straat, park of bospad waar je nog nooit gelopen hebt", "4× 5 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 20, wandel: 13, stuk: 5, why: "Een nieuwe route maakt je hoofd nieuwsgierig in plaats van moe. Je kijkt om je heen en de minuten tikken vanzelf weg." }),
    d3({ zone: "opbouw", min: 32, title: "🎯 2× 10 min joggen", goal: "Je eerste 10 minuten aan één stuk", blocks: ["5 min stevig wandelen om op te warmen", "2× 10 min rustig joggen, met 2 min wandelen ertussen", "5 min uitwandelen"], jog: 20, wandel: 12, stuk: 10, mijlpaal: "tien" }),
  ]},
  { week: 6, dates: "11–17 jan", phase: "Fase 2 · Langer volhouden", note: "Steeds minder wandelen. Merk je dat het makkelijker gaat?", sessions: [
    d1({ zone: "opbouw", min: 34, title: "3× 7 min joggen", goal: "7 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "3× 7 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 21, wandel: 13, stuk: 7 }),
    d2({ zone: "opbouw", min: 30, title: "2× 9 min joggen", goal: "Twee keer 9", blocks: ["5 min stevig wandelen om op te warmen", "2× 9 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 18, wandel: 11.5, stuk: 9 }),
    d3({ zone: "opbouw", min: 30, title: "12 min + 6 min joggen", goal: "12 minuten achter elkaar", blocks: ["5 min stevig wandelen om op te warmen", "12 min rustig joggen", "2 min wandelen", "6 min rustig joggen", "5 min uitwandelen"], jog: 18, wandel: 12, stuk: 12 }),
  ]},
  { week: 7, dates: "18–24 jan", phase: "Fase 2 · Langer volhouden", note: "Aan het eind van deze week: een kwartier zonder te wandelen.", sessions: [
    d1({ zone: "opbouw", min: 36, title: "3× 8 min joggen", goal: "Drie keer 8", blocks: ["5 min stevig wandelen om op te warmen", "3× 8 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 24, wandel: 12, stuk: 8 }),
    d2({ zone: "opbouw", min: 32, title: "🧭 2× 10 min joggen", goal: "Een stuk verder van huis", blocks: ["5 min stevig wandelen om op te warmen", "Ontdekkingsloop: kies een straat, park of bospad waar je nog nooit gelopen hebt", "2× 10 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 20, wandel: 11.5, stuk: 10, why: "Een nieuwe route maakt je hoofd nieuwsgierig in plaats van moe. Je kijkt om je heen en de minuten tikken vanzelf weg." }),
    d3({ zone: "duur", min: 25, title: "🎯 15 min aan één stuk", goal: "Een kwartier zonder te wandelen", blocks: ["5 min stevig wandelen om op te warmen", "15 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 15, wandel: 10, stuk: 15 }),
  ]},
  { week: 8, dates: "25–31 jan", phase: "Fase 2 · Langer volhouden", recovery: true, note: "Rustweek. Iets korter, zodat je fris de volgende fase in gaat.", sessions: [
    d1({ zone: "opbouw", min: 27, title: "3× 5 min joggen", goal: "Rustweek", blocks: ["5 min stevig wandelen om op te warmen", "3× 5 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 15, wandel: 12, stuk: 5 }),
    d2({ zone: "opbouw", min: 28, title: "2× 8 min joggen", goal: "Losjes blijven", blocks: ["5 min stevig wandelen om op te warmen", "2× 8 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 16, wandel: 11.5, stuk: 8 }),
    d3({ zone: "duur", min: 22, title: "12 min aan één stuk", goal: "Lekker ontspannen", blocks: ["5 min stevig wandelen om op te warmen", "12 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 12, wandel: 10, stuk: 12 }),
  ]},
  { week: 9, dates: "1–7 feb", phase: "Fase 3 · Aan één stuk", note: "Je loopt nu stukken aan één stuk. Elke week een paar minuten erbij.", sessions: [
    d1({ zone: "opbouw", min: 36, title: "2× 12 min joggen", goal: "Twee keer 12", blocks: ["5 min stevig wandelen om op te warmen", "2× 12 min rustig joggen, met 1,5 min wandelen ertussen", "5 min uitwandelen"], jog: 24, wandel: 11.5, stuk: 12 }),
    d2({ zone: "duur", min: 25, title: "🧭 15 min aan één stuk", goal: "Een kwartier op avontuur", blocks: ["5 min stevig wandelen om op te warmen", "Ontdekkingsloop: kies een straat, park of bospad waar je nog nooit gelopen hebt", "15 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 15, wandel: 10, stuk: 15, why: "Een nieuwe route maakt je hoofd nieuwsgierig in plaats van moe. Je kijkt om je heen en de minuten tikken vanzelf weg." }),
    d3({ zone: "duur", min: 28, title: "18 min aan één stuk", goal: "18 minuten", blocks: ["5 min stevig wandelen om op te warmen", "18 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 18, wandel: 10, stuk: 18 }),
  ]},
  { week: 10, dates: "8–14 feb", phase: "Fase 3 · Aan één stuk", tuneup: true, tuneupTag: "Mijlpaal", raceLabel: "🎯 Mijlpaal", raceSub: "20 minuten aan één stuk", note: "Mijlpaalweek: aan het eind van de week loop je 20 minuten zonder te wandelen.", sessions: [
    d1({ zone: "opbouw", min: 35, title: "2× 12 min joggen", goal: "Twee keer 12", blocks: ["5 min stevig wandelen om op te warmen", "2× 12 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 24, wandel: 11, stuk: 12 }),
    d2({ zone: "duur", min: 31, title: "15 min + versnellingen", goal: "Je benen wakker maken", blocks: ["5 min stevig wandelen om op te warmen", "15 min rustig joggen, aan één stuk", "Daarna 4× 20 sec soepel versnellen, met 1 min wandelen ertussen", "Soepel betekent: sneller, maar ontspannen. Nooit sprinten", "5 min uitwandelen"], jog: 16.3, wandel: 14, stuk: 15 }),
    d3({ zone: "duur", min: 30, title: "🎯 20 minuten aan één stuk", goal: "20 minuten zonder te wandelen", blocks: ["5 min stevig wandelen om op te warmen", "20 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 20, wandel: 10, stuk: 20, countdown: "20 minuten aan één stuk", mijlpaal: "twintig", why: "In december was 4 minuten je stuk. Nu loop je 20 minuten zonder te wandelen. Rustig starten, het tempo maakt niet uit. Lukt het niet helemaal? Wandel even en ga weer door. Dan proberen we het volgende week gewoon opnieuw." }),
  ]},
  { week: 11, dates: "15–21 feb", phase: "Fase 3 · Aan één stuk", note: "Na je mijlpaal gewoon lekker door. Je bent nu echt een hardloper.", sessions: [
    d1({ zone: "opbouw", min: 37, title: "2× 13 min joggen", goal: "Twee keer 13", blocks: ["5 min stevig wandelen om op te warmen", "2× 13 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 26, wandel: 11, stuk: 13 }),
    d2({ zone: "duur", min: 28, title: "🧭 18 min aan één stuk", goal: "Een nieuwe ronde", blocks: ["5 min stevig wandelen om op te warmen", "Ontdekkingsloop: kies een straat, park of bospad waar je nog nooit gelopen hebt", "18 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 18, wandel: 10, stuk: 18, why: "Een nieuwe route maakt je hoofd nieuwsgierig in plaats van moe. Je kijkt om je heen en de minuten tikken vanzelf weg." }),
    d3({ zone: "duur", min: 32, title: "22 min aan één stuk", goal: "22 minuten", blocks: ["5 min stevig wandelen om op te warmen", "22 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 22, wandel: 10, stuk: 22 }),
  ]},
  { week: 12, dates: "22–28 feb", phase: "Fase 3 · Aan één stuk", recovery: true, note: "Rustweek. Iets korter, zodat je fris de laatste fase in gaat.", sessions: [
    d1({ zone: "duur", min: 25, title: "15 min aan één stuk", goal: "Lekker kort", blocks: ["5 min stevig wandelen om op te warmen", "15 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 15, wandel: 10, stuk: 15 }),
    d2({ zone: "opbouw", min: 33, title: "3× 7 min joggen", goal: "Losjes blijven", blocks: ["5 min stevig wandelen om op te warmen", "3× 7 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 21, wandel: 12, stuk: 7 }),
    d3({ zone: "duur", min: 30, title: "20 min aan één stuk", goal: "Nog een keer 20", blocks: ["5 min stevig wandelen om op te warmen", "20 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 20, wandel: 10, stuk: 20 }),
  ]},
  { week: 13, dates: "1–7 mrt", phase: "Fase 4 · Naar 30 minuten", note: "Op naar de 30. Elke week komen er een paar minuten bij.", sessions: [
    d1({ zone: "duur", min: 32, title: "22 min aan één stuk", goal: "22 minuten", blocks: ["5 min stevig wandelen om op te warmen", "22 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 22, wandel: 10, stuk: 22 }),
    d2({ zone: "duur", min: 34, title: "18 min + versnellingen", goal: "Fris en soepel", blocks: ["5 min stevig wandelen om op te warmen", "18 min rustig joggen, aan één stuk", "Daarna 4× 20 sec soepel versnellen, met 1 min wandelen ertussen", "Soepel betekent: sneller, maar ontspannen. Nooit sprinten", "5 min uitwandelen"], jog: 19.3, wandel: 14, stuk: 18 }),
    d3({ zone: "duur", min: 35, title: "25 min aan één stuk", goal: "25 minuten", blocks: ["5 min stevig wandelen om op te warmen", "25 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 25, wandel: 10, stuk: 25 }),
  ]},
  { week: 14, dates: "8–14 mrt", phase: "Fase 4 · Naar 30 minuten", note: "Je loopt nu langer dan 20 minuten aan één stuk. Weet je nog, die 4 minuten in december?", sessions: [
    d1({ zone: "opbouw", min: 37, title: "2× 13 min joggen", goal: "Lekker losjes", blocks: ["5 min stevig wandelen om op te warmen", "2× 13 min rustig joggen, met 1 min wandelen ertussen", "5 min uitwandelen"], jog: 26, wandel: 11, stuk: 13 }),
    d2({ zone: "duur", min: 30, title: "🧭 20 min aan één stuk", goal: "Je mooiste route", blocks: ["5 min stevig wandelen om op te warmen", "Ontdekkingsloop: kies een straat, park of bospad waar je nog nooit gelopen hebt", "20 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 20, wandel: 10, stuk: 20, why: "Een nieuwe route maakt je hoofd nieuwsgierig in plaats van moe. Je kijkt om je heen en de minuten tikken vanzelf weg." }),
    d3({ zone: "duur", min: 37, title: "27 min aan één stuk", goal: "27 minuten", blocks: ["5 min stevig wandelen om op te warmen", "27 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 27, wandel: 10, stuk: 27 }),
  ]},
  { week: 15, dates: "15–21 mrt", phase: "Fase 4 · Naar 30 minuten", note: "Bijna daar. Dit is je laatste stevige week.", sessions: [
    d1({ zone: "duur", min: 35, title: "25 min aan één stuk", goal: "25 minuten", blocks: ["5 min stevig wandelen om op te warmen", "25 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 25, wandel: 10, stuk: 25 }),
    d2({ zone: "duur", min: 34, title: "18 min + versnellingen", goal: "Fris en soepel", blocks: ["5 min stevig wandelen om op te warmen", "18 min rustig joggen, aan één stuk", "Daarna 4× 20 sec soepel versnellen, met 1 min wandelen ertussen", "Soepel betekent: sneller, maar ontspannen. Nooit sprinten", "5 min uitwandelen"], jog: 19.3, wandel: 14, stuk: 18 }),
    d3({ zone: "duur", min: 38, title: "28 min aan één stuk", goal: "28 minuten, bijna!", blocks: ["5 min stevig wandelen om op te warmen", "28 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 28, wandel: 10, stuk: 28 }),
  ]},
  { week: 16, dates: "22–28 mrt", phase: "Fase 4 · Naar 30 minuten", finish: true, raceLabel: "🎉 Finale", raceSub: "30 minuten non-stop", note: "De laatste week. Eerst rustig, en aan het eind: 30 minuten non-stop.", sessions: [
    d1({ zone: "duur", min: 30, title: "20 min aan één stuk", goal: "Fris blijven", blocks: ["5 min stevig wandelen om op te warmen", "20 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 20, wandel: 10, stuk: 20 }),
    d2({ zone: "duur", min: 31, title: "15 min + versnellingen", goal: "Kort en fris", blocks: ["5 min stevig wandelen om op te warmen", "15 min rustig joggen, aan één stuk", "Daarna 4× 20 sec soepel versnellen, met 1 min wandelen ertussen", "Soepel betekent: sneller, maar ontspannen. Nooit sprinten", "5 min uitwandelen"], jog: 16.3, wandel: 14, stuk: 15 }),
    d3({ zone: "duur", min: 40, title: "🎉 30 minuten non-stop", goal: "Een half uur hardlopen", blocks: ["5 min stevig wandelen om op te warmen", "30 min rustig joggen, aan één stuk", "5 min uitwandelen"], jog: 30, wandel: 10, stuk: 30, countdown: "30 minuten non-stop", mijlpaal: "dertig", why: "Hier heb je naartoe gewerkt. Van stukjes van 4 minuten in december naar een half uur hardlopen aan één stuk. Rustig starten en genieten. Stuur me na afloop even een berichtje, dan kijken we samen naar je volgende stap." }),
  ]},
];

const PLAN = IS_MIRRE ? PLAN_MIRRE : PLAN_NICK;

const INFO = [
  { icon: "🎯", title: "Je nieuwe start", voor: ["Nick"], items: [
    "Je kunt al 4 minuten joggen en praten lukt prima. Daar begint je schema nu, met kortere trainingen die elke keer anders zijn.",
    "Halverwege een moetje? Zet de stemcoach aan in je training. Hij telt de blokjes voor je af, jij hoeft alleen te lopen.",
    "🔺 Piramide: eerst steeds langer, na de top weer korter. Vanaf de top tel je af.",
    "🧭 Ontdekkingsloop: kies een straat of park waar je nog nooit gelopen hebt. Dan gaat de tijd vanzelf sneller.",
    "Bovenin zie je wat je verbrandt. Elke training telt op richting je volgende halve kilo.",
    "Voelt een week te zwaar? Tik bij je trainingen op 'Schuif 1 week op' en doe hem nog een keer.",
  ]},
  { icon: "🦵", title: "Lichter landen", voor: ["Nick"], items: [
    "Voelt het als een tientonner? Maak je pasjes kleiner en sneller. Je voet landt dan onder je lijf in plaats van ver ervoor.",
    "Luister naar je voeten: hoe stiller je landt, hoe minder je knieën hoeven op te vangen.",
    "Loop als het kan op gras, een bospad of gravel in plaats van stoeptegels.",
    "Goede hardloopschoenen maken hier echt verschil. Kijk bij de kaart over schoenen.",
    "In de gym helpen squats, lunges, bruggetjes en kuitheffen je knieën. Niet op een loopdag.",
    "Zeuren je knieën de volgende dag nog, of wordt het erger? Laat het me weten, dan passen we het aan.",
  ]},
  { icon: "📱", title: "Zo werkt je app", items: [
    "Tik op een training: je ziet precies wat je doet en waarom.",
    "Klaar? Vul je tijd en eventueel je afstand in en vink hem af. Zo zie je je voortgang groeien.",
    "Kan een week niet? Schuif alles een week op met de knop bij het schema, of zet een vakantie in je planning.",
  ]},
  { icon: "🗓️", title: "Zo werkt je week", items: [
    "Je loopt drie keer per week. Welke dagen kies je zelf.",
    "Doe de trainingen op volgorde: eerst 1, dan 2, dan 3.",
    "Laat het liefst een dag zitten tussen twee trainingen. Lukt dat niet door je rooster? Twee dagen achter elkaar mag af en toe ook.",
    "Mis je er een? Niet inhalen, gewoon verder met de volgende.",
    (IS_MIRRE ? "Week 4 en 8" : "Week 4, 8 en 12") + " zijn rustweken. Dan word je sterker.",
  ]},
  { icon: "🐢", title: "Waarom het deze keer wél lukt", items: [
    "Bijna iedereen die er niet in komt, gaat te snel. Joggen mag bijna wandeltempo zijn.",
    "Je wisselt joggen en wandelen af. Wandelen is geen falen, het hoort bij het schema.",
    "Elke week komt er een klein stapje bij. Zo voelt geen enkele training als te veel.",
    "Was een week te zwaar? Doe hem gewoon nog een keer. Schuif je schema op met de knop bij je trainingen.",
  ]},
  { icon: "⚖️", title: "Afvallen", voor: ["Nick"], items: [
    "Eerlijk is eerlijk: afvallen gebeurt vooral in de keuken. Hardlopen helpt wel flink mee.",
    "Een half uur hardlopen kost zo'n 300 tot 400 kcal.",
    "Pas op voor 'ik heb gelopen, dus ik mag'. Dan eet je het zo weer terug.",
    "Eet genoeg eiwit, zoals kip, kwark, eieren of bonen. Zo houd je je spieren vast terwijl je afvalt.",
    "Weeg jezelf liever niet elke dag. Kijk naar de lijn over een paar weken.",
  ]},
  { icon: "🏋️", title: "Fitness en hardlopen samen", voor: ["Nick"], items: [
    "Je fitness gaat gewoon door. Hardlopen erbij maakt je conditie een stuk beter.",
    "Zware beentraining? Plan die liever niet vlak voor een loop. Een dag ertussen is ideaal.",
    "Lopen na je fitness mag, als je benen nog fris zijn.",
    "Je schouder: houd je armen ontspannen, ellebogen in een hoek. Hardlopen belast je schouder bijna niet.",
  ]},
  { icon: "👟", title: "Goede hardloopschoenen", items: [
    "Dit is de belangrijkste aankoop als hardloper. Op fitness- of gewone sportschoenen vangen je knieën, schenen en voeten elke stap zelf op.",
    "Ga naar een echte hardloopwinkel en vraag om een loopanalyse. Ze kijken hoe je voet neerkomt en laten je een paar modellen proberen.",
    "Reken op zo'n 100 tot 150 euro. Kies op gevoel, niet op kleur: hij moet meteen lekker zitten.",
    "Neem ze een halve maat ruimer dan je gewone schoenen, met een duimbreedte ruimte voor je tenen.",
    "Koop ze het liefst voor je eerste training. Je schema begint rustig, dus ze lopen zich vanzelf in.",
  ]},
  { icon: "🌡️", title: "Wat betekent RPE?", items: [
    "RPE zegt hoe zwaar iets mag voelen, op een schaal van 1 tot 10. 1 is op de bank zitten, 10 is alles geven.",
    "RPE 3-4, rustig joggen: je voelt dat je loopt, maar praten lukt nog.",
    "Wandelen: stevig doorstappen, dan blijf je warm.",
    `Versnellingen (vanaf week ${IS_MIRRE ? 9 : 10}): 20 seconden soepel sneller, RPE 6-7. Nooit sprinten.`,
  ]},
  { icon: "🌙", title: "Lopen in de winter", items: [
    "Je schema loopt door de donkere maanden. Reflectie of een lampje is geen luxe.",
    "Trek een laag minder aan dan je denkt. Na 10 minuten heb je het warm.",
    "Muts en handschoenen maken een groot verschil.",
    "Glad? Loop rustig op een veilige route, of schuif je training een dag.",
  ]},
  { icon: "😴", title: "Ploegendienst, slaap en herstel", voor: ["Nick"], items: [
    "Na een nachtdienst eerst slapen, dan pas lopen. Op een slaaptekort voelt alles zwaarder.",
    "Lopen voor een late dienst werkt vaak het best: je bent uitgerust en hebt de rest van de dag.",
    "Je wordt sterker tussen je trainingen, niet tijdens.",
    "Ziek of koorts: niet lopen. Daarna rustig de draad weer oppakken.",
  ]},
  { icon: "🩹", title: "Als er iets opspeelt", items: [
    "Spierpijn in de eerste weken is normaal. Dat zakt vanzelf.",
    "Zeurende schenen komen veel voor bij beginners. Een paar dagen rust, daarna die week nog een keer.",
    "Stekende pijn, of pijn die de volgende ochtend erger is? Stoppen en laat het me weten.",
    "Twijfel je? Stuur me gewoon een berichtje.",
  ]},
];

const BADGES = [
  { id: "first",   icon: "👟", name: "Begonnen",       desc: "1 training afgevinkt",              test: (s) => s.done >= 1 },
  { id: "week",    icon: "✅", name: "Week compleet",  desc: "Een hele week afgerond",            test: (s) => s.fullWeeks >= 1 },
  { id: "tien",    icon: "⏱️", name: "10 minuten",     desc: "10 minuten aan één stuk gelopen",   test: (s) => s.mijl.has("tien") },
  { id: "streak",  icon: "🔥", name: "Op dreef",       desc: "Reeks van 6 trainingen",            test: (s) => s.streak >= 6 },
  { id: "half",    icon: "⚡", name: "Halverwege",     desc: "50% van je schema",                 test: (s) => s.done >= s.total / 2 },
  { id: "twintig", icon: "🌟", name: "20 minuten",     desc: "20 minuten aan één stuk gelopen",   test: (s) => s.mijl.has("twintig") },
  { id: "trouw",   icon: "💪", name: "Volhouder",      desc: "4 hele weken afgerond",             test: (s) => s.fullWeeks >= 4 },
  { id: "finale",  icon: "🏅", name: "30 minuten",     desc: "Een half uur non-stop gelopen",     test: (s) => s.raceDone },
];

/* ================================================================== *
 *  State
 * ================================================================== */
const LEGACY_KEYS = CONFIG.legacyKeys || [];

function leesSleutel(k) {
  try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : null; }
  catch { return null; }
}
function aantalSessies(o) { return o ? Object.keys(o).filter((k) => /^w\d+-/.test(k)).length : 0; }
function samenvoegen(hoofd, extra) { return { ...extra, ...hoofd }; }

/* Voortgang laden. Staat er iets onder een oudere opslagsleutel, dan nemen we
   dat over, zodat niemand zijn afgevinkte trainingen kwijtraakt. */
function loadLog() {
  let uit = leesSleutel(STORE_KEY) || {};
  const eigen = aantalSessies(uit);
  LEGACY_KEYS.forEach((k) => {
    const oud = leesSleutel(k);
    if (aantalSessies(oud)) uit = samenvoegen(uit, oud);
  });
  if (aantalSessies(uit) > eigen) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(uit)); } catch {}
  }
  return uit;
}
function saveLog() {
  log.__saved = Date.now();
  try { localStorage.setItem(STORE_KEY, JSON.stringify(log)); } catch {}
  idbZet(log, STORE_KEY);
  renderLaatstOpgeslagen();
}

/* ----- Tweede back-up in IndexedDB ---------------------------------- *
 *  localStorage kan door de browser worden opgeruimd. Elke opslag gaat
 *  daarom ook naar IndexedDB; bij opstarten halen we terug wat vollediger is.
 * -------------------------------------------------------------------- */
const IDB_NAAM = "bartlopen-runcoach", IDB_STORE = "logs";
function idbOpen() {
  return new Promise((ok, nee) => {
    if (!window.indexedDB) return nee(new Error("geen indexedDB"));
    const r = indexedDB.open(IDB_NAAM, 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains(IDB_STORE)) r.result.createObjectStore(IDB_STORE);
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => nee(r.error);
  });
}
async function idbZet(data, sleutel = STORE_KEY) {
  try {
    const db = await idbOpen();
    await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readwrite");
      t.objectStore(IDB_STORE).put(JSON.parse(JSON.stringify(data)), sleutel);
      t.oncomplete = ok; t.onerror = () => nee(t.error);
    });
  } catch {}
}
async function idbHaal(sleutel = STORE_KEY) {
  try {
    const db = await idbOpen();
    return await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readonly");
      const q = t.objectStore(IDB_STORE).get(sleutel);
      q.onsuccess = () => ok(q.result || null);
      q.onerror = () => nee(q.error);
    });
  } catch { return null; }
}
function herstelUitBackup() {
  const sleutel = STORE_KEY;
  return idbHaal(sleutel).then((kopie) => {
    if (sleutel !== STORE_KEY) return false;
    if (!kopie) { idbZet(log, sleutel); return false; }
    if (aantalSessies(kopie) > aantalSessies(log)) {
      log = samenvoegen(log, kopie);
      saveLog(); renderAll();
      toast("Je voortgang is teruggehaald 🔄");
      return true;
    }
    idbZet(log);
    return false;
  }).catch(() => false);
}
function renderLaatstOpgeslagen() {
  const el = document.getElementById("lastSaved");
  if (!el) return;
  const t = log.__saved;
  if (!t) { el.textContent = ""; return; }
  const d = new Date(t), pad = (n) => String(n).padStart(2, "0");
  el.textContent = `Laatst opgeslagen: ${d.getDate()}-${pad(d.getMonth() + 1)} om ${pad(d.getHours())}:${pad(d.getMinutes())} · ${aantalSessies(log)} trainingen ingevuld`;
}
let log = loadLog();

const sid = (week, day) => `w${week}-${day}`;
const flatSessions = PLAN.flatMap((w) => w.sessions.map((s) => ({ ...s, week: w.week })));
const totalSessions = flatSessions.length;
const LAST_SESSION = flatSessions[flatSessions.length - 1];
/* Vaste ankers, zodat behaalde badges niet verschuiven als er weken bijkomen. */
const TIJDRIT_SESSION = { week: IS_MIRRE ? 7 : 10, day: "d3" };  /* mijlpaal: 20 minuten aan één stuk */
const MARATHON_SESSION = { week: IS_MIRRE ? 12 : 16, day: "d3" }; /* de finale: 30 minuten non-stop */
/* Laatste dag waarop een training nog op tijd is: doordeweeks t/m vrijdag, weekend t/m zondag. */
const DAY_OFFSET = { ma: 0, di: 1, wo: 2, do: 3, vr: 4, za: 5, zo: 6, d1: 1, d2: 3, d3: 5 };

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function dateAtDay(dayIndex) {
  const date = new Date(schedStartMs());
  date.setDate(date.getDate() + dayIndex);
  date.setHours(12, 0, 0, 0);
  return date;
}

function sessionDate(week, day) {
  return dateAtDay((week - 1) * 7 + (DAY_OFFSET[day] ?? 0));
}

function isoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function planningEntries() {
  return Array.isArray(log.__planning) ? log.__planning : [];
}

function planningForWeek(week) {
  const start = isoDate(dateAtDay((week - 1) * 7));
  const end = isoDate(dateAtDay((week - 1) * 7 + 6));
  return planningEntries().filter((entry) => entry.start <= end && (entry.end || entry.start) >= start);
}

function parseTime(str) {
  if (!str) return null;
  const parts = String(str).split(":").map((p) => parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] * 60;
}

function durationParts(str) {
  const total = parseTime(str) || 0;
  return { minutes: Math.floor(total / 60), seconds: total % 60 };
}

function durationValue(minutes, seconds) {
  const m = Math.max(0, parseInt(minutes, 10) || 0);
  const s = Math.min(59, Math.max(0, parseInt(seconds, 10) || 0));
  return `${m}:${String(s).padStart(2, "0")}`;
}
function paceSeconds(distance, timeStr) {
  const d = parseFloat(String(distance).replace(",", "."));
  const sec = parseTime(timeStr);
  if (!d || !sec) return null;
  return sec / d;
}
function fmtPace(perKm) {
  if (!perKm) return null;
  const m = Math.floor(perKm / 60);
  const s = Math.round(perKm % 60);
  return `${m}:${String(s).padStart(2, "0")} /km`;
}

/* Afgeleide statistieken uit de log */
function computeStats() {
  let done = 0, km = 0, maxDist = 0, maxTime = 0, bestPace = 0, secs = 0, raceDone = false;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (!e || !e.done) return;
    done++;
    const d = parseFloat(String(e.distance || "").replace(",", ".")) || 0;
    km += d;
    if (d > maxDist) maxDist = d;
    const t = parseTime(e.time) || 0;
    secs += t;
    if (t > maxTime) maxTime = t;
    const p = paceSeconds(e.distance, e.time);
    if (p && (bestPace === 0 || p < bestPace)) bestPace = p;
    if (s.week === MARATHON_SESSION.week && s.day === MARATHON_SESSION.day) {
      raceDone = true;
    }
  });
  let streak = 0, run = 0;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (e && e.done) { run++; streak = Math.max(streak, run); } else run = 0;
  });
  let fullWeeks = 0;
  PLAN.forEach((w) => {
    if (w.sessions.every((s) => log[sid(w.week, s.day)]?.done)) fullWeeks++;
  });
  const klaar = (a) => !!log[sid(a.week, a.day)]?.done;
  const tijdritDone = klaar(TIJDRIT_SESSION);
  /* Mijlpalen: 10, 20 en 30 minuten aan één stuk. */
  const mijl = new Set(PLAN.flatMap((w) => w.sessions.filter((x) => x.mijlpaal && klaar({ week: w.week, day: x.day })).map((x) => x.mijlpaal)));
  return { done, total: totalSessions, km, maxDist, maxTime, bestPace, secs, raceDone, tijdritDone, mijl, streak, fullWeeks };
}

function currentWeek() {
  const diff = Math.floor((Date.now() - schedStartMs()) / (7 * 864e5));
  /* Uit PLAN afleiden, niet uit TOTAL_WEEKS: anders blijft de huidige week
     hangen op de oude laatste week zodra er weken bijkomen. */
  return Math.min(PLAN[PLAN.length - 1].week, Math.max(1, diff + 1));
}

/* ================================================================== *
 *  Rendering
 * ================================================================== */
const $ = (id) => document.getElementById(id);

function animateCount(el, to, suffix = "") {
  const dur = 700, t0 = performance.now();
  const dec = to % 1 !== 0;
  function step(t) {
    const k = Math.min(1, (t - t0) / dur);
    const v = to * (1 - Math.pow(1 - k, 3));
    el.textContent = (dec ? v.toFixed(1).replace(".", ",") : Math.round(v)) + suffix;
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function renderHero(stats) {
  $("runnerName").textContent = wieBenIk() || "Nick & Mirre";
  $("goalText").textContent = GOAL_PERSOON[wieBenIk()] || GOAL;
  const pct = Math.round((stats.done / stats.total) * 100);
  $("ringPct").textContent = `${pct}%`;
  const r = 52, c = 2 * Math.PI * r;
  const fg = $("ringFg");
  fg.style.strokeDasharray = c;
  fg.style.strokeDashoffset = c;
  requestAnimationFrame(() => { fg.style.strokeDashoffset = c * (1 - pct / 100); });
  const mottos = CONFIG.mottos || ["Zet 'm op, strijder!", "Lekker bezig, strijder!", "Je bouwt 'm rustig op, strijder.", "Halverwege, knap volgehouden! ⚡", "Bijna race-klaar, strijder!", "Finisher! Wat een prestatie, strijder. 🏅"];
  $("heroMotto").textContent =
    stats.raceDone ? mottos[5] : pct >= 80 ? mottos[4] : pct >= 50 ? mottos[3] : pct >= 20 ? mottos[2] : pct > 0 ? mottos[1] : mottos[0];
  renderCountdown();
  renderSubgoal();
}

function raceTarget() {
  /* Het eerstvolgende doel dat nog moet komen. Gelopen = datum voorbij óf afgevinkt.
     Via dateAtDay rekenen, niet met milliseconden: dat schuift bij de zomertijd. */
  const vandaag = new Date().setHours(0, 0, 0, 0);
  const datumVan = (w) => {
    const d = w.sessions[w.sessions.length - 1].day;
    /* Flexibele dag: het doel kan de hele week, dus pas na zondag is het voorbij. */
    return dateAtDay((w.week - 1) * 7 + (/^d\d+$/.test(d) ? 6 : (DAY_OFFSET[d] ?? 6))).setHours(0, 0, 0, 0);
  };
  const doelen = PLAN.filter((w) => w.race || w.finish || w.tuneup);
  const gelopen = (w) => {
    const d = w.sessions[w.sessions.length - 1].day;
    return datumVan(w) < vandaag || !!log[sid(w.week, d)]?.done;
  };
  const volgende = doelen.find((w) => !gelopen(w));
  const rw = volgende || doelen[doelen.length - 1] || PLAN[PLAN.length - 1];
  const rs = rw.sessions[rw.sessions.length - 1];
  return { rw, rs, date: new Date(datumVan(rw)), allesGelopen: !volgende };
}

function raceInfo() {
  const { rs, date, allesGelopen } = raceTarget();
  const days = Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
  return { days: allesGelopen ? -1 : days, name: rs.countdown || rs.title.replace(/^[^\p{L}\d]+/u, "").trim() };
}

const NL_DAG = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const NL_MAAND = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
function renderSubgoal() {
  const el = document.querySelector(".hero-subgoal");
  if (!el) return;
  const { rw, rs, date, allesGelopen } = raceTarget();
  const d = new Date(date);
  const voorbij = allesGelopen || new Date(date).setHours(12, 0, 0, 0) < new Date().setHours(0, 0, 0, 0);
  const soort = rw.race ? "🏁 Doelrace" : rw.finish ? "🎉 Mijlpaal" : "🎯 Tussendoel";
  /* Flexibele trainingen hebben geen vaste dag: dan noemen we de week. */
  const ma = dateAtDay((rw.week - 1) * 7);
  const wanneer = /^d\d+$/.test(rs.day)
    ? `week van ${ma.getDate()} ${NL_MAAND[ma.getMonth()]}`
    : `${NL_DAG[d.getDay()]} ${d.getDate()} ${NL_MAAND[d.getMonth()]}`;
  const kop = `${voorbij ? "🎉 Gelopen" : soort} · ${wanneer}`;
  el.innerHTML = `<span>${kop}</span><strong>${rw.raceSub || rs.title.replace(/^[^\p{L}\d]+/u, "").trim()}</strong>`;
}

function renderCountdown() {
  const motto = $("heroMotto");
  if (!motto) return;
  let el = $("raceCountdown");
  if (!el) {
    el = document.createElement("p");
    el.id = "raceCountdown";
    el.className = "hero-countdown";
    motto.after(el);
  }
  const { days, name } = raceInfo();
  /* Flexibele dagen: de training kan elke dag van die week, dus tellen we in weken. */
  const { rw: doelWeek, rs: doelSessie } = raceTarget();
  if (/^d\d+$/.test(doelSessie.day) && days >= 0) {
    const over = doelWeek.week - (Math.floor((Date.now() - schedStartMs()) / (7 * 864e5)) + 1);
    el.textContent =
      over <= 0 ? `🔥 deze week: ${name}!` :
      over === 1 ? `🗓️ volgende week: ${name}` :
      `🗓️ nog ${over} weken tot je ${name}`;
    return;
  }
  const wks = Math.round(days / 7), mon = Math.round(days / 30);
  el.textContent =
    days > 180 ? `🗓️ jouw grote doel: over ~${mon} maanden, ${name}` :
    days > 14 ? `🗓️ nog ${wks} weken tot je ${name}` :
    days > 1 ? `🗓️ nog ${days} dagen tot je ${name}` :
    days === 1 ? `🗓️ morgen is het zover: ${name}!` :
    days === 0 ? `🔥 vandaag is het zover: ${name}!` :
    `🎉 ${name} volbracht, chapeau!`;
}

function renderStats(stats) {
  animateCount($("statDone"), stats.done);
  animateCount($("statKm"), Math.round(stats.km * 10) / 10, " km");
  animateCount($("statStreak"), stats.streak);
  const cw = currentWeek();
  const wk = PLAN.find((w) => w.week === cw);
  const wkDone = wk.sessions.filter((s) => log[sid(cw, s.day)]?.done).length;
  $("statWeek").textContent = `${wkDone}/${wk.sessions.length}`;
}

/* ----- Verbrandingsteller (Nick) ------------------------------------- *
 *  Nick wil zien wat hij verbrandt. Schatting met MET-waarden:
 *  rustig joggen 7, stevig wandelen 4. kcal = MET × kg × uren.
 *  7700 kcal is ongeveer 1 kg vet. Gewicht blijft op de telefoon.
 * --------------------------------------------------------------------- */
const GEWICHT_STD = 90;
const KCAL_PER_HALVE_KILO = 3850;
function gewicht() {
  try { const g = Number(localStorage.getItem(`${STORE_KEY}.gewicht`)); return g >= 40 && g <= 200 ? g : 0; } catch { return 0; }
}
const kcalVan = (s) => (s && s.jog != null) ? Math.round((7 * s.jog + 4 * s.wandel) / 60 * (gewicht() || GEWICHT_STD)) : 0;
const nlGetal = (n) => Math.round(n).toLocaleString("nl-NL");
function verbrandChip(s, gedaan) {
  const k = kcalVan(s);
  if (!k) return "";
  return `<div class="vb-chip"><span>🔥</span><span>${gedaan ? "Deze training verbrandde" : "Deze training verbrandt"} <b>± ${k} kcal</b><small>${nlNum(s.jog)} min joggen · ${nlNum(s.wandel)} min wandelen</small></span></div>`;
}
function renderVerbranding() {
  let box = $("vbKaart");
  if (IS_MIRRE || !PLAN.some((w) => w.sessions.some((s) => s.jog != null))) { box?.remove(); return; }
  if (!box) {
    box = document.createElement("section");
    box.id = "vbKaart"; box.className = "vb-kaart reveal in";
    document.querySelector(".stats-grid")?.after(box);
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-vb=kg]")) { box.classList.add("is-kg"); box.querySelector("input")?.focus(); }
      if (e.target.closest("[data-vb=ok]")) {
        const v = Number(String(box.querySelector("input").value).replace(",", "."));
        if (v >= 40 && v <= 200) { try { localStorage.setItem(`${STORE_KEY}.gewicht`, String(Math.round(v))); } catch {} toast("⚖️ Opgeslagen, je verbranding is bijgewerkt"); }
        renderVerbranding();
      }
    });
  }
  const gedaan = flatSessions.filter((s) => log[sid(s.week, s.day)]?.done && s.jog != null);
  const cw = currentWeek();
  const totaal = gedaan.reduce((n, s) => n + kcalVan(s), 0);
  const week = gedaan.filter((s) => s.week === cw).reduce((n, s) => n + kcalVan(s), 0);
  const jogMin = gedaan.reduce((n, s) => n + s.jog, 0);
  const langste = gedaan.reduce((n, s) => Math.max(n, s.stuk), 0);
  const halve = Math.floor(totaal / KCAL_PER_HALVE_KILO);
  const rest = KCAL_PER_HALVE_KILO - (totaal % KCAL_PER_HALVE_KILO);
  const pct = Math.round(((totaal % KCAL_PER_HALVE_KILO) / KCAL_PER_HALVE_KILO) * 100);
  const doel = halve ? `je ${halve + 1}e halve kilo` : "je eerste halve kilo";
  const kg = gewicht();
  box.classList.remove("is-kg");
  box.innerHTML = `
    <div class="vb-kop"><span class="vb-kicker">🔥 Jouw verbranding</span><button type="button" class="vb-kg" data-vb="kg">${kg ? `${kg} kg` : "gewicht?"} ✎</button></div>
    <div class="vb-groot"><strong>${nlGetal(totaal)}</strong><span>kcal verbrand</span></div>
    <div class="vb-balk" role="img" aria-label="${pct}% op weg naar ${doel}"><i style="width:${Math.max(pct, totaal ? 3 : 0)}%"></i></div>
    <p class="vb-sub">${totaal ? `Nog <b>${nlGetal(rest)} kcal</b> tot ${doel} vet` : "Vink je eerste training af en zie het oplopen"}${halve ? ` · al ${nlNum(halve / 2)} kg 💪` : ""}</p>
    <div class="vb-tegels">
      <div><b>${nlGetal(week)}</b><span>kcal deze week</span></div>
      <div><b>${nlNum(Math.round(jogMin))}</b><span>min gejogd</span></div>
      <div><b>${nlNum(langste)}</b><span>min langste stuk</span></div>
    </div>
    <form class="vb-kgform" onsubmit="return false"><label>Wat weeg je ongeveer?<input type="number" inputmode="decimal" min="40" max="200" placeholder="bv. 90" value="${kg || ""}"></label><button type="submit" data-vb="ok">Opslaan</button></form>
    <p class="vb-noot">Een schatting. Afvallen doe je vooral in de keuken; dit helpt flink mee.</p>`;
}

function renderNextUp() {
  const cw = currentWeek();
  const next =
    flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done) ||
    flatSessions.find((s) => !log[sid(s.week, s.day)]?.done);
  const box = $("nextUp");
  if (!next) {
    box.innerHTML = `<div class="nextup-card done"><span class="nextup-eyebrow">🏅 Schema compleet</span><strong>Alles afgevinkt, chapeau, ${mijnNaam()}!</strong></div>`;
    return;
  }
  const z = zoneByKey[next.zone];
  box.innerHTML = `
    <button class="nextup-card zone-${next.zone}" data-week="${next.week}" data-day="${next.day}">
      <span class="nextup-eyebrow">Volgende training · week ${next.week} · ${next.dayLabel}</span>
      <strong>${next.title}</strong>
      <span class="nextup-meta">${nlNum(next[UNIT])} ${UNIT_LABEL} · ${z.name}</span>
      <span class="nextup-go">Openen ›</span>
    </button>`;
  box.querySelector(".nextup-card").addEventListener("click", () => openDetail(next.week, next.day));
}

const PLANNING_META = {
  race: {
    icon: "🏁", label: "Tussentijdse race",
    advice: "Laat deze race je lange training vervangen. Houd de training ervoor rustig en plan daarna minimaal één hersteldag.",
  },
  vacation: {
    icon: "🌴", label: "Vakantie",
    advice: "Gemiste trainingen hoef je niet in te halen. Pak bij thuiskomst de eerstvolgende rustige training op.",
  },
  rest: {
    icon: "🩹", label: "Rust / blessure",
    advice: "Herstel gaat voor het schema. Hervat pas pijnvrij en bouw de eerste week extra rustig op.",
  },
};

function formatPlanDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" });
}

function renderPlanning() {
  const list = $("planningList");
  if (!list) return;
  const entries = [...planningEntries()].sort((a, b) => a.start.localeCompare(b.start));
  if (!entries.length) {
    list.innerHTML = `<div class="planning-empty"><span>🗓️</span><p>Nog niets gepland. Voeg een vakantie of oefenwedstrijd toe zodra je die weet.</p></div>`;
    return;
  }
  list.innerHTML = entries.map((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    const period = entry.end && entry.end !== entry.start
      ? `${formatPlanDate(entry.start)} – ${formatPlanDate(entry.end)}`
      : formatPlanDate(entry.start);
    return `<article class="planning-item plan-${entry.type}">
      <span class="planning-icon">${meta.icon}</span>
      <div class="planning-copy">
        <span class="planning-type">${meta.label} · ${period}</span>
        <strong>${escapeHtml(entry.title)}</strong>
        ${entry.note ? `<p>${escapeHtml(entry.note)}</p>` : ""}
        <p class="planning-advice"><b>Coachadvies:</b> ${meta.advice}</p>
      </div>
      <button class="planning-remove" type="button" data-plan-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(entry.title)} verwijderen">×</button>
    </article>`;
  }).join("");
  list.querySelectorAll(".planning-remove").forEach((button) => {
    button.addEventListener("click", () => {
      log.__planning = planningEntries().filter((entry) => entry.id !== button.dataset.planId);
      saveLog();
      renderAll();
      toast("Uit je planning verwijderd");
    });
  });
}

function renderZones() {
  $("zonesList").innerHTML = ZONES.map((z) => `
    <div class="zone-row zone-${z.key}">
      <span class="zone-dot"></span>
      <div class="zone-main"><strong>${z.name}</strong><span>${z.info}</span></div>
      <span class="zone-pace">${z.pace}${ZONE_SUFFIX ? `<small>${ZONE_SUFFIX}</small>` : ""}</span>
    </div>`).join("");
}

function renderChart() {
  const volumeSub = document.querySelector("#volumeChart")?.closest(".panel")?.querySelector(".panel-sub");
  if (volumeSub) volumeSub.textContent = `${(typeof UNIT !== "undefined" ? UNIT : "min") === "min" ? "minuten" : "kilometers"} · gepland · gedaan`;
  const cwBar = currentWeek();
  const max = Math.max(...PLAN.map((w) => w.sessions.reduce((n, s) => n + s[UNIT], 0)));
  $("volumeChart").innerHTML = PLAN.map((w) => {
    const planned = w.sessions.reduce((n, s) => n + s[UNIT], 0);
    const doneMin = w.sessions.reduce((n, s) => n + (log[sid(w.week, s.day)]?.done ? s[UNIT] : 0), 0);
    const h = Math.round((planned / max) * 100);
    const fill = planned ? Math.round((doneMin / planned) * 100) : 0;
    const cls = ((w.race || w.tuneup || w.finish) ? "is-race" : w.recovery ? "is-rest" : "") + (w.week === cwBar ? " is-now" : "");
    return `
      <div class="bar ${cls}" title="Week ${w.week}: ${nlNum(Math.round(planned * 10) / 10)} ${UNIT_LABEL} gepland">
        <div class="bar-track" style="height:${h}%">
          <div class="bar-fill" style="height:${fill}%"></div>
        </div>
        <span class="bar-x">${w.week}</span>
      </div>`;
  }).join("");
}

function tagOf(w) {
  if (w.finish) return `<span class="week-tag tag-race">Finale</span>`;
  if (w.race) return `<span class="week-tag tag-race">Raceweek</span>`;
  if (w.tuneup) return `<span class="week-tag tag-tuneup">${w.tuneupTag || "Wedstrijd"}</span>`;
  if (w.recovery) return `<span class="week-tag tag-rest">Herstel</span>`;
  if (w.taper) return `<span class="week-tag tag-taper">Taper</span>`;
  return "";
}

function renderWeeks() {
  const cw = currentWeek();
  const todayIso = isoDate(new Date());
  let html = "", lastPhase = "";
  PLAN.forEach((w, i) => {
    if (w.phase !== lastPhase) { html += `<h4 class="sub-phase reveal">${w.phase}</h4>`; lastPhase = w.phase; }
    const sess = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const z = zoneByKey[s.zone];
      const pace = fmtPace(paceSeconds(e.distance, e.time));
      const bits = [];
      if (e.distance) bits.push(`${e.distance} km`);
      if (pace) bits.push(pace);
      if (e.hr) bits.push(`${e.hr} bpm`);
      const logged = bits.length ? `<span class="session-logged">📊 ${bits.join(" · ")}</span>` : "";
      const lastDay = w.sessions[w.sessions.length - 1].day;
      const isRaceSession = (w.race || w.tuneup || w.finish) && s.day === lastDay;
      const isToday = !/^d\d+$/.test(s.day) && isoDate(sessionDate(w.week, s.day)) === todayIso;
      const raceKicker = isRaceSession
        ? `<span class="session-race-kicker">${w.raceLabel || (w.race ? "🏅 Doelrace" : w.tuneup ? "🏁 Wedstrijd" : "🏁 Finale")}</span>`
        : "";
      const isFlexibleSlot = /^d\d+$/.test(s.day);
      const badgeLabel = isFlexibleSlot ? s.day.slice(1) : s.dayLabel.slice(0, 2);
      return `
        <button class="session zone-${s.zone} ${isRaceSession ? "is-race-session" : ""} ${e.done ? "is-done" : ""} ${isToday ? "is-today" : ""}" data-week="${w.week}" data-day="${s.day}">
          <span class="session-day ${isFlexibleSlot ? "is-slot" : ""}" title="${s.dayLabel}">${isRaceSession ? "<small>🏁</small>" : ""}${badgeLabel}</span>
          <span class="session-body">
            ${raceKicker}
            <span class="session-title">${s.title}${isToday ? ' <span class="today-badge">Vandaag</span>' : ""}</span>
            <span class="session-meta">${nlNum(s[UNIT])} ${UNIT_LABEL} · ${s.kind}</span>
            ${logged}
          </span>
          <span class="session-check">${e.done ? "✓" : ""}</span>
        </button>`;
    }).join("");
    const weekPlans = planningForWeek(w.week);
    const planStrip = weekPlans.length ? `<div class="week-planning">${weekPlans.map((entry) => {
      const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
      return `<span>${meta.icon} ${escapeHtml(entry.title)}</span>`;
    }).join("")}</div>` : "";
    html += `
      <article class="week-card reveal ${w.tuneup ? "is-tuneup-week" : ""} ${w.race ? "is-goal-race-week" : ""} ${w.week === cw ? "is-current" : ""} ${w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? "is-complete" : "is-missed") : ""}" style="--i:${i % 4}">
        <header class="week-head">
          <div><span class="week-no">Week ${w.week}</span><span class="week-dates">${weekDateLabel(w)}</span></div>
          ${w.week === cw ? `<span class="week-tag tag-now">Nu</span>` : w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? `<span class="week-tag tag-done">✓ af</span>` : `<span class="week-tag tag-missed">gemist</span>`) : tagOf(w)}
        </header>
        ${planStrip}
        ${w.note ? `<p class="week-note">${w.note}</p>` : ""}
        <div class="session-list">${sess}</div>
      </article>`;
  });
  $("weeksList").innerHTML = html;
  /* Koppen altijd kloppend met het schema */
  const schemaKop = [...document.querySelectorAll(".phase-head")].find((e) => /Het schema/.test(e.textContent));
  if (schemaKop) schemaKop.textContent = `Het schema · ${PLAN.length} weken`;
  $("weeksList").querySelectorAll(".session").forEach((b) =>
    b.addEventListener("click", () => openDetail(+b.dataset.week, b.dataset.day)));
  observeReveals();
}

function renderBadges(stats) {
  $("badgeGrid").innerHTML = BADGES.map((b) => {
    const got = b.test(stats);
    return `
      <div class="badge ${got ? "got" : "locked"}" title="${b.desc}">
        <span class="badge-icon">${got ? b.icon : "🔒"}</span>
        <strong>${b.name}</strong>
        <span class="badge-desc">${b.desc}</span>
      </div>`;
  }).join("");
}

function renderInfo() {
  /* Open kaarten blijven open als de lijst opnieuw wordt getekend. */
  const open = new Set([...document.querySelectorAll("#infoList details[open]")].map((d) => d.dataset.i));
  const eerste = !document.querySelector("#infoList details");
  const wie = wieBenIk();
  $("infoList").innerHTML = INFO.map((c, i) => (wie && c.voor && !c.voor.includes(wie)) ? "" : `
    <details class="info-card" data-i="${i}" ${(eerste && i === 0) || open.has(String(i)) ? "open" : ""}>
      <summary><span class="info-icon">${c.icon}</span><span class="info-title">${c.title}</span></summary>
      <ul>${c.items.map((t) => `<li>${t}</li>`).join("")}</ul>
    </details>`).join("");
}

/* ----- Snelknop: gelijk naar je trainingen ------------------------------ */
function renderNaarTrainingen() {
  const hero = document.querySelector("#listView .hero");
  if (!hero) return;
  let btn = document.getElementById("naarTrainingen");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "naarTrainingen";
    btn.type = "button";
    btn.className = "naar-trainingen";
    btn.addEventListener("click", naarTrainingen);
    hero.insertAdjacentElement("afterend", btn);
  }
  const cw = currentWeek();
  const laatste = PLAN[PLAN.length - 1].week;
  const volgende = flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done);
  const sub = volgende
    ? `Week ${cw} van ${laatste} · volgende: ${volgende.title.replace(/^[^\p{L}\d]+/u, "").trim()}`
    : `Week ${cw} van ${laatste} · bekijk je schema`;
  const emoji = (typeof CONFIG !== "undefined" && CONFIG.footEmoji) || "🏃";
  btn.setAttribute("aria-label", `Gelijk naar je trainingen. ${sub}`);
  btn.innerHTML = `<span class="nt-icoon" aria-hidden="true">${emoji}</span>` +
    `<span class="nt-tekst"><strong>Gelijk naar je trainingen</strong><small>${escapeHtml(sub)}</small></span>` +
    `<span class="nt-pijl" aria-hidden="true">↓</span>`;
}
function naarTrainingen() {
  const doel = document.querySelector(".week-card.is-current") || document.querySelector(".weeks");
  if (!doel) return;
  doel.classList.add("in");
  const bar = document.querySelector(".topbar");
  const y = doel.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 8;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function addJumpButton() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head || document.getElementById("jumpNow")) return;
  const btn = document.createElement("button");
  btn.id = "jumpNow";
  btn.type = "button";
  btn.className = "jump-now";
  btn.textContent = "Naar deze week ↓";
  btn.addEventListener("click", () =>
    document.querySelector(".week-card.is-current")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  head.insertAdjacentElement("afterend", btn);
}

/* ----- Extra's: begroeting, records, consistentie ------------------- */
function greetingWord() {
  const h = new Date().getHours();
  return h < 6 ? "Goedenacht" : h < 12 ? "Goedemorgen" : h < 18 ? "Goedemiddag" : "Goedenavond";
}
function renderGreeting() {
  const copy = document.querySelector(".hero-copy");
  if (!copy) return;
  let el = document.getElementById("heroGreeting");
  if (!el) {
    el = document.createElement("p");
    el.id = "heroGreeting";
    el.className = "hero-greeting";
    copy.insertBefore(el, copy.firstChild);
  }
  el.textContent = `${greetingWord()}, ${mijnNaam()} 👋`;
}
function renderRecords(stats) {
  const anchor = document.querySelector(".weeks");
  if (!anchor) return;
  let sec = document.getElementById("recordsPanel");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "recordsPanel";
    sec.className = "panel reveal";
    anchor.parentNode.insertBefore(sec, anchor);
  }
  const pace = fmtPace(stats.bestPace);
  const longest = UNIT === "min"
    ? (stats.maxTime ? `${Math.round(stats.maxTime / 60)} min` : "–")
    : (stats.maxDist ? `${nlNum(stats.maxDist)} km` : "–");
  const totaalMin = stats.secs ? `${Math.round(stats.secs / 60)} min` : "–";
  const rows = UNIT === "min"
    ? [
        stats.bestPace ? ["⚡ Snelste tempo", pace] : ["✅ Trainingen gedaan", String(stats.done)],
        ["⏱️ Langste loop", longest],
        ["📊 Totaal gelopen", totaalMin],
        ["🔥 Langste reeks", String(stats.streak)],
      ]
    : [
        ["⚡ Snelste tempo", pace || "–"],
        ["🏔️ Verste loop", longest],
        ["📊 Totaal gelopen", `${nlNum(Math.round(stats.km * 10) / 10)} km`],
        ["🔥 Langste reeks", String(stats.streak)],
      ];
  sec.innerHTML = `<h3 class="panel-head">Jouw records</h3>
    <div class="records">${rows.map(([l, v]) =>
      `<div class="record"><span class="record-val">${v}</span><span class="record-label">${l}</span></div>`).join("")}</div>`;
}
function renderConsistency() {
  const grid = document.querySelector(".stats-grid");
  if (!grid) return;
  let sec = document.getElementById("consistencyStrip");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "consistencyStrip";
    sec.className = "panel consistency-panel reveal";
    grid.parentNode.insertBefore(sec, grid.nextSibling);
  }
  const todayIso = isoDate(new Date());
  const cw = currentWeek();
  let done = 0, total = 0;
  const cols = PLAN.map((w) => {
    const cells = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const dIso = isoDate(sessionDate(w.week, s.day));
      total++;
      if (e.done) done++;
      const flex = /^d\d+$/.test(s.day);
      const voorbij = flex ? w.week < cw : dIso < todayIso;
      const cls = e.done ? "is-done" : voorbij ? "is-missed" : "is-todo";
      return `<span class="ccell ${cls}${!flex && dIso === todayIso ? " is-today" : ""}" title="Week ${w.week} \u00b7 ${s.dayLabel}"></span>`;
    }).join("");
    return `<div class="cweek${w.week === cw ? " is-current" : ""}"><div class="ccells">${cells}</div><span class="cweek-no">${w.week}</span></div>`;
  }).join("");
  const pct = total ? Math.round((done / total) * 100) : 0;
  sec.innerHTML = `
    <h3 class="panel-head">Consistentie <span class="panel-sub">elk blokje is een training</span></h3>
    <div class="cweeks">${cols}</div>
    <div class="cons-foot">
      <div class="cons-legend"><span><i class="ck ck-done"></i>afgerond</span><span><i class="ck ck-missed"></i>gemist</span><span><i class="ck ck-todo"></i>komt nog</span></div>
      <span class="cons-score"><strong>${done}/${total}</strong> gedaan \u00b7 ${pct}%</span>
    </div>`;
}

/* ----- Schema opschuiven (drukke week) ------------------------------ */
const NL_MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
function weekOffset() { return (log && log.__weekOffset) || 0; }
function schedStartMs() { return START_DATE.getTime() + weekOffset() * 7 * 864e5; }
function weekDateLabel(w) {
  if (!weekOffset()) return w.dates;
  const mon = dateAtDay((w.week - 1) * 7), sun = dateAtDay((w.week - 1) * 7 + 6);
  return `${mon.getDate()} ${NL_MND[mon.getMonth()]}–${sun.getDate()} ${NL_MND[sun.getMonth()]}`;
}
function renderShiftControl() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head) return;
  let el = document.getElementById("shiftControl");
  if (!el) {
    el = document.createElement("div");
    el.id = "shiftControl";
    el.className = "shift-control reveal";
    head.insertAdjacentElement("afterend", el);
  }
  const off = weekOffset();
  const wk = (n) => `${n} week${n > 1 ? "en" : ""}`;
  el.innerHTML = off > 0
    ? `<div class="shift-copy"><strong>Schema ${wk(off)} opgeschoven</strong><span>Je hele schema loopt nu ${wk(off)} langer. Niks staat op gemist.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Nog een week</button><button id="shiftReset" type="button" class="ghost">Ongedaan maken</button></div>`
    : `<div class="shift-copy"><strong>Drukke week gehad?</strong><span>Schuif je hele schema een week op, dan raak je niks kwijt.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Schuif 1 week op ↦</button></div>`;
  el.querySelector("#shiftMore").addEventListener("click", () => {
    if (!confirm("Je hele schema een week opschuiven?\n\nAlle trainingen schuiven mee. Je kunt dit altijd terugzetten.")) return;
    log.__weekOffset = weekOffset() + 1; saveLog(); renderAll();
    toast("Schema een week opgeschoven 📅");
  });
  const rs = el.querySelector("#shiftReset");
  if (rs) rs.addEventListener("click", () => {
    log.__weekOffset = 0; saveLog(); renderAll();
    toast("Opschuiven ongedaan gemaakt");
  });

  /* Duidelijke melding bovenaan: een per ongeluk verschoven schema moet je
     meteen zien, niet pas als je ver naar beneden scrollt. */
  const hero = document.querySelector(".hero");
  let notice = document.getElementById("shiftNotice");
  if (off > 0 && hero) {
    if (!notice) {
      notice = document.createElement("div");
      notice.id = "shiftNotice";
      notice.className = "shift-notice";
      hero.insertAdjacentElement("afterend", notice);
    }
    notice.innerHTML = `<div class="shift-copy"><strong>\u{1F4C5} Je schema staat ${wk(off)} opgeschoven</strong><span>Daardoor sta je ${wk(off)} eerder in je schema dan de kalender. Klopt dat niet? Zet het gewoon terug.</span></div><div class="shift-btns"><button id="noticeReset" type="button">Zet terug</button></div>`;
    notice.querySelector("#noticeReset").addEventListener("click", () => {
      log.__weekOffset = 0; saveLog(); renderAll();
      toast("Schema teruggezet \u{1F4C5}");
    });
  } else if (notice) {
    notice.remove();
  }
}

function renderAll() {
  const stats = computeStats();
  renderHero(stats);
  renderDuo();
  renderNaarTrainingen();
  renderStats(stats);
  renderVerbranding();
  renderGreeting();
  renderConsistency();
  renderNextUp();
  renderPlanning();
  renderChart();
  renderZones();
  renderWeeks();
  addJumpButton();
  renderShiftControl();
  renderBadges(stats);
  renderRecords(stats);
  renderInfo();
  observeReveals();
}

/* ----- Nick of Mirre? ------------------------------------------------ */
function renderDuo() {
  const el = $("duoSwitch");
  if (!el) return;
  if (!el.dataset.klaar) {
    el.dataset.klaar = "1";
    el.innerHTML = `<span class="duo-label"></span>` + LOPERS.map(([naam, icoon]) =>
      `<button type="button" class="duo-btn" data-wie="${naam}">${icoon} ${naam}</button>`).join("");
    el.addEventListener("click", (e) => {
      const knop = e.target.closest(".duo-btn");
      if (!knop) return;
      const naam = knop.dataset.wie;
      /* Mirre kiest voor het eerst, maar er staan al vinkjes op deze telefoon? Vraag van wie ze zijn. */
      if (!wieBenIk() && naam === "Mirre") {
        const nick = leesSleutel(NICK_KEY), n = aantalSessies(nick);
        if (n && !aantalSessies(leesSleutel(MIRRE_KEY)) &&
            confirm(`Op deze telefoon staan al ${n} afgevinkte trainingen. Zijn die van jou, Mirre?`)) {
          try { localStorage.setItem(MIRRE_KEY, JSON.stringify(nick)); localStorage.removeItem(NICK_KEY); } catch {}
        }
      }
      try { localStorage.setItem(WIE_KEY, naam); } catch {}
      /* Ander schema? Dan opnieuw laden, zodat alles het juiste schema gebruikt. */
      if ((naam === "Mirre") !== IS_MIRRE) { window.location.reload(); return; }
      const vorige = STORE_KEY;
      STORE_KEY = persoonsKey();
      if (STORE_KEY !== vorige) { log = loadLog(); renderAll(); renderLaatstOpgeslagen(); herstelUitBackup(); }
      else renderAll();
      toast(`Hoi ${naam}! Dit is jouw schema 💪`);
    });
  }
  const wie = wieBenIk();
  if (wie) document.body.dataset.wie = wie; else delete document.body.dataset.wie;
  el.classList.toggle("is-kiezen", !wie);
  el.querySelector(".duo-label").textContent = wie ? "Ik ben" : "Wie ben jij? Tik je naam aan";
  el.querySelectorAll(".duo-btn").forEach((b) => {
    const aan = b.dataset.wie === wie;
    b.classList.toggle("is-on", aan);
    b.setAttribute("aria-pressed", String(aan));
  });
}

/* ----- Detailweergave ------------------------------------------------ */
function openDetail(week, day) {
  const w = PLAN.find((x) => x.week === week);
  const s = w.sessions.find((x) => x.day === day);
  /* Alleen de wedstrijd zelf is een wedstrijd, niet de andere trainingen in die week. */
  const isRaceDetail = (w.race || w.tuneup || w.finish) && s.day === w.sessions[w.sessions.length - 1].day;
  const id = sid(week, day);
  const e = log[id] || {};
  const z = zoneByKey[s.zone];
  const enteredTime = durationParts(e.time);

  $("detailTitle").textContent = `Week ${week} · ${s.dayLabel}`;
  $("detailBody").innerHTML = `
    <div class="detail-hero zone-${s.zone}">
      <span class="detail-kind">${s.kind} · ${nlNum(s[UNIT])} ${UNIT_LABEL}</span>
      <h2>${s.title}</h2>
      <p class="detail-goal">${s.goal}</p>
      <span class="detail-zone">${z.name} · ${z.info}</span>
    </div>

    <div class="coach-bubble">
      <div class="coach-ava">
        <img src="${CONFIG.coachPhoto}" alt="${CONFIG.coachName}" onerror="this.style.display='none'">
        <span>${COACH_INITIAL}</span>
      </div>
      <div class="coach-text">
        <strong>${CONFIG.coachName} <span class="coach-handle">${CONFIG.coachHandle}</span></strong>
        <p>${coachLine(s.zone)}</p>
      </div>
    </div>

    <section class="detail-block why">
      <h4>${isRaceDetail ? (s.kind === "Testloop" ? "Waarom deze testloop" : w.finish ? "Waarom deze mijlpaal" : "Waarom deze wedstrijd") : "Waarom deze training"}</h4>
      <p>${s.why || WHY[s.zone] || ""}</p>
    </section>

    <section class="detail-block">
      <h4>Opbouw</h4>
      <ol class="block-list">${s.blocks.map((b) => `<li>${b}</li>`).join("")}</ol>
    </section>

    <section class="detail-block">
      <h4>${isRaceDetail ? (s.kind === "Testloop" ? "Invullen na je testloop" : w.finish ? "Invullen na je mijlpaal" : "Invullen na de wedstrijd") : "Invullen na de training"}</h4>
      <div class="form-grid">
        <label>Afstand (km)
          <input id="fDistance" type="text" inputmode="decimal" placeholder="bv. 6,2" value="${escapeHtml(e.distance ?? "")}">
        </label>
        <label>Tijd
          <span class="duration-input">
            <input id="fTimeMinutes" type="number" inputmode="numeric" min="0" max="999" placeholder="36" value="${enteredTime.minutes || ""}" aria-label="Minuten">
            <span>min</span>
            <input id="fTimeSeconds" type="number" inputmode="numeric" min="0" max="59" placeholder="30" value="${enteredTime.seconds || ""}" aria-label="Seconden">
            <span>sec</span>
          </span>
        </label>
        <label class="full">Gemiddeld tempo
          <output id="fPace" class="pace-out">${fmtPace(paceSeconds(e.distance, e.time)) || "–"}</output>
        </label>
        <label>Hartslag (bpm)
          <input id="fHr" type="number" inputmode="numeric" placeholder="bv. 152" value="${escapeHtml(e.hr ?? "")}">
        </label>
        <label>Gevoel / zwaarte
          <select id="fFeel">
            ${["", "1 · heel licht", "2 · licht", "3 · prima", "4 · pittig", "5 · zwaar"]
              .map((o) => `<option value="${o}" ${String(e.feel ?? "") === o ? "selected" : ""}>${o || "Kies…"}</option>`).join("")}
          </select>
        </label>
        <label class="full">Notitie
          <textarea id="fNote" rows="2" placeholder="Hoe ging het?">${escapeHtml(e.note ?? "")}</textarea>
        </label>
      </div>
    </section>

    ${verbrandChip(s, e.done)}
    <div class="detail-actions">
      <button id="toggleDone" class="btn-primary ${e.done ? "is-done" : ""}">${e.done ? "✓ Gedaan" : "Markeer als gedaan"}</button>
      <button id="saveSession" class="btn-ghost">Opslaan</button>
    </div>`;

  const readTime = () => {
    if (!$("fTimeMinutes").value && !$("fTimeSeconds").value) return "";
    return durationValue($("fTimeMinutes").value, $("fTimeSeconds").value);
  };
  const recalc = () => ($("fPace").textContent = fmtPace(paceSeconds($("fDistance").value, readTime())) || "–");
  $("fDistance").addEventListener("input", recalc);
  $("fTimeMinutes").addEventListener("input", recalc);
  $("fTimeSeconds").addEventListener("input", () => {
    if (+$("fTimeSeconds").value > 59) $("fTimeSeconds").value = "59";
    recalc();
  });

  const collect = () => ({
    ...log[id],
    distance: $("fDistance").value.trim(),
    time: readTime(),
    hr: $("fHr").value.trim(),
    feel: $("fFeel").value,
    note: $("fNote").value.trim(),
  });

  $("saveSession").addEventListener("click", () => {
    log[id] = collect(); saveLog();
    toast("Opgeslagen 💾");
    closeDetail();
  });
  $("toggleDone").addEventListener("click", () => {
    const cur = collect();
    cur.done = !cur.done;
    log[id] = cur; saveLog();
    if (cur.done) {
      celebrate();
      toast(!isRaceDetail
        ? DONE[Math.floor(Math.random() * DONE.length)] + (kcalVan(s) ? ` +${kcalVan(s)} kcal 🔥` : "")
        : s.kind === "Testloop"
          ? "⏱️ Genoteerd! Coach Bart kijkt mee."
          : `🎉 30 minuten non-stop! Wat een topper, ${mijnNaam()}!`);
    }
    closeDetail();
  });

  showView("detail");
}

function closeDetail() { renderAll(); showView("list"); }

function showView(name) {
  const list = $("listView"), detail = $("detailView"), back = $("backButton");
  if (name === "detail") {
    list.classList.add("hidden");
    detail.classList.remove("hidden");
    requestAnimationFrame(() => detail.classList.add("is-in"));
    back.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    detail.classList.remove("is-in");
    back.classList.add("hidden");
    setTimeout(() => {
      detail.classList.add("hidden");
      list.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, 280);
  }
}

/* ----- Invliegende beelden -------------------------------------------- */
let io, initialRevealDone = false;
function observeReveals() {
  // Na de eerste keer: nieuw getekende blokken meteen tonen (geen her-animatie bij navigeren)
  if (initialRevealDone) {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    return;
  }
  io = io || new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

/* ----- Toast ----------------------------------------------------------- */
let toastT;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ----- Confetti --------------------------------------------------------- */
function celebrate() {
  const cv = $("confetti");
  const ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const cs = getComputedStyle(document.documentElement);
  const colors = ["--volt", "--flame", "--pastel-blue", "--violet"]
    .map((v) => cs.getPropertyValue(v).trim()).filter(Boolean).concat("#ffffff");
  const parts = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2, y: innerHeight / 3,
    vx: (Math.random() - 0.5) * 14, vy: Math.random() * -16 - 4,
    s: Math.random() * 7 + 4, c: colors[(Math.random() * colors.length) | 0],
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
  }));
  let frame = 0;
  (function loop() {
    frame++;
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach((p) => {
      p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      ctx.restore();
    });
    if (frame < 120) requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ================================================================== *
 *  Init
 * ================================================================== */
/* Branding uit CONFIG zetten (zodat templaten makkelijk is) */
document.title = `${CONFIG.appName}, ${CONFIG.coachHandle}`;
if ($("appName")) $("appName").textContent = CONFIG.appName;
if ($("brandHandle")) $("brandHandle").textContent = CONFIG.coachHandle;
if ($("footCredit")) {
  $("footCredit").innerHTML =
    `<span class="catch">${CONFIG.catchphrase}</span>` +
    `Coaching door ${CONFIG.coachName} · TikTok <strong>${CONFIG.coachHandle}</strong> ${CONFIG.footEmoji || "🏃\u200d♀️"}`;
}

function setPlanningForm(open) {
  const form = $("planningForm");
  const toggle = $("togglePlanningForm");
  form.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "× Sluiten" : "＋ Toevoegen";
  if (open && !$("planStart").value) $("planStart").value = isoDate(new Date());
}

$("togglePlanningForm").addEventListener("click", () => {
  setPlanningForm($("planningForm").classList.contains("hidden"));
});
$("cancelPlanning").addEventListener("click", () => setPlanningForm(false));
$("planningForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const start = $("planStart").value;
  const end = $("planEnd").value || start;
  if (end < start) {
    toast("De einddatum ligt vóór de startdatum");
    return;
  }
  const entry = {
    id: `plan-${Date.now()}`,
    type: $("planType").value,
    title: $("planTitle").value.trim(),
    start,
    end,
    note: $("planNote").value.trim(),
  };
  log.__planning = [...planningEntries(), entry];
  saveLog();
  $("planningForm").reset();
  setPlanningForm(false);
  renderAll();
  toast("Toegevoegd aan je schema 🗓️");
});

$("backButton").addEventListener("click", closeDetail);
$("resetButton").addEventListener("click", () => {
  if (confirm(`Alle ingevulde voortgang van ${mijnNaam()} wissen?`)) { log = {}; saveLog(); renderAll(); toast("Voortgang gewist"); }
});

/* ----- Back-up: exporteren / importeren ------------------------------- */
function downloadJSON(filename, obj) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function downloadText(filename, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function icsEscape(value) {
  return String(value || "")
    .replaceAll("\\", "\\\\")
    .replaceAll(/\r?\n/g, "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}

function icsDay(value) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : value;
  return isoDate(date).replaceAll("-", "");
}

function addDays(value, amount) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : new Date(value);
  date.setDate(date.getDate() + amount);
  return date;
}

function calendarFile() {
  const stamp = new Date().toISOString().replaceAll(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "PRODID:-//bartlopen//Run Coach//NL",
    `X-WR-CALNAME:${icsEscape(CONFIG.appName)} · ${icsEscape(RUNNER)}`,
  ];
  flatSessions.forEach((session) => {
    const date = sessionDate(session.week, session.day);
    const z = zoneByKey[session.zone];
    lines.push(
      "BEGIN:VEVENT",
      `UID:${sid(session.week, session.day)}-${icsDay(date)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(date)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(date, 1))}`,
      `SUMMARY:${icsEscape(`${CONFIG.footEmoji || "🏃\u200d♀️"} ${session.title}`)}`,
      `DESCRIPTION:${icsEscape(`${nlNum(session[UNIT])} ${UNIT_LABEL} · ${z.name}\n${session.goal}\n\n${session.blocks.join("\n")}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  planningEntries().forEach((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${icsEscape(entry.id)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(entry.start)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(entry.end || entry.start, 1))}`,
      `SUMMARY:${icsEscape(`${meta.icon} ${entry.title}`)}`,
      `DESCRIPTION:${icsEscape(`${entry.note ? `${entry.note}\n\n` : ""}Coachadvies: ${meta.advice}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return `${lines.join("\r\n")}\r\n`;
}
$("exportBtn").addEventListener("click", () => {
  downloadJSON(`${CONFIG.appName.replace(/\s+/g, "-")}-voortgang.json`, {
    app: "bartlopen-runcoach", storeKey: STORE_KEY, runner: RUNNER,
    exportedAt: new Date().toISOString(), log,
  });
  toast("Back-up opgeslagen ⬇︎");
});
$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const incoming = data && data.log ? data.log : data;
      if (!incoming || typeof incoming !== "object") throw new Error("ongeldig");
      log = { ...log, ...incoming };
      saveLog(); renderAll();
      toast("Back-up geladen ⬆︎, welkom terug!");
    } catch {
      toast("Kon dit bestand niet lezen");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

$("calendarBtn").addEventListener("click", () => {
  downloadText(`${CONFIG.appName.replace(/\s+/g, "-")}-schema.ics`, calendarFile(), "text/calendar;charset=utf-8");
  toast("Agenda-bestand staat klaar 🗓️");
});

$("pdfBtn").addEventListener("click", () => {
  document.body.classList.add("print-schema");
  const cleanup = () => document.body.classList.remove("print-schema");
  window.addEventListener("afterprint", cleanup, { once: true });
  window.print();
  setTimeout(cleanup, 1500);
});

/* Alles tekenen */
renderAll();
renderLaatstOpgeslagen();
herstelUitBackup();
/* Na de intro-animatie geen her-fade meer; failsafe die alles zeker toont */
setTimeout(() => { initialRevealDone = true; }, 900);
setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in")), 1600);

/* Intro-splash netjes weg laten faden (tikken slaat 'm over) */
(function () {
  const splash = $("splash");
  if (!splash) return;
  const hide = () => splash.classList.add("gone");
  setTimeout(hide, 1100);
  splash.addEventListener("click", hide);
  setTimeout(() => splash.remove(), 1700);
})();

/* Service worker voor offline gebruik (alleen op http/https, niet via file://) */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  /* Auto-verversen: nieuwe versie neemt over -> pagina herlaadt zichzelf een keer */
  const hadController = !!navigator.serviceWorker.controller;
  let autoReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || autoReloaded) return;
    autoReloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

/* Vraag de browser om je voortgang echt te bewaren. Zonder dit mag een
   browser opgeslagen gegevens opruimen als er ruimte nodig is, en dan ben
   je je afgevinkte trainingen kwijt. */
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persisted()
    .then((al) => (al ? true : navigator.storage.persist()))
    .catch(() => {});
}
