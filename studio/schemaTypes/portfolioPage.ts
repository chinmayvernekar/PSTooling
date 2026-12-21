import {defineField, defineType} from 'sanity'

export const portfolioPage = defineType({
  name: 'portfolioPage',
  title: 'Portfolio Page Header & CTA',
  type: 'document',
  fields: [
    defineField({name: 'heroImage', title: 'Hero Background Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string'}),
    defineField({name: 'heroHeadlinePrefix', title: 'Headline (White)', type: 'string'}),
    defineField({name: 'heroHeadlineAccent', title: 'Headline (Teal)', type: 'string'}),
    defineField({name: 'heroSubtitle', title: 'Hero Subtitle', type: 'text', rows: 2}),
    defineField({name: 'sectorKicker', title: 'Browse by Sector Kicker', type: 'string', initialValue: 'Browse by sector'}),
    defineField({name: 'introKicker', title: 'Catalogue Kicker', type: 'string'}),
    defineField({name: 'introHeadlinePrefix', title: 'Catalogue Heading (Dark)', type: 'string'}),
    defineField({name: 'introHeadlineAccent', title: 'Catalogue Heading (Teal)', type: 'string'}),
    defineField({name: 'introCopy', title: 'Catalogue Description', type: 'text', rows: 2}),
    defineField({name: 'ctaText', title: 'Bottom CTA Text', type: 'string'}),
    defineField({name: 'ctaButtonLabel', title: 'Bottom CTA Button Label', type: 'string'}),
  ],
  preview: {
    prepare() {
      return {title: 'Portfolio Page Header & CTA'}
    },
  },
})
