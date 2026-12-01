// Fictional companies and prices for an offline portfolio demo. Not market data.
const DEMO_COMPANIES = [
  {symbol:'NOVA', name:'Nova Technologies', price:128.40, change:1.75, description:'A fictional technology company used to demonstrate the interface.', history:[101,104,102,108,111,109,115,119,117,122,126,128.40]},
  {symbol:'ORBT', name:'Orbit Energy', price:74.25, change:-0.80, description:'A fictional energy company used to demonstrate the interface.', history:[62,64,67,65,68,71,69,72,76,75,74.85,74.25]},
  {symbol:'PINE', name:'Pine Retail', price:49.60, change:0.65, description:'A fictional retail company used to demonstrate the interface.', history:[40,42,41,43,44,43,45,46,47,48,49.28,49.60]},
  {symbol:'BLUE', name:'Blue Harbor Logistics', price:92.10, change:-1.20, description:'A fictional logistics company used to demonstrate the interface.', history:[82,80,83,85,87,86,88,91,94,93,93.22,92.10]},
  {symbol:'LUMA', name:'Luma Health', price:63.75, change:2.10, description:'A fictional healthcare company used to demonstrate the interface.', history:[48,50,51,53,52,54,55,57,58,60,62.44,63.75]}
];
// Percentage change is derived from the two latest sample points.
DEMO_COMPANIES.forEach(c => { c.change = (c.history.at(-1) / c.history.at(-2) - 1) * 100; });
const findDemoCompany = symbol => DEMO_COMPANIES.find(company => company.symbol === String(symbol || '').trim().toUpperCase());
