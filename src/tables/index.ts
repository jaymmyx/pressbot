import { Table, z } from '@botpress/runtime'

export const ProductsTable = new Table({
  name: 'productsTable',
  description: 'Table containing product inventory',
  columns: {
    name: {
      searchable: true,
      schema: z.string().describe('The name of the product'),
    },
    description: {
      searchable: true,
      schema: z.string().describe('Description of the product'),
    },
    price: z.number().describe('Price of the product'),
    sku: z.string().optional().describe('Stock Keeping Unit (SKU) identifier'),
    inStock: z.boolean().default(true).describe('Whether the product is currently in stock'),
  },
})
