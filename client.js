window.__ModuleLoader__.load({
  id: '@local/dsh-gitbash-preset',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'gitbashPresetSettings'
    const ROW_ID = 'gitbash-preset'
    const DEFAULT_BASH_PATH = 'C:\\Program Files\\Git\\bin\\bash.exe'

    const en = {
      nav: 'Git Bash mode',
      title: 'Git Bash mode',
      description: 'Choose the bash.exe the Git Bash preset runs commands with. Your next command uses the saved path.',
      fieldLabel: 'Git Bash executable',
      fieldHint: 'For example C:\\Program Files\\Git\\bin\\bash.exe. Enter the full path to bash.exe.',
      defaultLabel: 'Default path: ',
      save: 'Save',
      saving: 'Saving…',
      reset: 'Reset to default',
      overridden: 'Custom',
      readOnly: 'This deployment stores settings read-only.',
      unavailable: 'This plugin is not loaded, so it cannot be configured right now.',
      saveFailed: 'The path was not saved. Check it and try again.',
      emptyPath: 'Enter the path to bash.exe.',
      loading: 'Loading…',
    }

    const zh = {
      nav: 'Git Bash 模式',
      title: 'Git Bash 模式',
      description: '设置 Git Bash 模式执行命令时使用的 bash.exe。保存后，下一条命令就会使用新路径。',
      fieldLabel: 'Git Bash 可执行文件',
      fieldHint: '例如 C:\\Program Files\\Git\\bin\\bash.exe，请填写 bash.exe 的完整路径。',
      defaultLabel: '默认路径：',
      save: '保存',
      saving: '保存中…',
      reset: '恢复默认',
      overridden: '已自定义',
      readOnly: '当前配置为只读，无法保存。',
      unavailable: '该插件当前未加载，暂时无法配置。',
      saveFailed: '路径未保存，请检查后重试。',
      emptyPath: '请填写 bash.exe 的路径。',
      loading: '加载中…',
    }

    const styles = {
      page: {
        maxWidth: '720px',
        display: 'grid',
        gap: '12px',
        color: 'var(--dsw-alias-label-primary)',
      },
      title: {
        margin: '0',
        fontSize: '16px',
        fontWeight: 600,
        lineHeight: '24px',
      },
      description: {
        margin: '0',
        fontSize: '13px',
        lineHeight: '20px',
        color: 'var(--dsw-alias-label-secondary)',
      },
      label: {
        fontSize: '13px',
        fontWeight: 500,
        lineHeight: '20px',
      },
      input: {
        width: '100%',
        height: '34px',
        boxSizing: 'border-box',
        padding: '0 10px',
        border: '1px solid var(--dsw-alias-border-l1)',
        borderRadius: '8px',
        background: 'var(--dsw-alias-bg-base)',
        color: 'var(--dsw-alias-label-primary)',
        font: 'inherit',
        fontSize: '13px',
        outline: 'none',
      },
      hint: {
        margin: '0',
        fontSize: '12px',
        lineHeight: '18px',
        color: 'var(--dsw-alias-label-secondary)',
      },
      actions: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap',
      },
      primary: {
        height: '32px',
        padding: '0 14px',
        border: 'none',
        borderRadius: '8px',
        background: 'var(--dsw-alias-brand-primary)',
        color: 'var(--dsw-alias-bg-base)',
        font: 'inherit',
        fontSize: '13px',
        cursor: 'pointer',
      },
      secondary: {
        height: '32px',
        padding: '0 12px',
        border: '1px solid var(--dsw-alias-border-l1)',
        borderRadius: '8px',
        background: 'transparent',
        color: 'var(--dsw-alias-label-primary)',
        font: 'inherit',
        fontSize: '13px',
        cursor: 'pointer',
      },
      badge: {
        display: 'inline-flex',
        alignItems: 'center',
        height: '22px',
        padding: '0 8px',
        borderRadius: '999px',
        border: '1px solid var(--dsw-alias-border-l1)',
        color: 'var(--dsw-alias-label-secondary)',
        fontSize: '12px',
      },
      muted: {
        margin: '0',
        fontSize: '12px',
        lineHeight: '18px',
        color: 'var(--dsw-alias-label-secondary)',
      },
      error: {
        margin: '0',
        fontSize: '12px',
        lineHeight: '18px',
        color: 'var(--dsw-alias-state-error-primary)',
      },
    }

    function GitBashSettings(props) {
      const { t, form } = props
      const subscribe = React.useCallback((listener) => form.subscribe(listener), [form])
      const getSnapshot = React.useCallback(() => form.getSnapshot(), [form])
      const state = React.useSyncExternalStore(subscribe, getSnapshot)
      const ready = state.status === 'ready'
      const effective = ready
        && state.value
        && typeof state.value === 'object'
        && typeof state.value.bashPath === 'string'
        ? state.value.bashPath
        : ''
      const [draft, setDraft] = React.useState(effective)
      const [dirty, setDirty] = React.useState(false)
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)

      React.useEffect(() => {
        if (!dirty) setDraft(effective)
      }, [effective, dirty])

      const user = state.user
      const overridden = Boolean(user && typeof user === 'object' && Object.prototype.hasOwnProperty.call(user, 'bashPath'))
      const base = state.base
      const defaultPath = base && typeof base === 'object' && typeof base.bashPath === 'string'
        ? base.bashPath
        : DEFAULT_BASH_PATH

      const save = async () => {
        const value = draft.trim()
        if (!value) {
          setError('emptyPath')
          return
        }
        setBusy(true)
        setError(null)
        try {
          const accepted = await form.set('bashPath', value)
          if (accepted) {
            setDraft(value)
            setDirty(false)
          } else {
            setError('saveFailed')
          }
        } catch {
          setError('saveFailed')
        } finally {
          setBusy(false)
        }
      }

      const reset = async () => {
        setBusy(true)
        setError(null)
        try {
          const accepted = await form.unset('bashPath')
          if (accepted) {
            setDirty(false)
          } else {
            setError('saveFailed')
          }
        } catch {
          setError('saveFailed')
        } finally {
          setBusy(false)
        }
      }

      if (state.status === 'loading') {
        return h('div', { style: styles.page }, h('p', { style: styles.muted }, t('loading')))
      }
      if (state.status === 'unavailable') {
        return h('div', { style: styles.page }, h('p', { style: styles.muted }, t('unavailable')))
      }

      const disabled = busy || !state.writable
      const inputStyle = disabled
        ? { ...styles.input, opacity: 0.6, cursor: 'not-allowed' }
        : styles.input
      const primaryStyle = disabled
        ? { ...styles.primary, opacity: 0.5, cursor: 'not-allowed' }
        : styles.primary
      const secondaryStyle = disabled
        ? { ...styles.secondary, opacity: 0.5, cursor: 'not-allowed' }
        : styles.secondary

      return h('div', { style: styles.page },
        h('h2', { style: styles.title }, t('title')),
        h('p', { style: styles.description }, t('description')),
        h('label', { htmlFor: 'gitbash-preset-bash-path', style: styles.label }, t('fieldLabel')),
        h('input', {
          id: 'gitbash-preset-bash-path',
          type: 'text',
          value: draft,
          spellCheck: false,
          autoComplete: 'off',
          disabled,
          onChange: (event) => {
            setDraft(event.target.value)
            setDirty(true)
            if (error) setError(null)
          },
          onKeyDown: (event) => {
            if (event.key === 'Enter' && !disabled) {
              event.preventDefault()
              void save()
            }
          },
          style: inputStyle,
          'aria-describedby': 'gitbash-preset-bash-path-hint',
          'aria-invalid': error === 'emptyPath' || error === 'saveFailed' ? 'true' : undefined,
        }),
        h('p', { id: 'gitbash-preset-bash-path-hint', style: styles.hint }, t('fieldHint')),
        h('p', { style: styles.hint }, t('defaultLabel') + defaultPath),
        h('div', { style: styles.actions },
          h('button', {
            type: 'button',
            disabled,
            onClick: () => { void save() },
            style: primaryStyle,
          }, busy ? t('saving') : t('save')),
          overridden
            ? h('button', {
                type: 'button',
                disabled,
                onClick: () => { void reset() },
                style: secondaryStyle,
              }, t('reset'))
            : null,
          overridden ? h('span', { style: styles.badge }, t('overridden')) : null,
        ),
        state.writable ? null : h('p', { style: styles.muted }, t('readOnly')),
        error ? h('p', { role: 'alert', style: styles.error }, t(error)) : null,
      )
    }

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        const t = ctx.locale.bind(NS)
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'gitbash-preset: locale')
        const form = ctx.configForms.get(ROW_ID)
        ctx.effect(
          () => ctx.configForms.whileServed([ROW_ID], () => ctx.slots.inject('settings.section', () => ctx.slots.register({
            name: 'settings.section',
            id: ROW_ID,
            order: 55,
            label: () => t('nav'),
            locale: NS,
            inject: () => ({ form }),
          }, GitBashSettings))),
          'gitbash-preset: settings page',
        )
      },
    }
  },
})
