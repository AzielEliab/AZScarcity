// SPDX-License-Identifier: Apache-2.0
const fields = {
  "itemId": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "candidateId": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "requiredUnit": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "candidateUnit": {
    "type": "string",
    "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]*(?![\\s\\S])",
    "maxLength": 96
  },
  "now": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "observedAt": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "maxAge": {
    "type": "integer",
    "minimum": 0,
    "maximum": 9007199254740991
  },
  "sourceDigest": {
    "type": "string",
    "pattern": "^sha256:[0-9a-f]{64}(?![\\s\\S])",
    "maxLength": 71
  }
};
function valid(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return false;
  const keys = Reflect.ownKeys(x);
  if (keys.length !== Object.keys(fields).length) return false;
  return Object.entries(fields).every(([k, rule]) => {
    const d = Object.getOwnPropertyDescriptor(x, k);
    if (!d || !Object.hasOwn(d, 'value')) return false;
    const v = d.value;
    if (rule.enum) return rule.enum.includes(v);
    if (rule.type === 'integer') return Number.isInteger(v) && v >= rule.minimum && v <= rule.maximum;
    if (rule.type === 'boolean') return typeof v === 'boolean';
    return typeof v === 'string' && v.length <= rule.maxLength && new RegExp(rule.pattern).test(v);
  });
}
const deny = (reason) => ({ok:false,reason,mode:'preview'});
const ok = (result) => ({ok:true,result,mode:'preview'});
export function preview(x) {
  if (!valid(x)) return deny('invalid_input');
  if (x.itemId === x.candidateId || x.requiredUnit !== x.candidateUnit) return deny('not_comparable');
  if (x.observedAt > x.now || x.now - x.observedAt >= x.maxAge) return deny('stale_observation');
  return ok({candidateId:x.candidateId,decision:'manual_review_only'});
}
