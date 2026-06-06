/**
 * @clawpipe/booster — Skip unnecessary LLM calls.
 *
 * Public surface mirrors the Booster API shipped in clawpipe-ai@3.7.0 so
 * consumers can swap by changing one import line.
 */
import type { BoosterRule } from './booster-rules/types';
import {
  coreRules,
  stringRules,
  textRules,
  dataRules,
  datetimeRules,
  mathRules,
  codeRules,
  statsRules,
  encodingRules,
  financeRules,
  regexRules,
  formatRules,
  colorRules,
  devRules,
  timeRules,
  scienceRules,
  logicRules,
  miscRules,
  isoRules,
  cryptoRules,
  awsRules,
  markupRules,
  geometryRules,
  stringExtraRules,
  mathExtraRules,
  physicsRules,
  chemistryRules,
  musicRules,
  financeExtraRules,
  classifyM365Intent,
  getM365IntentRules,
} from './booster-rules';

export { Booster } from './booster';
export { safeEvalMath } from './math-eval';

export type { BoosterRule } from './booster-rules/types';
export type { M365Intent } from './booster-rules';

export {
  coreRules,
  stringRules,
  textRules,
  dataRules,
  datetimeRules,
  mathRules,
  codeRules,
  statsRules,
  encodingRules,
  financeRules,
  regexRules,
  formatRules,
  colorRules,
  devRules,
  timeRules,
  scienceRules,
  logicRules,
  miscRules,
  isoRules,
  cryptoRules,
  awsRules,
  markupRules,
  geometryRules,
  stringExtraRules,
  mathExtraRules,
  physicsRules,
  chemistryRules,
  musicRules,
  financeExtraRules,
  classifyM365Intent,
  getM365IntentRules,
};

/** All rule packs the default Booster() loads at construction time. */
export const allDefaultRules: BoosterRule[] = [
  ...coreRules,
  ...stringRules,
  ...textRules,
  ...dataRules,
  ...datetimeRules,
  ...mathRules,
  ...codeRules,
  ...statsRules,
  ...encodingRules,
  ...financeRules,
  ...regexRules,
  ...formatRules,
  ...colorRules,
  ...devRules,
  ...timeRules,
  ...scienceRules,
  ...logicRules,
  ...miscRules,
  ...isoRules,
  ...cryptoRules,
  ...awsRules,
  ...markupRules,
  ...geometryRules,
  ...stringExtraRules,
  ...mathExtraRules,
  ...physicsRules,
  ...chemistryRules,
  ...musicRules,
  ...financeExtraRules,
];
