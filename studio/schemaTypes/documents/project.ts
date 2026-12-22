import { defineArrayMember, defineField, defineType } from 'sanity';
import { projectSlug } from '../validation.ts';

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'localizedString', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'Shared by both languages. Changing it changes the public address.',
      options: { source: 'title.en' },
      validation: (Rule) => Rule.required().custom((value) => projectSlug(value?.current)),
    }),
    defineField({
      name: 'order',
      type: 'number',
      description: 'Position in the project list; the smallest number comes first.',
      validation: (Rule) => Rule.required().integer(),
    }),
    defineField({ name: 'summary', type: 'localizedText', validation: (Rule) => Rule.required() }),
    defineField({ name: 'role', type: 'localizedString', validation: (Rule) => Rule.required() }),
    defineField({ name: 'period', type: 'localizedString', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [{ title: 'Ongoing / Devam ediyor', value: 'ongoing' }, { title: 'Completed / Tamamlandı', value: 'completed' }],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'technologies',
      type: 'array',
      of: [defineArrayMember({ type: 'localizedString' })],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({ name: 'about', type: 'localizedText', description: 'Leave a blank line between paragraphs.', validation: (Rule) => Rule.required() }),
    defineField({ name: 'contribution', type: 'localizedText', description: 'Leave a blank line between paragraphs.', validation: (Rule) => Rule.required() }),
    // Hidden on the site while empty. Object-level required() is intentionally absent.
    defineField({ name: 'outcome', type: 'localizedText', description: 'Optional. If used, fill in both languages.' }),
    defineField({ name: 'cover', type: 'projectImage', description: 'Optional.' }),
    defineField({ name: 'gallery', type: 'array', description: 'Optional.', of: [defineArrayMember({ type: 'projectImage' })] }),
    defineField({ name: 'links', type: 'array', description: 'Optional.', of: [defineArrayMember({ type: 'projectLink' })] }),
  ],
  orderings: [{ title: 'Site order', name: 'siteOrder', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.en', subtitle: 'summary.en', media: 'cover' } },
});
