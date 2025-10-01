# Open Prisma Studio (GUI for database)

npx prisma studio

# Create a new migration after schema changes

npx prisma migrate dev --name <migration-name>

# Reset database (WARNING: deletes all data)

npx prisma migrate reset

# Apply migrations in production

npx prisma migrate deploy

# Format schema file

npx prisma format

# Pull schema from existing database

npx prisma db pull

# Push schema without migration (for prototyping)

npx prisma db push
