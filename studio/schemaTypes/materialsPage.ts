import {defineField, defineType} from 'sanity'

export const materialsPage = defineType({
  name: 'materialsPage',
  title: 'Materials Guide',
  type: 'document',
  fields: [
    defineField({name: 'heroImage', title: 'Hero Background Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string'}),
    defineField({name: 'heroHeadlinePrefix', title: 'Headline (White)', type: 'string'}),
    defineField({name: 'heroHeadlineAccent', title: 'Headline (Teal)', type: 'string'}),
    defineField({name: 'heroSubtitle', title: 'Hero Subtitle', type: 'string'}),

    defineField({name: 'introKicker', title: 'Intro Kicker', type: 'string'}),
    defineField({name: 'introHeadlinePrefix', title: 'Intro Heading (Dark)', type: 'string'}),
    defineField({name: 'introHeadlineAccent', title: 'Intro Heading (Teal)', type: 'string'}),
    defineField({name: 'introCopy', title: 'Intro Copy', type: 'text', rows: 3}),

    defineField({name: 'tableBarLeft', title: 'Table Bar Left', type: 'string'}),
    defineField({name: 'tableBarRight', title: 'Table Bar Right', type: 'string'}),
    defineField({
      name: 'comparisonRows',
      title: 'Steel Comparison Rows',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'property', title: 'Property', type: 'string'},
            {name: 'din12311', title: 'DIN 1.2311 (Standard P20)', type: 'string'},
            {name: 'din12312', title: 'DIN 1.2312 (P20 + S)', type: 'string'},
            {name: 'din12738', title: 'DIN 1.2738 (P20 + Ni)', type: 'string'},
          ],
          preview: {select: {title: 'property'}},
        },
      ],
    }),

    defineField({name: 'cardsKicker', title: 'Material Cards Kicker', type: 'string'}),
    defineField({
      name: 'materialCards',
      title: 'Material Highlight Cards (2 items)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'grade', title: 'Grade Pill', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text', rows: 3},
            {name: 'tag', title: 'Bottom Tag', type: 'string'},
          ],
          preview: {select: {title: 'title', subtitle: 'grade'}},
        },
      ],
    }),

    defineField({name: 'calloutKicker', title: 'Bottom Callout Kicker', type: 'string'}),
    defineField({name: 'calloutHeadlinePrefix', title: 'Callout Heading (White)', type: 'string'}),
    defineField({name: 'calloutHeadlineAccent', title: 'Callout Heading (Teal)', type: 'string'}),
    defineField({name: 'calloutCopy', title: 'Callout Copy', type: 'text', rows: 2}),
    defineField({name: 'calloutButtonLabel', title: 'Callout Button Label', type: 'string'}),
  ],
  preview: {
    prepare() {
      return {title: 'Materials Guide'}
    },
  },
})
