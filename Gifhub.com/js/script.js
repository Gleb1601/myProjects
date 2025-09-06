'use strict';

let amount = 12;
let offset = 12;
let contentType = "gifs";

function requestGif(url, append=false) {
    let xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onreadystatechange = () => {
        if (xhr.readyState === 4 && xhr.status === 200) {
            let data = JSON.parse(xhr.responseText);
            console.log(data);
            const gifContainer = document.getElementById('gifContainer');
            
            if (!append){
                gifContainer.innerHTML = '';
                offset = 0;
            }
            else{
                amount = 12;
                offset += 10;
            }
            const templateCode = `
                <div class="imgContainer">
                    <div class="Gif">
                        <img src="{{gifUrl}}" width="100%" height="auto" style="border-radius:10px">
                    </div>
                    <div class="gifFooter">
                        <div class="gifInfo">
                            <p><b>{{title}}</b></p>
                            <p><img src="{{avatar_url}}" width="30px" height="30px" class="userAvatar"><a href="{{user_profile}}" target="_blank">{{author}}</a></p>
                        </div>
                        <button class="addToFavs redButton" data-id="{{id}}">Добавить в избранное</button>
                    </div>
                </div>
            `;
            const template = Handlebars.compile(templateCode);

            for (let elem of data.data) {
                let Gif = {
                    gifUrl: elem.images.original.url,
                    author: elem.username || "Автор неизвестен",
                    title: elem.title || "Без названия",
                    user_profile : elem.user?.profile_url || "#",
                    avatar_url: elem.user?.avatar_url || 'imgs/Unknown_author.png',
                    id: elem.id
                };
                gifContainer.innerHTML += template(Gif);
            }

            document.querySelectorAll('.addToFavs').forEach(button => {
                button.addEventListener('click', addToFavorites);
            });
        }
    };
    xhr.send();
}

function addToFavorites(event) {
    const gifElement = event.target.closest('.imgContainer');
    const gifImg = gifElement.querySelector('img');
    const gifId = event.target.dataset.id;
    const gifUrl = gifImg.src;
    const gifTitle = gifElement.querySelector('.gifInfo p:nth-child(1)').innerText;
    const authorLink = gifElement.querySelector('.gifInfo a');
    const gifAuthor = authorLink.innerText; 
    const gifProfile = authorLink.getAttribute('href');
    const userAvatar = gifElement.querySelector('.userAvatar').src;

    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    if (!favorites.some(gif => gif.id === gifId)) {
        favorites.push({
            id: gifId,
            url: gifUrl,
            title: gifTitle,
            author: gifAuthor,
            profile: gifProfile,
            avatar: userAvatar
        });
        localStorage.setItem('favorites', JSON.stringify(favorites));
        alert('Добавлено в избранное!');
    } else {
        alert('Уже в избранном!');
    }
}

requestGif(`https://api.giphy.com/v1/${contentType}/search?api_key=jktJ8MoiX59Fa8uf0OEF4FqTV6naDtx8&q=Hello!&limit=${amount}&offset=${offset}&rating=g&lang=en`);

let searchBtn = document.getElementById("searchBtn");
searchBtn.addEventListener('click', () => {
    const requestBar = document.querySelector(".requestBar");
    const userRequest = requestBar.value.trim();
    if (userRequest === ""){
        requestGif(`https://api.giphy.com/v1/${contentType}/search?api_key=jktJ8MoiX59Fa8uf0OEF4FqTV6naDtx8&q="Hello"&limit=${amount}&offset=${offset}&rating=g&lang=en`);
    }
    else{
        requestGif(`https://api.giphy.com/v1/${contentType}/search?api_key=jktJ8MoiX59Fa8uf0OEF4FqTV6naDtx8&q=${encodeURIComponent(userRequest)}&limit=${amount}&offset=0&rating=g&lang=en`);
    }
});

let addGifs = document.getElementById("addGifs");
addGifs.addEventListener('click', () => {
    const requestBar = document.querySelector(".requestBar");
    const userRequest = requestBar.value.trim();
    if (userRequest === ""){
        requestGif(`https://api.giphy.com/v1/${contentType}/search?api_key=jktJ8MoiX59Fa8uf0OEF4FqTV6naDtx8&q="Hello"&limit=${amount}&offset=${offset}&rating=g&lang=en`, true);
        }
    else{
        requestGif(`https://api.giphy.com/v1/${contentType}/search?api_key=jktJ8MoiX59Fa8uf0OEF4FqTV6naDtx8&q=${encodeURIComponent(userRequest)}&limit=${amount}&offset=${offset}&rating=g&lang=en`, true);
        }
});

let gifsRadio = document.getElementById("gifs");
let stickersRadio = document.getElementById("stickers");

gifsRadio.addEventListener('change', () => {
    if (gifsRadio.checked){
        contentType = "gifs";
    }
});
stickersRadio.addEventListener('change', () => {
    if (stickersRadio.checked){
        contentType = "stickers";
    }
});

let requestBar = document.querySelector(".requestBar");
requestBar.addEventListener('keyup', (e) => {
    if (e.key == "Enter"){
        const requestBar = document.querySelector(".requestBar");
        const userRequest = requestBar.value.trim();
        if (userRequest === ""){
            requestGif(`https://api.giphy.com/v1/${contentType}/search?api_key=jktJ8MoiX59Fa8uf0OEF4FqTV6naDtx8&q="Hello"&limit=${amount}&offset=${offset}&rating=g&lang=en`);
        }
        else{
            requestGif(`https://api.giphy.com/v1/${contentType}/search?api_key=jktJ8MoiX59Fa8uf0OEF4FqTV6naDtx8&q=${encodeURIComponent(userRequest)}&limit=${amount}&offset=${offset}&rating=g&lang=en`);
        }
    }
})

let sixRadio = document.getElementById("6");
let twelveRadio = document.getElementById("12");
let twenty_fourRadio = document.getElementById("24");
sixRadio.addEventListener('change', () => {
    if (sixRadio.checked){
       amount = 6;
    }
});
twelveRadio.addEventListener('change', () => {
    if (twelveRadio.checked){
       amount = 12;
    }
});
twenty_fourRadio.addEventListener('change', () => {
    if (twenty_fourRadio.checked){
       amount = 24;
    }
});
