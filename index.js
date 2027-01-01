/** Host half: the editable Git Bash path shared by the preset's executor. */
import Schema from '@deepseek-ai/schemastery'
import { DEFAULT_BASH_PATH, SERVICE_NAME, normalizeBashPath } from './shared.js'

export const name = 'gitbash-preset'

export const Config = Schema.object({
  bashPath: Schema.string()
    .default(DEFAULT_BASH_PATH)
    .volatile()
    .description('Git Bash 可执行文件路径，例如 C:\\Program Files\\Git\\bin\\bash.exe'),
})

/** Provide the live bash.exe path; the preset's executor reads it on every command. */
export function apply(ctx, config) {
  ctx.provide(SERVICE_NAME, {
    getBashPath: () => normalizeBashPath(config.bashPath.get()),
    defaultBashPath: DEFAULT_BASH_PATH,
  })
}
