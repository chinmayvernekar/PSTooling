import {defineField, defineType} from 'sanity'

export const infrastructurePage = defineType({
  name: 'infrastructurePage',
  title: 'Infrastructure & Machines',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero & Intro', default: true},
    {name: 'equipment', title: 'Metrics & Equipment Table'},
    {name: 'media', title: 'Machine Photos & Gallery'},
    {name: 'controls', title: 'Surface Intelligence & CTA'},
  ],
  fields: [
    defineField({name: 'heroImage', title: 'Hero Background Image', type: 'image', options: {hotspot: true}, group: 'hero'}),
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeadlinePrefix', title: 'Headline (White Part)', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeadlineAccent', title: 'Headline (Teal Part)', type: 'string', group: 'hero'}),
    defineField({name: 'heroSubtitle', title: 'Hero Subtitle', type: 'string', group: 'hero'}),

    defineField({name: 'introKicker', title: 'Intro Kicker', type: 'string', group: 'hero'}),
    defineField({name: 'introMeta', title: 'Intro Meta Tag', type: 'string', group: 'hero'}),
    defineField({name: 'introHeadlinePrefix', title: 'Intro Heading (Dark)', type: 'string', group: 'hero'}),
    defineField({name: 'introHeadlineAccent', title: 'Intro Heading (Teal)', type: 'string', group: 'hero'}),
    defineField({name: 'introCopy', title: 'Intro Copy', type: 'text', rows: 2, group: 'hero'}),

    defineField({
      name: 'metrics',
      title: 'Highlight Metric Cards (4 items)',
      type: 'array',
      group: 'equipment',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'label', title: 'Top Label', type: 'string'},
            {name: 'value', title: 'Big Value', type: 'string'},
            {name: 'subtext', title: 'Bottom Note', type: 'string'},
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        },
      ],
    }),
    defineField({name: 'tableBarLeft', title: 'Table Header Left', type: 'string', group: 'equipment'}),
    defineField({name: 'tableBarRight', title: 'Table Header Right', type: 'string', group: 'equipment'}),
    defineField({
      name: 'equipmentRows',
      title: 'Equipment Schedule Rows',
      type: 'array',
      group: 'equipment',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'machine', title: 'Machine', type: 'string'},
            {name: 'make', title: 'Make', type: 'string'},
            {name: 'travel', title: 'Travel Limits (mm)', type: 'string'},
            {name: 'tableSize', title: 'Table Size (mm)', type: 'string'},
            {name: 'spindle', title: 'Spindle', type: 'string'},
            {name: 'qty', title: 'Quantity', type: 'string'},
            {name: 'application', title: 'Primary Application', type: 'string'},
          ],
          preview: {select: {title: 'machine', subtitle: 'make'}},
        },
      ],
    }),
    defineField({
      name: 'supportEquipment',
      title: 'Support & Auxiliary Equipment Pills',
      type: 'array',
      group: 'equipment',
      of: [{type: 'string'}],
    }),

    defineField({name: 'controlKicker', title: 'Control Systems Kicker', type: 'string', group: 'media'}),
    defineField({name: 'controlHeadlinePrefix', title: 'Control Heading (Dark)', type: 'string', group: 'media'}),
    defineField({name: 'controlHeadlineAccent', title: 'Control Heading (Teal)', type: 'string', group: 'media'}),
    defineField({name: 'controlCopy', title: 'Control Copy', type: 'text', rows: 3, group: 'media'}),
    defineField({name: 'controlPills', title: 'Control Pills', type: 'array', group: 'media', of: [{type: 'string'}]}),
    defineField({name: 'machineBarLeft', title: 'Machine Frame Header Left', type: 'string', group: 'media'}),
    defineField({name: 'machineBarRight', title: 'Machine Frame Header Right', type: 'string', group: 'media'}),
    defineField({name: 'machineImage', title: 'Featured Machine Photo', type: 'image', options: {hotspot: true}, group: 'media'}),
    defineField({name: 'machineImageAlt', title: 'Machine Photo Alt Text', type: 'string', group: 'media'}),
    defineField({name: 'machineCaptionLeft', title: 'Machine Caption Left', type: 'string', group: 'media'}),
    defineField({name: 'machineCaptionRight', title: 'Machine Caption Right', type: 'string', group: 'media'}),

    defineField({
      name: 'galleryCards',
      title: 'Shop-Floor Gallery Cards (2 items)',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'barLeft', title: 'Top Bar Left', type: 'string'},
            {name: 'barRight', title: 'Top Bar Right', type: 'string'},
            {name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}},
            {name: 'alt', title: 'Alt Text', type: 'string'},
            {name: 'caption', title: 'Caption', type: 'string'},
          ],
          preview: {select: {title: 'caption', media: 'image'}},
        },
      ],
    }),

    defineField({name: 'surfaceKicker', title: 'Surface Intelligence Kicker', type: 'string', group: 'controls'}),
    defineField({name: 'surfaceMeta', title: 'Surface Sub-label', type: 'string', group: 'controls'}),
    defineField({name: 'surfaceHeadlinePrefix', title: 'Surface Heading (White)', type: 'string', group: 'controls'}),
    defineField({name: 'surfaceHeadlineAccent', title: 'Surface Heading (Teal)', type: 'string', group: 'controls'}),
    defineField({
      name: 'surfaceCards',
      title: 'Surface Feature Cards (2 items)',
      type: 'array',
      group: 'controls',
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
    defineField({name: 'ctaText', title: 'CTA Text', type: 'string', group: 'controls'}),
    defineField({name: 'ctaButtonLabel', title: 'CTA Button Label', type: 'string', group: 'controls'}),
  ],
  preview: {
    prepare() {
      return {title: 'Infrastructure & Machines'}
    },
  },
})
