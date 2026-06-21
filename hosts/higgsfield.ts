import type { HostConfig } from '../scripts/host-config';

const higgsfield: HostConfig = {
  name: 'higgsfield',
  displayName: 'Higgsfield AI',
  cliCommand: 'higgsfield',
  cliAliases: [],

  globalRoot: '.higgsfield/skills/gstack',
  localSkillRoot: '.higgsfield/skills/gstack',
  hostSubdir: '.higgsfield',
  usesEnvVars: true,

  frontmatter: {
    mode: 'allowlist',
    keepFields: ['name', 'description'],
    descriptionLimit: null,
  },

  generation: {
    generateMetadata: false,
    skipSkills: ['codex'],
  },

  pathRewrites: [
    { from: '~/.claude/skills/gstack', to: '~/.higgsfield/skills/gstack' },
    { from: '.claude/skills/gstack', to: '.higgsfield/skills/gstack' },
    { from: '.claude/skills', to: '.higgsfield/skills' },
    { from: 'CLAUDE.md', to: 'AGENTS.md' },
  ],

  suppressedResolvers: [
    'DESIGN_OUTSIDE_VOICES',
    'ADVERSARIAL_STEP',
    'CODEX_SECOND_OPINION',
    'CODEX_PLAN_REVIEW',
    'REVIEW_ARMY',
    'GBRAIN_CONTEXT_LOAD',
    'GBRAIN_SAVE_RESULTS',
  ],

  runtimeRoot: {
    globalSymlinks: ['bin', 'browse/dist', 'browse/bin', 'gstack-upgrade', 'ETHOS.md'],
    globalFiles: {
      'review': ['checklist.md', 'TODOS-format.md'],
    },
  },

  install: {
    prefixable: false,
    linkingStrategy: 'symlink-generated',
  },

  coAuthorTrailer: 'Co-Authored-By: Higgsfield AI <noreply@higgsfield.ai>',
  learningsMode: 'basic',
};

export default higgsfield;
