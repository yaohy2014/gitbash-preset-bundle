/**
 * Preset-scoped shell executor: the stock LocalBashExecutor, but every command
 * runs `bash -c` through the configured Git for Windows bash.exe.
 */
import { LocalBashExecutor } from '@deepseek-ai/dsh-bash-local'
import { DEFAULT_BASH_PATH, SERVICE_NAME, normalizeBashPath } from './shared.js'

export const name = 'gitbash-executor'
export const inject = ['subprocess']
export const Config = LocalBashExecutor.Config

class GitBashExecutor extends LocalBashExecutor {
  constructor(ctx, config, lookupContext) {
    super(ctx, config)
    this.lookupContext = lookupContext
  }

  /** Read the live path on each command so settings changes apply without reloading the preset. */
  get program() {
    let configured
    try {
      configured = this.lookupContext.get(SERVICE_NAME)?.getBashPath?.()
    } catch {
      configured = undefined
    }
    return { dialect: 'bash', executable: normalizeBashPath(configured) }
  }
}

export function apply(ctx, config) {
  // LocalBashExecutor's constructor registers a `shell` settings section, which the
  // host's own shell executor already owns. This preset executor takes its path
  // from the gitbash-preset row instead and needs no settings section of its own.
  const executorCtx = ctx.extend({ inject: () => {} })
  new GitBashExecutor(executorCtx, config, ctx)
}
