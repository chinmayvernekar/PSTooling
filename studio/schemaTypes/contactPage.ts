import {defineField, defineType} from 'sanity'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact & Enquiry Page',
  type: 'document',
  fields: [
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string'}),
    defineField({name: 'heroHeadlinePrefix', title: 'Headline (White)', type: 'string'}),
    defineField({name: 'heroHeadlineAccent', title: 'Headline (Teal)', type: 'string'}),
    defineField({name: 'heroSubtitle', title: 'Hero Subtitle', type: 'text', rows: 2}),
    defineField({name: 'asideKicker', title: 'Contact Details Kicker', type: 'string'}),
    defineField({name: 'asideHeadlinePrefix', title: 'Aside Heading (Dark)', type: 'string'}),
    defineField({name: 'asideHeadlineAccent', title: 'Aside Heading (Teal)', type: 'string'}),
    defineField({name: 'asideNote', title: 'Helper Note', type: 'text', rows: 2}),
    defineField({name: 'formKicker', title: 'Form Header Title', type: 'string'}),
    defineField({
      name: 'serviceOptions',
      title: 'Enquiry Service Dropdown Options',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({name: 'formSubmitLabel', title: 'Submit Button Label', type: 'string'}),
    defineField({name: 'formStatusNote', title: 'Form Footer Note', type: 'text', rows: 2}),
  ],
  preview: {
    prepare() {
      return {title: 'Contact & Enquiry Page'}
    },
  },
})
