/* All prices live here. Change one and the home, booking and monthly pages follow.
   p = car, suv = SUV or truck, big = 7-seat or van, needs = has to go with these,
   base = a service on its own (exterior and interior), the rest are add-ons */
window.PRICES = {
  wash: {car:75, suv:90, big:115},
  monthlyOff: .25, /* off everything exterior: the wash and any add-on marked ext */
  addons: [
    {id:'rims', ext:true, t:'Wheel & tire detail', p:30, m:'about 15 min', needs:['wash'], d:'Brake dust removed and wheels rotary-brushed. Tires scrubbed.'},
    {id:'gloss', ext:true, t:'Gloss & guard', p:35, needs:['wash'], d:'Tire shine and a water-repellent H2O coating.'},
    {id:'interior', base:true, t:'Interior detail', p:100, suv:125, big:145, up:true, m:'about 100–180 min', d:"Wet and dry vacuum, shampooed floor mats, dashboard, leather, vents, trunk and windows inside and out."},
    {id:'engine', t:'Engine bay detail', p:60, suv:75, big:80, up:true, d:"Dust and grime removed by hand."},
    {id:'clay', ext:true, t:'Clay & wax', p:160, suv:190, m:'about 1 hour', needs:['wash','rims','gloss'], d:'Chemical Guys clay towel treatment and hand-applied wax.'},
    {id:'photo', t:'Car photography', p:null, d:"Photos of your car after the detail."}
  ]
};
/* the exterior itself, priced from wash above */
PRICES.addons.unshift({id:'wash', base:true, ext:true, t:'The Blue Lamb (Exterior)', p:PRICES.wash.car, suv:PRICES.wash.suv, big:PRICES.wash.big, m:'30–45 min', d:'Pink suds, hand wash, hand dry and wheel rinse.'});
