export type RuleMode = 'blocklist' | 'allowlist'

export type RuleItem = {
  id: string
  value: string
}

export const initialApplications: Record<RuleMode, RuleItem[]> = {
  blocklist: [
    { id: 'app-game', value: 'game.exe (sample)' },
    { id: 'app-chat', value: 'chat-app.exe (sample)' },
    { id: 'app-notepad', value: 'notepad.exe (sample)' },
  ],
  allowlist: [{ id: 'app-code', value: 'code.exe (sample)' }],
}

export const initialWebsites: Record<RuleMode, RuleItem[]> = {
  blocklist: [{ id: 'web-games', value: 'games.example.com (sample)' }],
  allowlist: [{ id: 'web-docs', value: 'docs.example.com (sample)' }],
}
