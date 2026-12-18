export function filterGames(rows, search, genre, min, sort) {
  return rows
    .filter(
      r =>
        r.title.toLowerCase().includes(search.toLowerCase()) &&
        (!genre || r.genre === genre) &&
        r.rating >= min
    )
    .sort((a, b) =>
      sort === 'rating' ? b.rating - a.rating : a.title.localeCompare(b.title)
    );
}

export function filterScores(rows, game) {
  return rows
    .filter(r => !game || r.game === game)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}
