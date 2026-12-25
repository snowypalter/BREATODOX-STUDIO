import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VERIFIED_SKILLS,
  filterSkillsByDomain,
  getDomainCount,
  resolveActiveSkill,
} from './skills';

test('filterSkillsByDomain returns all 8 verified skills for "all"', () => {
  const result = filterSkillsByDomain(VERIFIED_SKILLS, 'all');
  assert.equal(result.length, 8);
});

test('filterSkillsByDomain isolates pharmacy, web, and creative skills accurately', () => {
  const pharmacy = filterSkillsByDomain(VERIFIED_SKILLS, 'pharmacy');
  const web = filterSkillsByDomain(VERIFIED_SKILLS, 'web');
  const creative = filterSkillsByDomain(VERIFIED_SKILLS, 'creative');

  assert.equal(pharmacy.length, 2);
  assert.equal(web.length, 3);
  assert.equal(creative.length, 3);
  assert.ok(pharmacy.every((s) => s.domain === 'pharmacy'));
  assert.ok(web.every((s) => s.domain === 'web'));
  assert.ok(creative.every((s) => s.domain === 'creative'));
});

test('getDomainCount matches filtered counts', () => {
  assert.equal(getDomainCount(VERIFIED_SKILLS, 'all'), 8);
  assert.equal(getDomainCount(VERIFIED_SKILLS, 'web'), 3);
  assert.equal(getDomainCount(VERIFIED_SKILLS, 'creative'), 3);
  assert.equal(getDomainCount(VERIFIED_SKILLS, 'pharmacy'), 2);
});

test('resolveActiveSkill falls back cleanly when selected id is hidden by filter', () => {
  const webOnly = filterSkillsByDomain(VERIFIED_SKILLS, 'web');
  const resolved = resolveActiveSkill(webOnly, 'canva-design');
  assert.equal(resolved?.id, 'react-typescript');

  const direct = resolveActiveSkill(webOnly, 'remotion-motion');
  assert.equal(direct?.id, 'remotion-motion');
});
