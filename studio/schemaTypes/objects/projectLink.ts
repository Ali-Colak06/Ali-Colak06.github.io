import { defineField, defineType } from 'sanity';

export const projectLink = defineType({
  name: 'projectLink',
  title: 'Project link',
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'localizedString', validation: (Rule) => Rule.required() }),
    defineField({ name: 'url', type: 'url', validation: (Rule) => Rule.required().uri({ scheme: ['https', 'http'] }) }),
  ],
  preview: { select: { title: 'label.en', subtitle: 'url' } },
});
