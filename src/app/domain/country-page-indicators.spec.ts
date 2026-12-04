import { COUNTRY_PAGE_WIDGETS, sectionGroup, sectionLabel } from './country-page-indicators';

describe('country page section labels', () => {
  it('shows Open Software as Open Source Software but keeps the persisted group key', () => {
    expect(sectionLabel('Open Software')).toBe('Open Source Software');
    expect(sectionGroup('Open Source Software')).toBe('Open Software');
    expect(COUNTRY_PAGE_WIDGETS.some(w => w.group === 'Open Software')).toBe(true);
  });

  it('passes other sections through unchanged', () => {
    expect(sectionLabel('FAIR Data')).toBe('FAIR Data');
    expect(sectionGroup('FAIR Data')).toBe('FAIR Data');
  });

  it('round-trips every catalog group', () => {
    new Set(COUNTRY_PAGE_WIDGETS.map(w => w.group))
      .forEach(group => expect(sectionGroup(sectionLabel(group))).toBe(group));
  });
});
