import type { CollectionConfig, PayloadRequest } from 'payload'

// `users` accounts are open to self-registration, and Payload's default access lets any
// signed-in user through. So every collection needs an explicit rule.
export const adminOnly = ({ req }: { req: PayloadRequest }): boolean => {
  return req.user?.collection === 'admins'
}

/** Only admins may change documents. Set `read` next to it, or it falls back to any signed-in user. */
export const AdminWriteAccessGuard = {
  create: adminOnly,
  delete: adminOnly,
  readVersions: adminOnly,
  unlock: adminOnly,
  update: adminOnly,
} satisfies CollectionConfig['access']

export const AdminOnlyAccessGuard: CollectionConfig['access'] = {
  ...AdminWriteAccessGuard,
  admin: adminOnly,
  read: adminOnly,
}
