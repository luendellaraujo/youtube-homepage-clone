// Array de objetos, cada objeto é um vídeo com suas informações
const videos = [
    { title: "Into You", channel: "Ariana Grande", views: "500 mi", time: "há 1 ano", duration: "10:00", thumbnail: "https://i.ytimg.com/vi/1ekZEVeXwek/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCOGom-ClyYyJx1T0MGVajfsYtkmA" },
    { title: "7 rings", channel: "Ariana Grande", views: "3 bi", time: "há 2 anos", duration: "4:00", thumbnail: "https://i.ytimg.com/vi/QYh6mYIJG2Y/hqdefault.jpg?sqp=-oaymwEnCOADEI4CSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCKzT9lzy_JLacluYsnQN1VdWwkew" },
    { title: "Its ok I'm ok", channel: "Tate Mcrae", views: "100 mi", time: "há 1 mês", duration: "5:00", thumbnail: "https://i.ytimg.com/vi/Bpaf6Dm9iRc/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCxTRC4gl1deft8tMFnFLHOEqDYJA" },
    { title: "greedy", channel: "Tate Mcrae", views: "1 bi", time: "há 2 meses", duration: "2:00", thumbnail: "https://i.ytimg.com/vi/To4SWGZkEPk/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCrLee9Wvh-dmMeXehcFWSeaKbggw" },
    { title: "Look What You Made Me Do", channel: "Taylor Swift", views: "800 mi", time: "há 3 anos", duration: "2:50", thumbnail: "https://i.ytimg.com/vi/3tmd-ClpJxA/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDgmJX_-yBUcR8TTmBHa05OVVpHzQ" },
    { title: "cardigan", channel: "Taylor Swift", views: "2 bi", time: "há 4 anos", duration: "3:50", thumbnail: "https://i.ytimg.com/vi/K-a8s8OLBSE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCXIvgHUp-3ulbJiTjQSrQtn4rWFg" },
    { title: "Shameless", channel: "Camila Cabello", views: "900 mi", time: "há 6 meses", duration: "4:20", thumbnail: "https://i.ytimg.com/vi/Fp_P_e1cPOE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDuHPolmL1OnNpyHXI8QUqD8lXPgA" },
    { title: "PRIMADONNA", channel: "MARINA", views: "1 bi", time: "há 8 meses", duration: "3:00", thumbnail: "https://i.ytimg.com/vi/Gj5L9SYhoSE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCPP3IrSp5dJOKJxQsSKqT-gMjZLg" },
    { title: "Ride", channel: "Lana Del Rey", views: "700 mi", time: "há 10 meses", duration: "5:20", thumbnail: "https://i.ytimg.com/vi/Py_-3di1yx0/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBGS9SnSyuj6V_UatBERbhx9b8nCQ" },
    { title: "clementine", channel: "Halsey", views: "900 mi", time: "há 11 meses", duration: "7:00", thumbnail: "https://i.ytimg.com/vi/2hlT8CqZ2pA/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAcGFQke18p0eNaNQ9xSKAKLEuhDA" },
    { title: "I Love You, I'm Sorry", channel: "Gracie Abrams", views: "400 mi", time: "há 5 meses", duration: "3:50", thumbnail: "https://i.ytimg.com/vi/uxjhN_Donfw/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDd3uQ4acV8jo-nz1sA0dGxs3TYTQ" },
    { title: "drivers license", channel: "Olivia Rodrigo", views: "5 bi", time: "há 2 anos", duration: "4:00", thumbnail: "https://i.ytimg.com/vi/ZmDBbnmKpqQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLC_x2BufyAfwtSeoInR95Z-FnGTOw" }
];

// Seleciona o container onde os vídeos serão inseridos
const container = document.getElementById('videos')

// Loop para passar por cada vídeo da lista e criar um card para ele
videos.forEach((video, i) => {
    // Cria um elemento div para cada card de vídeo
    const videoCard = document.createElement('div');

    // Adiciona a classe que muda o ponteiro do mouse
    videoCard.className = 'cursor-pointer'

    // Monta toda a estrutura HTML do card usando os dados do vídeo atual
    videoCard.innerHTML = `
    <div class="relative bg-gray-200 rounded-xl overflow-hidden">
        <img src="${video.thumbnail}" class="w-full h-full object-cover">
        <span class="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 rounded">${video.duration}</span>
    </div>

    <div class="flex gap-3 mt-3">
        <div>
            <h3 class="font-medium text-base">${video.title}</h3>
            <p class="text-sm text-gray-600">${video.channel}</p>
            <p class="text-sm text-gray-600">${video.views} de visualizações • ${video.time}</p>
        </div>
    </div>
`

    // Adiciona o card de vídeo ao container
    container.appendChild(videoCard)
})