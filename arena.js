const arenaChannels = {
  painting: "paintings-4i0u0jx9vlg",
  glass: "glass-xa-2e0ntobu",
  pieces: "pieces-sbsgfksh6ga"
};

async function getArenaImages(category) {
  const slug = arenaChannels[category];
  const cacheKey = "arena-" + slug;

  try {
    const cached = JSON.parse(
      sessionStorage.getItem(cacheKey)
    );

    if (cached && Date.now() - cached.time < 60000) {
      return cached.images;
    }
  } catch (error) {}

  const response = await fetch(
    `https://api.are.na/v2/channels/${slug}/contents?per=100`
  );

  if (!response.ok) {
    throw new Error("Are.na 연결 실패");
  }

  const data = await response.json();

  const images = (data.contents || [])
    .filter(block => block.class === "Image")
    .reverse();

  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({
      time: Date.now(),
      images: images
    }));
  } catch (error) {}

  return images;
}