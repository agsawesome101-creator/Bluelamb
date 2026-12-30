/* All prices live here. Change one and the home, booking and monthly pages follow.
   p = car, suv = SUV or truck, big = 7-seat or van, needs = has to go with these */
window.PRICES = {
  wash: {car:75, suv:90},
  monthlyOff: .25, /* off the wash only */
  addons: [
    {id:'rims', t:'Rim deep-scrub', p:30, m:'about 15 min', d:'Brake dust is what makes a clean car still look dirty. I scrub it out of every spoke with a rotary drill brush, and scrub the tires too.'},
    {id:'gloss', t:'Gloss & guard', p:35, d:'Tire shine and an H2O coating, so rain beads up on the paint.'},
    {id:'interior', t:'Interior detail', p:100, suv:125, big:135, up:true, m:'about 100–180 min', d:"It's the part of the car you actually sit in. Vacuum, steam, leather, windows, drill-brushed carpets, trunk and vents are all included."},
    {id:'engine', t:'Engine bay detail', p:75, up:true, d:"Dust and grime cleaned off by hand, so it looks right with the hood up."},
    {id:'clay', t:'Clay & wax', p:160, suv:190, m:'about 1 hour', needs:['rims','gloss'], d:'A clay bar pulls out what washing leaves behind, then I rub wax on by hand for a smooth, deep shine.'},
    {id:'photo', t:'Car photography', p:null, d:'Photos of your car right after it gets cleaned, for a sale listing or just because it looks good.'}
  ]
};
