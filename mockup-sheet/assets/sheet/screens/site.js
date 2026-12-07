// Site. One add() per page; the phone version comes free (same markup, phone rules under .m in the CSS).
// Screens only compose components; if a screen needs new markup, make it a component first.
add('Site', 'home', 'Home', '<b>What this screen is for.</b> The decision it shows and why, in plain English.',
  screen(grid(ITEMS.concat(ITEMS), 6)));
add('Site', 'home-ph', 'Home: phone only', 'A screen that only exists on the phone.',
  screen(grid(ITEMS)), 'ph');
