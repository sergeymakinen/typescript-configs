import { readFile } from 'node:fs/promises'

const names = ['a', 'b']

// @ts-expect-error @sergeymakinen/tsconfig
export const first: string = names[0]

// eslint-disable-next-line @typescript-eslint/no-floating-promises -- @sergeymakinen/eslint-config
readFile('a')

// eslint-disable-next-line prettier/prettier -- @sergeymakinen/prettier-config
export const quoted = "a"
