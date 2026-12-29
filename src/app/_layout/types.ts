export interface GameHrefs {
  [gameId: string]: {
    game: string
    pages: Record<string, string>
  }
}
