const apikey = '4033224aa76b458db181ae5052ffc6e3'
const blogContainer = document.getElementById("blog-container")
 async function fetchRandomNews() {
    try {
         const apiurl = `https://newsapi.org/v2/everything?domains=wsj.com&pageSize=20&apikey=${apikey}`;
        const response = await fetch(apiurl);
        const data = await response.json();
        return data.articles ;

    } catch (error) {
        console.error("error fetching random news", error)
        return [];
    }
}

function displayblogs(articles){
     blogContainer.innerHTML = "";
articles.forEach ((article) =>{
    blogContainer.innerHTML += `<div>
            <div class="blog-card">
                <img src="${article.urlToImage}" alt="">
                <h2>${article.title}</h2>
                <p>${article.description}</p>
            </div>
        </div>`;

 })
 }

(async () => {
    try {
        const articles = await fetchRandomNews();
        displayblogs(articles);
    } catch (error) {
        console.error("error fetching random news", error)
    };
})();