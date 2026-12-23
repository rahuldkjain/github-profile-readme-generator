import { expect, it } from 'vitest';
import { generateMarkdown } from './markdown-generator';

it('uses the Express badge with its own background in generated READMEs', () => {
  const markdown = generateMarkdown({
    profile: {},
    links: {},
    social: {},
    support: {},
    skills: { express: true },
  });

  expect(markdown).toContain('src="https://skillicons.dev/icons?i=express" alt="express"');
});
