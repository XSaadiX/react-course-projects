// Offline country list (name + ISO code). Flags come from flagcdn as plain <img> tags.
const LIST = [
  ["Algeria","dz"],["Argentina","ar"],["Australia","au"],["Austria","at"],["Bahrain","bh"],["Belgium","be"],
  ["Brazil","br"],["Canada","ca"],["China","cn"],["Croatia","hr"],["Czechia","cz"],["Denmark","dk"],
  ["Egypt","eg"],["Finland","fi"],["France","fr"],["Germany","de"],["Greece","gr"],["Hungary","hu"],
  ["India","in"],["Indonesia","id"],["Iraq","iq"],["Ireland","ie"],["Italy","it"],["Japan","jp"],
  ["Jordan","jo"],["Kuwait","kw"],["Lebanon","lb"],["Libya","ly"],["Malaysia","my"],["Mexico","mx"],
  ["Morocco","ma"],["Netherlands","nl"],["New Zealand","nz"],["Nigeria","ng"],["Norway","no"],["Oman","om"],
  ["Pakistan","pk"],["Palestine","ps"],["Poland","pl"],["Portugal","pt"],["Qatar","qa"],["Romania","ro"],
  ["Saudi Arabia","sa"],["Singapore","sg"],["South Africa","za"],["South Korea","kr"],["Spain","es"],
  ["Sudan","sd"],["Sweden","se"],["Switzerland","ch"],["Syria","sy"],["Tunisia","tn"],["Turkey","tr"],
  ["Ukraine","ua"],["United Arab Emirates","ae"],["United Kingdom","gb"],["United States","us"],["Yemen","ye"],
];
export const countries = LIST.map(([name, code]) => ({
  name,
  flag: `https://flagcdn.com/w80/${code}.png`,
}));
