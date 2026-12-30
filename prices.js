/* All prices live here. Change one and the home, booking and monthly pages follow.
   p = car, suv = SUV or truck, big = 7-seat or van, needs = has to go with these */
window.PRICES = {
  wash: {car:75, suv:90, big:115},
  monthlyOff: .25, /* off the wash only */
  addons: [
    {id:'rims', t:'Rim deep-scrub', p:30, m:'about 15 min', d:'Every spoke scrubbed with a drill brush. Tires too.'},
    {id:'gloss', t:'Gloss & guard', p:35, d:'Tire shine, plus an H2O coating so rain beads up.'},
    {id:'interior', t:'Interior detail', p:100, suv:125, big:135, up:true, m:'about 100–180 min', d:"Wet and dry vacuum, leather, windows, carpets, trunk and vents."},
    {id:'engine', t:'Engine bay detail', p:75, up:true, d:"Dust and grime cleaned off by hand."},
    {id:'clay', t:'Clay & wax', p:160, suv:190, m:'about 1 hour', needs:['rims','gloss'], d:'Clay barred smooth, then wax rubbed on by hand.'},
    {id:'photo', t:'Car photography', p:null, d:"Photos of your car right after it's cleaned."}
  ]
};
