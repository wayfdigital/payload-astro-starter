import type { CollectionConfig, Plugin } from 'payload'
import { importExportPlugin } from '@payloadcms/plugin-import-export'
import { adminOnly } from '@/payload/access-guards/admin-only'

const adminOnlyTransfer = ({ collection }: { collection: CollectionConfig }): CollectionConfig => ({
  ...collection,
  access: { ...collection.access, create: adminOnly, delete: adminOnly, read: adminOnly },
})

// Adds CSV/JSON import + export tooling and an `exports` collection for Pages.
export const importExportPluginConfig: Plugin = importExportPlugin({
  collections: [{ slug: 'pages' }],
  overrideExportCollection: adminOnlyTransfer,
  overrideImportCollection: adminOnlyTransfer,
})
