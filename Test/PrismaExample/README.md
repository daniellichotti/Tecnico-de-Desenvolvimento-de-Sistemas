npm init -y
npm i fastify @prisma/client@7 @prisma/adapter-mariadb dotenv
npm i -D prisma@7 typescript tsx @types/node
npx prisma init --datasource-provider mysql --output ../generated/prisma



depois

npx prisma migrate dev --name init
npx prisma generate


npx tsx .\server.js
npx prisma studio