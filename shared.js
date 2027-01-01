/** Shared defaults and helpers for the Git Bash preset bundle. */
export const DEFAULT_BASH_PATH = 'C:\\Program Files\\Git\\bin\\bash.exe'
export const SERVICE_NAME = 'gitbashPreset'

/** Return a usable path even when a cleared or non-string value reaches the runtime. */
export function normalizeBashPath(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : DEFAULT_BASH_PATH
}
