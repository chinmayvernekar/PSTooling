import {defineField, defineType} from 'sanity'

export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Services & Carousels',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Page Hero', default: true},
    {name: 'sections', title: 'Service Sections & Carousels'},
    {name: 'results', title: 'Results Strip & CTA'},
  ],
  fields: [
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeadlinePrefix', title: 'Headline (White Part)', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeadlineAccent', title: 'Headline (Teal Part)', type: 'string', group: 'hero'}),
    defineField({name: 'heroSubtitle', title: 'Hero Subtitle', type: 'string', group: 'hero'}),
    defineField({name: 'heroVisualBarLeft', title: 'Visual Frame Top Left Label', type: 'string', group: 'hero'}),
    defineField({name: 'heroVisualBarRight', title: 'Visual Frame Top Right Label', type: 'string', group: 'hero'}),
    defineField({
      name: 'heroVisualImage',
      title: 'Hero Visual Diagram / Image',
      type: 'image',
      options: {hotspot: true},
      group: 'hero',
      description: 'Displayed inside the framed workflow card on the Services hero.',
    }),

    defineField({
      name: 'sections',
      title: 'Service Sections (01–05)',
      type: 'array',
      group: 'sections',
      description: 'Edit text, bullet points, or add/reorder/replace carousel photos for each service.',
      of: [
        {
          type: 'object',
          name: 'serviceSection',
          title: 'Service Section',
          fields: [
            {name: 'anchorId', title: 'Section Anchor ID', type: 'string', description: 'Keep as design, molds, molding, rapid, or components so navigation links match.'},
            {name: 'number', title: 'Section Number', type: 'string'},
            {name: 'title', title: 'Service Title (Teal Kicker)', type: 'string'},
            {name: 'headlinePrefix', title: 'Editorial Heading (Dark Part)', type: 'string'},
            {name: 'headlineAccent', title: 'Editorial Heading (Teal Part)', type: 'string'},
            {name: 'description', title: 'Description', type: 'text', rows: 3},
            {name: 'bullets', title: 'Capability Bullets', type: 'array', of: [{type: 'string'}]},
            {name: 'barLeft', title: 'Carousel Header Left Label', type: 'string'},
            {name: 'barRight', title: 'Carousel Header Right Spec Label', type: 'string'},
            {
              name: 'slides',
              title: 'Carousel Images (Drag to reorder)',
              type: 'array',
              of: [{type: 'mediaImage'}],
              validation: (Rule) => Rule.min(1),
            },
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'number',
              media: 'slides.0.image',
            },
            prepare({title, subtitle, media}) {
              return {
                title: `${subtitle ? subtitle + ' · ' : ''}${title || 'Service'}`,
                media,
              }
            },
          },
        },
      ],
    }),

    defineField({name: 'resultsKicker', title: 'Results Section Kicker', type: 'string', group: 'results'}),
    defineField({
      name: 'resultsStats',
      title: 'Results Metrics (3 items)',
      type: 'array',
      group: 'results',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'value', title: 'Big Value', type: 'string'},
            {name: 'label', title: 'Label', type: 'string'},
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        },
      ],
    }),
    defineField({name: 'ctaText', title: 'CTA Text', type: 'string', group: 'results'}),
    defineField({name: 'ctaButtonLabel', title: 'CTA Button Label', type: 'string', group: 'results'}),
  ],
  preview: {
    prepare() {
      return {title: 'Services & Carousels'}
    },
  },
})
