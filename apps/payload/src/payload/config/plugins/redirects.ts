import { Plugin } from 'payload'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { AdminWriteAccessGuard } from '@/payload/access-guards/admin-only'

// Creates a `redirects` collection (from/to + type) so editors can manage URL redirects.
export const redirectsPluginConfig: Plugin = redirectsPlugin({
  collections: ['pages'],
  overrides: {
    access: { ...AdminWriteAccessGuard, read: () => true },
  },
})
