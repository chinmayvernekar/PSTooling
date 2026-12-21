import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Global Brand & Contact Settings',
  type: 'document',
  groups: [
    {name: 'brand', title: 'Brand Identity', default: true},
    {name: 'contact', title: 'Contact & Address'},
    {name: 'headerFooter', title: 'Header & Footer'},
  ],
  fields: [
    defineField({
      name: 'logo',
      title: 'Brand Logo',
      type: 'image',
      group: 'brand',
      description: 'Logo displayed in the top navigation bar across all pages (SVG or PNG recommended).',
    }),
    defineField({
      name: 'brandTitle',
      title: 'Company Name (Line 1)',
      type: 'string',
      group: 'brand',
      initialValue: 'PRO CADCAM Services',
    }),
    defineField({
      name: 'brandSub',
      title: 'Division Name (Line 2)',
      type: 'string',
      group: 'brand',
      initialValue: 'P S Toolings',
    }),
    defineField({
      name: 'brandTagline',
      title: 'Tagline (Line 3)',
      type: 'string',
      group: 'brand',
      initialValue: 'Imagine · Think · Create',
    }),
    defineField({
      name: 'headerCtaLabel',
      title: 'Header Button Text',
      type: 'string',
      group: 'headerFooter',
      initialValue: 'Request a quote',
    }),
    defineField({
      name: 'email',
      title: 'Primary Email',
      type: 'string',
      group: 'contact',
      initialValue: 'prakash@procadindia.com',
    }),
    defineField({
      name: 'phones',
      title: 'Phone Numbers',
      type: 'array',
      group: 'contact',
      of: [{type: 'string'}],
      description: 'Shown in the footer across all pages and on the Contact page.',
    }),
    defineField({
      name: 'address',
      title: 'Workshop Address',
      type: 'text',
      rows: 3,
      group: 'contact',
    }),
    defineField({
      name: 'copyrightText',
      title: 'Footer Copyright Text',
      type: 'string',
      group: 'headerFooter',
      initialValue: '© 2026 Pro CADCAM Services. All rights reserved.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Global Brand & Contact Settings'}
    },
  },
})
