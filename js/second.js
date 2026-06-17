async function getWebtoonDetail() {

    const urlParams = new URLSearchParams(window.location.search);
    const webtoonId = urlParams.get('id');

    const res = await fetch(`https://gorani-server.duckdns.org/webtoons/${webtoonId}`);
    const data = await res.json();
    console.log(data)

    document.title = data.title;

    const webtoonTitle = data.title;
    const authors = data.author;
    const description = data.description;
    const rating = data.rating;
    const episodes = data.episodes;

    const webtoonDetail = document.querySelector('#webtoon-detail')
    webtoonDetail.innerHTML = `<div id="title">${webtoonTitle}</div><div id="author">작가 : ${authors}</div><div id="des">${description}</div><div id="rating">별점 : ${rating}</div>`

    const webtoonEpisode = document.querySelector('#webtoon-episode')

    episodes.forEach(function(episode) {
        const episodeCard = document.createElement('div');
        episodeCard.className = 'episode-card'
        episodeCard.innerHTML = `
            <img src="${episode.thumbnailUrl}" class="img">
            <a href="episode.html?id=${webtoonId}&ep=${episode.no}">
                <span>${episode.title}</span> 
            </a>
        `;

        webtoonEpisode.appendChild(episodeCard);
    });

}
getWebtoonDetail();