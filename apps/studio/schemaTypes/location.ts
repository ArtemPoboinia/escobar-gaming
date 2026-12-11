import {defineType, defineField} from 'sanity'

export const location = defineType({
  name: 'location',
  title: 'Каталог',
  type: 'document',
  fields: [
    defineField({
      name: 'address',
      title: 'Название / адрес точки',
      type: 'string',
      description: 'Например: Пушкин, Кузьминское ш., 66Д',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'order',
      title: 'Порядок на сайте',
      type: 'number',
      description: '1 — самая верхняя точка, 2 — следующая и т.д.',
      validation: (r) => r.required().integer().min(1),
    }),
    defineField({
      name: 'columns',
      title: 'Колонки с тарифами',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'column',
          title: 'Колонка',
          fields: [
            defineField({
              name: 'title',
              title: 'Заголовок',
              type: 'string',
              description: 'Например: 1 час, 3 часа, Ночь',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'subtitle',
              title: 'Подзаголовок',
              type: 'string',
              description: 'Например: Весь день, 08:00 – 17:00',
            }),
            defineField({
              name: 'rows',
              title: 'Залы и цены',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'row',
                  title: 'Зал',
                  fields: [
                    defineField({
                      name: 'zone',
                      title: 'Зал',
                      type: 'string',
                      description: 'Например: VIP 1, Общий зал, Camp 5 ПК',
                      validation: (r) => r.required(),
                    }),
                    defineField({
                      name: 'price',
                      title: 'Цена (первая)',
                      type: 'number',
                      validation: (r) => r.required().min(0),
                    }),
                    defineField({
                      name: 'priceAlt',
                      title: 'Цена (вторая, после «/»)',
                      type: 'number',
                      description: 'Если вторая цена не нужна, оставь пустой',
                      validation: (r) => r.min(0),
                    }),
                  ],
                  preview: {
                    select: {title: 'zone', price: 'price', alt: 'priceAlt'},
                    prepare: ({title, price, alt}) => ({
                      title,
                      subtitle: alt ? `${price} / ${alt}` : `${price}`,
                    }),
                  },
                },
              ],
            }),
          ],
          preview: {
            select: {title: 'title', subtitle: 'subtitle'},
          },
        },
      ],
    }),
    defineField({
      name: 'ps5',
      title: 'PS5',
      type: 'array',
      description: 'Если на точке нет PS5, оставь пустым',
      of: [
        {
          type: 'object',
          name: 'ps5Price',
          title: 'Тариф PS5',
          fields: [
            defineField({
              name: 'duration',
              title: 'Длительность',
              type: 'string',
              description: 'Например: 1 час, 3 часа',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'price',
              title: 'Цена (первая), ₽',
              type: 'number',
              validation: (r) => r.required().min(0),
            }),
            defineField({
              name: 'priceAlt',
              title: 'Цена (вторая), ₽',
              type: 'number',
              description: 'Для одной цены оставь поле пустым',
              validation: (r) => r.min(0),
            }),
          ],
          preview: {
            select: {title: 'duration', price: 'price', alt: 'priceAlt'},
            prepare: ({title, price, alt}) => ({
              title,
              subtitle: alt ? `${price} / ${alt} ₽` : `${price} ₽`,
            }),
          },
        },
      ],
    }),
  ],
  orderings: [
    {title: 'По порядку на сайте', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'address', order: 'order'},
    prepare: ({title, order}) => ({title, subtitle: `Позиция: ${order}`}),
  },
})