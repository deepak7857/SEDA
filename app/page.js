import { getUserSession } from '../db/session'
export default async function Home() {
  const user = await getUserSession()
  return <main className="">


  </main>
}
