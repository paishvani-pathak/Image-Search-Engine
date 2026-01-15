const accesskey = "ZHPCja6yX_AqHlWQ3G2VtLwrBSfMHIEm0c1gg0d_J5k";
const searchform = document.getElementById("search-form");
const searchbox = document.getElementById("search-box");
const searchresult = document.getElementById("search-result");
const showmore = document.getElementById("search-more");
let keyword = ""
let page = 1;
async function searchImage() {
    keyword = searchbox.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;
    const respond = await fetch(url);
    const data = await respond.json();
    if(page===1){
        searchresult.innerHTML=" ";
    }
    const results = data.results
    results.map((result) => {
        const image = document.createElement("img");
        image.src = result.urls.small;
        const imageLink = document.createElement("a");
        imageLink.href = result.links.html;
        imageLink.target = "_blank";
        imageLink.appendChild(image);
        searchresult.appendChild(imageLink);
    })
    showmore.style.display="block";
}
searchform.addEventListener("submit", (e) => {
    e.preventDefault();
    page = 1;
    searchImage()
})
showmore.addEventListener("click",()=>{
    page++;
    searchImage();
})