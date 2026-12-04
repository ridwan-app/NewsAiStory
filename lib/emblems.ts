export type PartyEmblemId =
  | 'GERINDRA'
  | 'NASDEM'
  | 'GOLKAR'
  | 'PAN'
  | 'PDIP'
  | 'DEMOKRAT'
  | 'PKB'
  | 'PKS';

export type InstitutionEmblemId = 'DPD' | 'MPR';

export type CountryFlagId =
  | 'ID'
  | 'UK'
  | 'CN'
  | 'CA'
  | 'RU'
  | 'IN'
  | 'MA'
  | 'TH'
  | 'PH'
  | 'MY';

export type EntityEmblemId = PartyEmblemId | InstitutionEmblemId | CountryFlagId;

export interface EntityEmblemMeta {
  id: EntityEmblemId;
  kind: 'party' | 'institution' | 'country';
  label: string;
  shortTag?: string;
  accentColor: string;
  tileBg?: string;
  imageUrl?: string;
  flagCode?: CountryFlagId;
  keywords: RegExp[];
}

export const ENTITY_EMBLEMS: Record<EntityEmblemId, EntityEmblemMeta> = {
  GERINDRA: {
    id: 'GERINDRA',
    kind: 'party',
    label: 'GERINDRA',
    shortTag: 'ALL OUT',
    accentColor: '#EF4444',
    tileBg: '#FFFFFF',
    imageUrl: '/assets/emblems/party_gerindra.png',
    keywords: [/\bgerindra\b/i, /\bgerakan indonesia raya\b/i],
  },
  NASDEM: {
    id: 'NASDEM',
    kind: 'party',
    label: 'NASDEM',
    shortTag: 'KOALISI',
    accentColor: '#38BDF8',
    tileBg: '#FFFFFF',
    imageUrl: '/assets/emblems/party_nasdem.png',
    keywords: [/\bnasdem\b/i, /\bnasional demokrat\b/i],
  },
  GOLKAR: {
    id: 'GOLKAR',
    kind: 'party',
    label: 'GOLKAR',
    shortTag: 'KOALISI',
    accentColor: '#FACC15',
    imageUrl: '/assets/emblems/party_golkar.png',
    keywords: [/\bgolkar\b/i, /\bgolongan karya\b/i],
  },
  PAN: {
    id: 'PAN',
    kind: 'party',
    label: 'PAN',
    shortTag: 'KOALISI',
    accentColor: '#3B82F6',
    tileBg: '#FFFFFF',
    imageUrl: '/assets/emblems/party_pan.png',
    keywords: [/\bpan\b/i, /\bpartai amanat nasional\b/i],
  },
  PDIP: {
    id: 'PDIP',
    kind: 'party',
    label: 'PDI-P',
    shortTag: 'MEGAWATI',
    accentColor: '#DC2626',
    tileBg: '#FFFFFF',
    imageUrl: '/assets/emblems/party_pdip.png',
    keywords: [/\bpdip\b/i, /\bpdi-p\b/i, /\bpdi perjuangan\b/i],
  },
  DEMOKRAT: {
    id: 'DEMOKRAT',
    kind: 'party',
    label: 'DEMOKRAT',
    shortTag: 'AHY',
    accentColor: '#2563EB',
    tileBg: '#FFFFFF',
    imageUrl: '/assets/emblems/party_demokrat.png',
    keywords: [/\bdemokrat\b/i],
  },
  PKB: {
    id: 'PKB',
    kind: 'party',
    label: 'PKB',
    shortTag: 'CAK IMIN',
    accentColor: '#16A34A',
    tileBg: '#FFFFFF',
    imageUrl: '/assets/emblems/party_pkb.png',
    keywords: [/\bpkb\b/i, /\bkebangkitan bangsa\b/i],
  },
  PKS: {
    id: 'PKS',
    kind: 'party',
    label: 'PKS',
    shortTag: 'MAJELIS SYURO',
    accentColor: '#F97316',
    tileBg: '#FFFFFF',
    imageUrl: '/assets/emblems/party_pks.png',
    keywords: [/\bpks\b/i, /\bkeadilan sejahtera\b/i],
  },
  DPD: {
    id: 'DPD',
    kind: 'institution',
    label: 'DPD RI',
    shortTag: 'SENATOR',
    accentColor: '#22C55E',
    imageUrl: '/assets/emblems/inst_dpd_ri.png',
    keywords: [/\bdpd\b/i, /\bdpd ri\b/i],
  },
  MPR: {
    id: 'MPR',
    kind: 'institution',
    label: 'MPR RI',
    shortTag: 'PARIPURNA',
    accentColor: '#FACC15',
    imageUrl: '/assets/emblems/inst_mpr_ri.png',
    keywords: [/\bmpr\b/i, /\bmpr ri\b/i],
  },
  ID: {
    id: 'ID',
    kind: 'country',
    label: 'INDONESIA',
    accentColor: '#EF4444',
    flagCode: 'ID',
    keywords: [/\bindonesia\b/i],
  },
  UK: {
    id: 'UK',
    kind: 'country',
    label: 'INGGRIS',
    accentColor: '#3B82F6',
    flagCode: 'UK',
    keywords: [/\binggris\b/i, /\bbritania\b/i],
  },
  CN: {
    id: 'CN',
    kind: 'country',
    label: 'TIONGKOK',
    accentColor: '#EF4444',
    flagCode: 'CN',
    keywords: [/\btiongkok\b/i, /\bcina\b/i, /\bchina\b/i],
  },
  CA: {
    id: 'CA',
    kind: 'country',
    label: 'KANADA',
    accentColor: '#EF4444',
    flagCode: 'CA',
    keywords: [/\bkanada\b/i, /\bcanada\b/i],
  },
  RU: {
    id: 'RU',
    kind: 'country',
    label: 'RUSIA',
    accentColor: '#3B82F6',
    flagCode: 'RU',
    keywords: [/\brusia\b/i, /\brussia\b/i],
  },
  IN: {
    id: 'IN',
    kind: 'country',
    label: 'INDIA',
    accentColor: '#F97316',
    flagCode: 'IN',
    keywords: [/\bindia\b/i],
  },
  MA: {
    id: 'MA',
    kind: 'country',
    label: 'MAROKO',
    accentColor: '#DC2626',
    flagCode: 'MA',
    keywords: [/\bmaroko\b/i, /\bmorocco\b/i],
  },
  TH: {
    id: 'TH',
    kind: 'country',
    label: 'THAILAND',
    accentColor: '#2563EB',
    flagCode: 'TH',
    keywords: [/\bthailand\b/i],
  },
  PH: {
    id: 'PH',
    kind: 'country',
    label: 'FILIPINA',
    accentColor: '#2563EB',
    flagCode: 'PH',
    keywords: [/\bfilipina\b/i, /\bphilippines\b/i],
  },
  MY: {
    id: 'MY',
    kind: 'country',
    label: 'MALAYSIA',
    accentColor: '#EAB308',
    flagCode: 'MY',
    keywords: [/\bmalaysia\b/i],
  },
};

