const standalone = {
  chip: () => import('./chip-packaging-game.mjs').then(module => module.chipPackagingGame),
  solar: () => import('./solar-shade-game.mjs').then(module => module.solarShadeGame),
  ev: () => import('./ev-cooling-game.mjs').then(module => module.evCoolingGame),
  robotics: () => import('./robotics-transfer-game.mjs').then(module => module.roboticsTransferGame),
  logistics: () => import('./logistics-loading-game.mjs').then(module => module.logisticsLoadingGame),
  construction: () => import('./construction-bridge-game.mjs').then(module => module.constructionBridgeGame),
  water: () => import('./water-distribution-game.mjs').then(module => module.waterDistributionGame),
  fashion: () => import('./fashion-weaving-game.mjs').then(module => module.fashionWeavingGame),
  media: () => import('./media-framing-game.mjs').then(module => module.mediaFramingGame)
};

export const industryGameFamilies = {
  machine: ['aerospace', 'agriculture-food', 'chemicals', 'electronics', 'materials', 'renewable', 'sensors'],
  flow: ['electricity', 'environment', 'waste', 'networks', 'software', 'cybersecurity', 'fintech'],
  layout: ['education', 'food-service', 'healthcare', 'medical-devices', 'property', 'retail', 'sports'],
  case: ['accounting', 'advertising', 'biopharma', 'finance', 'insurance', 'legal', 'tourism']
};

const familyLoaders = {
  machine: id => import('./industry-machines-games.mjs').then(module => module.getMachineGame(id)),
  flow: id => import('./industry-flow-games.mjs').then(module => module.getFlowGame(id)),
  layout: id => import('./industry-layout-games.mjs').then(module => module.getLayoutGame(id)),
  case: id => import('./industry-cases-games.mjs').then(module => module.getCaseGame(id))
};

export async function loadIndustryGame(id) {
  if (Object.hasOwn(standalone, id)) return standalone[id]();
  const family = Object.keys(industryGameFamilies).find(name => industryGameFamilies[name].includes(id));
  return familyLoaders[family]?.(id);
}
