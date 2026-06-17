async function getWebtoons() {

    const res = await fetch("https://gorani-server.duckdns.org/webtoons");
    const data = await res.json();

    const listContainer = document.getElementById('webtoon-list');

    data.data.forEach(function(webtoon) {
        const webtoonCard = document.createElement('div');
        webtoonCard.className = 'webtoon-card';

        webtoonCard.innerHTML = `
      <img src="${webtoon.thumbnailUrl}" alt="${webtoon.title}">
      <a href="detail.html?id=${webtoon.id}">${webtoon.title}</a>
    `;

        listContainer.appendChild(webtoonCard);
    });
}

getWebtoons();