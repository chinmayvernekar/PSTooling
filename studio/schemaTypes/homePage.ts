import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  groups: [
    {name: 'hero', title: '1. Hero Section', default: true},
    {name: 'capabilities', title: '2. Capability Stack'},
    {name: 'statement', title: '3. Dark Statement'},
    {name: 'workflow', title: '4. 5-Stage Workflow'},
    {name: 'proof', title: '5. Critical Work Proof'},
    {name: 'cta', title: '6. Bottom CTA'},
  ],
  fields: [
    // Hero
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string', group: 'hero'}),
    defineField({
      name: 'heroHeadlinePrefix',
      title: 'Headline (White Part)',
      type: 'string',
      group: 'hero',
      initialValue: 'Ideas engineered into',
    }),
    defineField({
      name: 'heroHeadlineAccent',
      title: 'Headline (Teal Highlight)',
      type: 'string',
      group: 'hero',
      initialValue: 'reality.',
    }),
    defineField({name: 'heroCopy', title: 'Hero Description', type: 'text', rows: 3, group: 'hero'}),
    defineField({name: 'heroImage', title: 'Hero Feature Image', type: 'image', options: {hotspot: true}, group: 'hero'}),
    defineField({name: 'heroVisualLabel', title: 'Hero Vertical Tag', type: 'string', group: 'hero'}),
    defineField({
      name: 'heroBadgeNumber',
      title: 'Hero Badge Number',
      type: 'string',
      group: 'hero',
      initialValue: '01',
    }),
    defineField({
      name: 'heroBadgeText',
      title: 'Hero Badge Text',
      type: 'string',
      group: 'hero',
      initialValue: 'Design to production',
    }),
    defineField({
      name: 'heroMetrics',
      title: 'Hero Highlight Metrics (3 items)',
      type: 'array',
      group: 'hero',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'value', title: 'Metric Value', type: 'string'},
            {name: 'label', title: 'Metric Label', type: 'string'},
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        },
      ],
    }),

    // Capabilities
    defineField({name: 'capKicker', title: 'Section Kicker', type: 'string', group: 'capabilities'}),
    defineField({name: 'capMeta', title: 'Section Sub-label', type: 'string', group: 'capabilities'}),
    defineField({name: 'capHeadlinePrefix', title: 'Heading (Dark Part)', type: 'string', group: 'capabilities'}),
    defineField({name: 'capHeadlineAccent', title: 'Heading (Teal Part)', type: 'string', group: 'capabilities'}),
    defineField({name: 'capIntro', title: 'Section Intro', type: 'text', rows: 2, group: 'capabilities'}),
    defineField({
      name: 'capabilityCards',
      title: 'Capability Cards (4 items)',
      type: 'array',
      group: 'capabilities',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'number', title: 'Number', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text', rows: 2},
            {name: 'link', title: 'Target Link', type: 'string'},
          ],
          preview: {select: {title: 'title', subtitle: 'number'}},
        },
      ],
    }),

    // Statement
    defineField({name: 'statementKicker', title: 'Statement Kicker', type: 'string', group: 'statement'}),
    defineField({name: 'statementHeadlinePrefix', title: 'Headline (White Part)', type: 'string', group: 'statement'}),
    defineField({name: 'statementHeadlineAccent', title: 'Headline (Teal Part)', type: 'string', group: 'statement'}),
    defineField({name: 'statementCopy', title: 'Statement Copy', type: 'text', rows: 3, group: 'statement'}),
    defineField({name: 'statementButtonLabel', title: 'Button Label', type: 'string', group: 'statement'}),

    // Workflow
    defineField({name: 'workflowKicker', title: 'Workflow Kicker', type: 'string', group: 'workflow'}),
    defineField({name: 'workflowMeta', title: 'Workflow Sub-label', type: 'string', group: 'workflow'}),
    defineField({name: 'workflowHeadlinePrefix', title: 'Heading (Dark Part)', type: 'string', group: 'workflow'}),
    defineField({name: 'workflowHeadlineAccent', title: 'Heading (Teal Part)', type: 'string', group: 'workflow'}),
    defineField({
      name: 'workflowSteps',
      title: 'Workflow Steps (5 stages)',
      type: 'array',
      group: 'workflow',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'number', title: 'Step Number', type: 'string'},
            {name: 'title', title: 'Stage Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text', rows: 2},
            {name: 'foot', title: 'Footer Tag', type: 'string'},
          ],
          preview: {select: {title: 'title', subtitle: 'number'}},
        },
      ],
    }),

    // Proof
    defineField({name: 'proofImage', title: 'Proof Section Photo', type: 'image', options: {hotspot: true}, group: 'proof'}),
    defineField({name: 'proofImageAlt', title: 'Proof Photo Alt Text', type: 'string', group: 'proof'}),
    defineField({name: 'proofTag', title: 'Photo Badge Tag', type: 'string', group: 'proof'}),
    defineField({name: 'proofKicker', title: 'Section Kicker', type: 'string', group: 'proof'}),
    defineField({name: 'proofHeadlinePrefix', title: 'Heading (Dark Part)', type: 'string', group: 'proof'}),
    defineField({name: 'proofHeadlineAccent', title: 'Heading (Teal Part)', type: 'string', group: 'proof'}),
    defineField({name: 'proofCopy', title: 'Body Copy', type: 'text', rows: 3, group: 'proof'}),
    defineField({
      name: 'proofBullets',
      title: 'Bullet Points',
      type: 'array',
      group: 'proof',
      of: [{type: 'string'}],
    }),

    // CTA
    defineField({name: 'ctaText', title: 'CTA Text', type: 'string', group: 'cta'}),
    defineField({name: 'ctaButtonLabel', title: 'CTA Button Label', type: 'string', group: 'cta'}),
  ],
  preview: {
    prepare() {
      return {title: 'Home Page'}
    },
  },
})
