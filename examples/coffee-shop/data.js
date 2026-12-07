// Sample data for Rest Days, a made-up roaster. Shared by every component and screen.
// day: days since roasting. Resting 1–7, best 8–21, still good to 30.
// box, art, win: the packshot (carton colour, the light inside its window, and the window's shape)
const COFFEES = [
  {id: 'field', name: 'Morning Field', origin: 'Ethiopia, Guji', process: 'Washed', notes: 'Bergamot, white peach, black tea', day: 12, price: 14, use: 'Filter',
   producer: 'Shantawene co-op', altitude: '2,150 m', variety: 'Heirloom', box: '#f3f1ec', ink: '#151414', art: 'linear-gradient(120deg,#fff 15%,#b9b6b1 45%,#1d1c1b 85%)', win: 'arch'},
  {id: 'table', name: 'Long Table', origin: 'Colombia, Huila', process: 'Honey', notes: 'Red apple, panela, cocoa', day: 9, price: 13, use: 'Filter',
   producer: 'Finca La Esperanza', altitude: '1,800 m', variety: 'Caturra, Castillo', box: '#c9a97c', ink: '#1d1812', art: 'linear-gradient(200deg,#f6efe4 10%,#8c6f4b 55%,#1c140c 95%)', win: 'rect'},
  {id: 'light', name: 'Low Light', origin: 'Brazil, Mogiana', process: 'Natural', notes: 'Hazelnut, milk chocolate, caramel', day: 19, price: 11, use: 'Espresso', left: 6,
   producer: 'Fazenda Recreio', altitude: '1,150 m', variety: 'Yellow Bourbon', box: '#1b1a1a', ink: '#f1eee8', art: 'linear-gradient(35deg,#0b0b0b 30%,#6d6a66 62%,#f3f0ea 92%)', win: 'house'},
  {id: 'wind', name: 'Second Wind', origin: 'Kenya, Nyeri', process: 'Washed', notes: 'Blackcurrant, grapefruit, tomato leaf', day: 4, price: 16, use: 'Filter', ready: 'Friday',
   producer: 'Gakuyu-ini factory', altitude: '1,900 m', variety: 'SL28, SL34', box: '#e2deca', ink: '#1a1915', art: 'radial-gradient(70% 60% at 70% 20%,#fff,#a19d90 55%,#26241f)', win: 'circle'},
  {id: 'hours', name: 'Quiet Hours', origin: 'Colombia, decaf', process: 'Sugarcane', notes: 'Brown sugar, plum, soft cocoa', day: 15, price: 12, use: 'Espresso',
   producer: 'Tolima growers', altitude: '1,700 m', variety: 'Castillo', box: '#3a3836', ink: '#efece6', art: 'linear-gradient(160deg,#f4f1ea 5%,#77736d 40%,#121111 80%)', win: 'slot'},
  {id: 'shift', name: 'Night Shift', origin: 'Peru, Cajamarca', process: 'Washed', notes: 'Toffee, orange, almond', day: 27, price: 12, use: 'Espresso', soldOut: true,
   producer: 'Cenfrocafe', altitude: '1,750 m', variety: 'Typica, Bourbon', box: '#f3f1ec', ink: '#151414', art: 'linear-gradient(90deg,#141313 10%,#8b8883 50%,#fbfaf7 90%)', win: 'tri'},
];
const C = Object.fromEntries(COFFEES.map(c => [c.id, c]));

const STORES = [
  {id: 'mill', name: 'Mill Lane', addr: '14 Mill Lane', open: 'Open till 18:00', now: 'Quiet now', busy: 3, photo: 'interior',
   hours: [['Mon–Fri', '7:30–18:00'], ['Sat–Sun', '8:30–17:00']], room: 'A long bar in an old grain store. Stand at the counter, or take the bench by the window.'},
  {id: 'harbour', name: 'Harbour Steps', addr: '2 Harbour Steps', open: 'Open till 17:00', now: 'Busy, about 8 minutes', busy: 7, photo: 'room',
   hours: [['Mon–Fri', '7:00–17:00'], ['Sat–Sun', '9:00–16:00']], room: 'A white room under a skylight, with one long table that strangers share.'},
  {id: 'north', name: 'North Road', addr: '88 North Road', open: 'Open till 19:00', now: 'Steady, about 4 minutes', busy: 5, photo: 'counter',
   hours: [['Every day', '8:00–19:00']], room: 'Our roastery. We roast here on Mondays; the café smells of it all week.'},
];

// on the speakers this week (White Coffee runs a playlist on its home page)
const PLAYLIST = [
  ['Journey in Satchidananda', 'Space 1.8', 'Mordechai', 'Promises', 'Lovely Day', 'Blue in Green'],
  ['Turiya and Ramakrishna', 'Pharaoh’s Dance', 'Little Fly', 'Sunny', 'Pink Moon', 'Teardrop'],
  ['Black Is the Color', 'Riverman', 'Cranes in the Sky', 'Peace Piece', 'Hyperballad', 'So What'],
];

const MENU = [
  {grp: 'Coffee', items: [
    {id: 'esp', name: 'Espresso', desc: 'Low Light, day 19', price: 2.6},
    {id: 'cort', name: 'Cortado', desc: 'Equal parts espresso and milk', price: 3.1},
    {id: 'fw', name: 'Flat white', desc: 'Double shot, whole or oat', price: 3.4},
    {id: 'oat', name: 'Oat latte', desc: 'Low Light with oat milk', price: 3.7},
    {id: 'dec', name: 'Decaf flat white', desc: 'Quiet Hours, day 15', price: 3.4},
  ]},
  {grp: 'Filter', items: [
    {id: 'f1', name: 'Morning Field', desc: 'Batch brew, day 12', price: 3.2},
    {id: 'f2', name: 'Long Table', desc: 'Pour-over, day 9. Takes 4 minutes', price: 4.2},
  ]},
  {grp: 'Baking', items: [
    {id: 'bun', name: 'Cardamom bun', desc: 'Baked at North Road at 6', price: 3.2},
    {id: 'rye', name: 'Rye chocolate cookie', desc: 'Sea salt', price: 2.5},
    {id: 'toast', name: 'Sourdough toast', desc: 'Cultured butter, marmalade', price: 4.0},
  ]},
];

// one order, used by Order ahead, the status card and the ready notice
const ORDER = {no: 'R-214', store: 'Mill Lane', slot: '8:50', name: 'Sam',
  lines: [{name: 'Flat white', opt: 'Oat', qty: 2, price: 3.4}, {name: 'Morning Field', opt: 'Batch brew', qty: 1, price: 3.2}, {name: 'Cardamom bun', opt: '', qty: 1, price: 3.2}],
  steps: [['Placed', '8:41'], ['Making', '8:46'], ['Ready', '8:49']]};
const money = n => '£' + n.toFixed(2);
const total = lines => lines.reduce((s, l) => s + l.qty * l.price, 0);
