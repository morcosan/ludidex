export interface HrefConfig {
  [gameId: string]: {
    gameHref: string
    pageHrefs: Record<string, string>
  }
}
