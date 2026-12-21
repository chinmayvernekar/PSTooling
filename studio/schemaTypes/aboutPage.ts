import {defineField, defineType} from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero Banner', default: true},
    {name: 'story', title: 'Our Story'},
    {name: 'values', title: 'Guiding Principles'},
    {name: 'mission', title: 'Mission Banner'},
    {name: 'timeline', title: 'Company Timeline'},
    {name: 'cta', title: 'Bottom CTA'},
  ],
  fields: [
    defineField({name: 'heroImage', title: 'Hero Background Image', type: 'image', options: {hotspot: true}, group: 'hero'}),
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeadlinePrefix', title: 'Headline (White Part)', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeadlineAccent', title: 'Headline (Teal Part)', type: 'string', group: 'hero'}),
    defineField({name: 'heroSubtitle', title: 'Hero Subtitle', type: 'string', group: 'hero'}),

    defineField({name: 'storyKicker', title: 'Story Kicker', type: 'string', group: 'story'}),
    defineField({name: 'storyHeadlinePrefix', title: 'Story Heading (Dark)', type: 'string', group: 'story'}),
    defineField({name: 'storyHeadlineAccent', title: 'Story Heading (Teal)', type: 'string', group: 'story'}),
    defineField({
      name: 'storyParagraphs',
      title: 'Story Paragraphs',
      type: 'array',
      group: 'story',
      of: [{type: 'text', rows: 4}],
    }),

    defineField({name: 'valuesKicker', title: 'Values Kicker', type: 'string', group: 'values'}),
    defineField({name: 'valuesHeadlinePrefix', title: 'Values Heading (Dark)', type: 'string', group: 'values'}),
    defineField({name: 'valuesHeadlineAccent', title: 'Values Heading (Teal)', type: 'string', group: 'values'}),
    defineField({name: 'valuesIntro', title: 'Values Intro', type: 'text', rows: 2, group: 'values'}),
    defineField({
      name: 'valuesCards',
      title: 'Value Cards (3 items)',
      type: 'array',
      group: 'values',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'number', title: 'Number', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text', rows: 2},
            {name: 'foot', title: 'Footer Tag', type: 'string'},
          ],
          preview: {select: {title: 'title', subtitle: 'number'}},
        },
      ],
    }),

    defineField({name: 'missionKicker', title: 'Mission Kicker', type: 'string', group: 'mission'}),
    defineField({name: 'missionQuote', title: 'Mission Quote', type: 'text', rows: 3, group: 'mission'}),
    defineField({name: 'missionSubtext', title: 'Mission Supporting Text', type: 'text', rows: 2, group: 'mission'}),

    defineField({name: 'timelineKicker', title: 'Timeline Kicker', type: 'string', group: 'timeline'}),
    defineField({name: 'timelineHeadlinePrefix', title: 'Timeline Heading (Dark)', type: 'string', group: 'timeline'}),
    defineField({name: 'timelineHeadlineAccent', title: 'Timeline Heading (Teal)', type: 'string', group: 'timeline'}),
    defineField({name: 'timelineSpan', title: 'Date Span Pill', type: 'string', group: 'timeline'}),
    defineField({
      name: 'timelineMilestones',
      title: 'Milestones',
      type: 'array',
      group: 'timeline',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'year', title: 'Year / Label', type: 'string'},
            {name: 'indexLabel', title: 'Index Tag', type: 'string'},
            {name: 'title', title: 'Milestone Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text', rows: 2},
            {name: 'tags', title: 'Tags', type: 'array', of: [{type: 'string'}]},
            {name: 'isCurrent', title: 'Highlight as Current Phase', type: 'boolean', initialValue: false},
          ],
          preview: {select: {title: 'title', subtitle: 'year'}},
        },
      ],
    }),

    defineField({name: 'ctaText', title: 'CTA Text', type: 'string', group: 'cta'}),
    defineField({name: 'ctaButtonLabel', title: 'CTA Button Label', type: 'string', group: 'cta'}),
  ],
  preview: {
    prepare() {
      return {title: 'About Page'}
    },
  },
})
