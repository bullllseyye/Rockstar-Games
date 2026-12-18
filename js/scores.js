import { read, save, demo, user } from './db.js';
import { filterScores } from './filters.js';

export async function scores() {
  const body = document.querySelector('#scores');
  if (!body) return;

  const form = document.querySelector('#scoreForm');
  const filters = document.querySelector('#filters');
  if (!form || !filters) return;

  let rows = [];
  form.hidden = !(demo || user);

  function render() {
    body.replaceChildren();
    const list = filterScores(rows, filters.game.value);

    for (const [i, r] of list.entries()) {
      const tr = document.createElement('tr');
      for (const v of [i + 1, r.player, r.game, r.score]) {
        const td = document.createElement('td');
        td.textContent = v;
        tr.append(td);
      }
      body.append(tr);
    }

    if (!body.children.length) {
      const tr = body.insertRow();
      const td = tr.insertCell();
      td.colSpan = 4;
      td.textContent = 'Рекордов пока нет';
    }
  }

  async function refresh() {
    rows = await read('scores');

    const games = [...new Set(rows.map(r => r.game).filter(Boolean))];
    filters.game.replaceChildren(new Option('Все игры', ''));
    for (const g of games) {
      filters.game.add(new Option(g, g));
    }

    render();
  }

  form.onsubmit = async e => {
    e.preventDefault();
    try {
      await save('scores', {
        player: form.player.value.trim(),
        game: form.game.value.trim(),
        score: +form.score.value
      });
      form.reset();
      await refresh();
    } catch (err) {
      alert(err.message);
    }
  };

  filters.oninput = render;
  await refresh();
}
