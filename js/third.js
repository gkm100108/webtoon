async function getWebtoonDetail() {

    const urlParams = new URLSearchParams(window.location.search);
    const webtoonId = urlParams.get('id');
    const episodeNo = urlParams.get('ep');

    const res = await fetch(`https://gorani-server.duckdns.org/webtoons/${webtoonId}/episodes/${episodeNo}/images`);
    const data = await res.json();
    console.log(data)

    document.title = `${data.title}`;

    const webtoonTitle = document.querySelector('#webtoon-title')
    webtoonTitle.innerText = `${data.title}`

    const cutContainer = document.querySelector('#episode-cuts')
    const image = data.images

    image.forEach(function(cut) {
        const img = document.createElement('img')
        img.src = `https://gorani-server.duckdns.org${cut.proxyUrl}`
        cutContainer.appendChild(img)
    });

}
getWebtoonDetail();