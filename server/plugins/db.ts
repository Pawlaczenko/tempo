import { dailySongs } from '../data/dailySongs'

export default defineNitroPlugin(async () => {
  const db = useDatabase()

  await db.sql`CREATE TABLE IF NOT EXISTS daily_songs (
    date TEXT PRIMARY KEY,
    song_id INTEGER NOT NULL
  )`

  for (const { date, songId } of dailySongs) {
    await db.sql`
      INSERT INTO daily_songs (date, song_id)
      VALUES (${date}, ${songId})
      ON CONFLICT(date) DO NOTHING`
  }
})