import type { Access, CollectionConfig } from 'payload'
import { AdminOnlyAccessGuard } from '@/payload/access-guards/admin-only'

const adminOrSelf: Access = ({ req }) => {
  if (req.user?.collection === 'admins') return true
  if (req.user?.collection === 'users') return { id: { equals: req.user.id } }
  return false
}

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    ...AdminOnlyAccessGuard,
    admin: () => false,
    create: () => true,
    read: adminOrSelf,
    update: adminOrSelf,
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [],
}
