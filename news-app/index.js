async function fetchnews() {
const city = document.getElementById("input").value.trim()
// const apiKey = "pub_4922dc7c574e48c4b58bd6538d112626"
const url = `https://newsdata.io/api/1/latest?q=${city}&apikey=pub_4922dc7c574e48c4b58bd6538d112626`

        if (city === "") {
            alert("please enter city name")
            return;
        }
    try {
        const  response = await fetch(url);
        const json = await response.json()
  //console.log(json);
  //console.log(url);
  document.getElementById("content").innerHTML = `
        <h2> ${json.results[0].title} </h2>
        <p>Source Name: ${json.results[0].source_name} </p>
        <p> Date: ${json.results[0].pubDate} </p>
        <img src="${json.results[0].image_url}" alt="img">
        <a href="${json.link}"target="_blank">Read Full News</a>
  `;
  //console.log(json.results[0])


    } catch (error) {
        console.log(error);
        
    }
}