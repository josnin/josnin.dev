import { rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

await rm(fileURLToPath(new URL('../_site', import.meta.url)), { recursive: true, force: true })
