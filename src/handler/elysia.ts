import { auth } from '@/server/better-auth';
import { Elysia, t } from 'elysia'
import { env } from 'process';

const app = new Elysia({ prefix: '/api' })
    .get('/', 'Hello Nextjs')
    .post('/', ({ body }) => body, {
        body: t.Object({
            name: t.String()
        })
    })

    .mount(auth.handler) // better-auth routes
    .listen(process.env.PORT ? Number(process.env.PORT) : 3000)

export type app = typeof app
export { app as ElysiaHandler };
