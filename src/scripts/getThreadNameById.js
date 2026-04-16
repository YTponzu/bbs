const MAX_PAGES = 100;

async function getThreadNameById(threadId) {
  let offset = 0;
  let pages = 0;
  while (pages < MAX_PAGES) {
    const response = await fetch(`https://railway.bulletinboard.techtrain.dev/threads?offset=${encodeURIComponent(offset)}`);

    if (!response.ok) throw new Error("Failed to load threads");

    const threads = await response.json();
    if (!Array.isArray(threads)) break;

    for (const thread of threads) {
      if (thread.id === threadId) {
        return thread.title;
      }
    }

    if (threads.length < 10) break;
    offset += 10;
    pages++;
  }
  return "Unknown thread";
}

export default getThreadNameById;