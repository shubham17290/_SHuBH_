import { describe, expect, it } from 'vitest';

import { buildAtsPlainText } from './resumeText';

describe('buildAtsPlainText', () => {
  it('builds a complete ATS-ready plain-text résumé from verified registries', () => {
    const text = buildAtsPlainText();

    expect(text).toContain('SHUBHAM MAURYA');
    expect(text).toContain('smourya1046@gmail.com');
    expect(text).toContain('+91 87378 89954');
    expect(text).toContain('CGPA: 8.26 / 10');
    expect(text).toContain('MG Institute of Management and Technology (MGIMT), Lucknow');
    expect(text).toContain('AKTU');
    expect(text).toContain('IBM — Project-Based Experiential Learning (PBEL)');
    expect(text).toContain('ORB OS');
    expect(text).toContain('BlogSpace');
    expect(text).toContain('NewsGuard AI');
    expect(text).toContain('CERTIFICATIONS & TRAINING');
  });

  it('ends with a newline and omits empty sections when given empty lists', () => {
    const emptySource = {
      profile: {
        name: 'Test User',
        role: 'Developer',
        headline: 'TypeScript',
        summary: 'Summary line.',
        location: 'India',
        availability: 'Remote',
        phone: '+91 00000 00000',
        email: 'test@example.com',
        portfolioUrl: 'https://example.com',
        githubUrl: 'https://github.com/test',
        githubHandle: 'test',
        linkedinUrl: 'https://linkedin.com/in/test',
        linkedinLabel: 'linkedin.com/in/test',
        leetcodeUrl: 'https://leetcode.com/u/test',
        leetcodeHandle: 'test',
        dribbbleUrl: 'https://dribbble.com/test',
        cgpa: '9.0 / 10',
        resumeVariants: [],
        atsTextPath: '/resume/test.txt',
      },
      skillCategories: [],
      skills: [],
      experience: [],
      projects: [],
      education: [],
      certifications: [],
    };

    const text = buildAtsPlainText(emptySource);
    expect(text.endsWith('\n')).toBe(true);
    expect(text).toContain('TEST USER');
    expect(text).not.toContain('EXPERIENCE');
    expect(text).not.toContain('CERTIFICATIONS & TRAINING');
  });
});
