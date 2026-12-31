import { Plugin } from 'payload'
import { searchPlugin } from '@payloadcms/plugin-search'
import { adminOnly } from '@/payload/access-guards/admin-only'

// Maintains a synced `search` collection indexing Pages for fast querying.
export const searchPluginConfig: Plugin = searchPlugin({
  collections: ['pages'],
  searchOverrides: {
    access: { delete: adminOnly, update: adminOnly },
  },
  defaultPriorities: {
    pages: 10,
  },
})
