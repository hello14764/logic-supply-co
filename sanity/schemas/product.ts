export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Product Name',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Apparel', value: 'apparel' },
          { title: 'Accessories', value: 'accessories' },
          { title: 'Drinkware', value: 'drinkware' },
          { title: 'Bags', value: 'bags' },
          { title: 'Tech', value: 'tech' },
        ],
      },
    },
    {
      name: 'basePrice',
      title: 'Base Price',
      type: 'number',
    },
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image' }],
    },
    {
      name: 'logicDurability',
      title: 'Logic Durability (1-10)',
      type: 'number',
      validation: (Rule: any) => Rule.min(1).max(10),
    },
    {
      name: 'logicSoftness',
      title: 'Logic Softness (1-10)',
      type: 'number',
      validation: (Rule: any) => Rule.min(1).max(10),
    },
    {
      name: 'logicPrintability',
      title: 'Logic Printability (1-10)',
      type: 'number',
      validation: (Rule: any) => Rule.min(1).max(10),
    },
    {
      name: 'material',
      title: 'Material',
      type: 'string',
    },
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{ type: 'string' }],
    },
  ],
}