export const ALL_EMBLEM_ASSET_URLS: string[] = Array.from(
  new Set(
    Object.values(ENTITY_EMBLEMS)
      .map((item) => item.imageUrl)
      .filter((u): u is string => Boolean(u))
  )
);

const PARTY_ORDER: EntityEmblemId[] = [
  'GERINDRA',
  'NASDEM',
  'GOLKAR',
  'PAN',
  'PDIP',
  'DEMOKRAT',
  'PKB',
  'PKS',
  'DPD',
  'MPR',
];

const COUNTRY_ORDER: EntityEmblemId[] = [
  'UK',
  'CN',
  'CA',
  'RU',
  'IN',
  'MA',
  'TH',
  'PH',
  'MY',
  'ID',
];

export function detectEntityEmblemsFromText(
  text: string,
  maxItems = 4
): EntityEmblemId[] {
  if (!text.trim()) return [];
  const matches: Array<{ id: EntityEmblemId; pos: number }> = [];

  for (const id of [...PARTY_ORDER, ...COUNTRY_ORDER]) {
    const meta = ENTITY_EMBLEMS[id];
    let earliest = -1;
    for (const rx of meta.keywords) {
      const m = text.match(rx);
      if (m && typeof m.index === 'number') {
        if (earliest === -1 || m.index < earliest) {
          earliest = m.index;
        }
      }
    }
    if (earliest !== -1) {
      matches.push({ id, pos: earliest });
    }
  }

  matches.sort((a, b) => a.pos - b.pos);
  return matches.slice(0, maxItems).map((m) => m.id);
}
