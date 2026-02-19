import { defineType, defineField } from 'sanity';

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: () => '🏠',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The name of the service (e.g., "Roof Replacement").',
      validation: (Rule) => Rule.required().error('A service title is required'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The URL path for this service page (e.g., "roof-replacement").',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '')
            .slice(0, 96),
      },
      validation: (Rule) => Rule.required().error('A slug is required'),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      description:
        'A brief description shown on the services listing page and used for SEO. Keep it under 160 characters.',
      validation: (Rule) =>
        Rule.max(300).warning('Keep descriptions concise for best display in service cards.'),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description:
        'An emoji or icon identifier for this service (e.g., 🏠, 🔧, ⛈️). Displayed alongside the service title.',
      validation: (Rule) =>
        Rule.max(10).warning('Use a single emoji or short icon identifier.'),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description:
        'Controls the order services appear. Lower numbers appear first (e.g., 1 = first, 2 = second).',
      initialValue: 99,
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: 'body',
      title: 'Body Content',
      type: 'array',
      description: 'The full content of the service detail page.',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Heading 4', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
              { title: 'Underline', value: 'underline' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) =>
                      Rule.uri({
                        allowRelative: true,
                        scheme: ['http', 'https', 'mailto', 'tel'],
                      }),
                  },
                  {
                    name: 'blank',
                    type: 'boolean',
                    title: 'Open in new tab?',
                    initialValue: false,
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
      icon: 'icon',
      order: 'order',
    },
    prepare({
      title,
      subtitle,
      icon,
      order,
    }: {
      title?: string;
      subtitle?: string;
      icon?: string;
      order?: number;
    }) {
      return {
        title: `${icon ? icon + ' ' : ''}${title || 'Untitled Service'}`,
        subtitle: order != null ? `Order: ${order} · ${subtitle?.slice(0, 60) || ''}` : subtitle?.slice(0, 80),
      };
    },
  },
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'title', direction: 'asc' },
      ],
    },
    {
      title: 'Alphabetical',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
});
