const quotes=[
    {text:"We must accept finite disappointment, but never lose infinite hope.",author:"~ Martin Luther King"},
    {text:"A man who wants to lead the orchestra must turn his back on the crowd.",author:"~ Max Lucado"},
    {text:"Creative words generate energy; negative words drain out energy.",author:"~ Robert H. Schuller"},
    {text:"People need to wake up and realize that life doesn't wait for you. If you want something, get up and go after it.",author:"~ Robert Kiyosaki "},
    {text:"It's simple ... go the extra mile and you will stand out from the crowd",author:"~ Robin Crow"},

]

function generateQuote(){
    let randomIndex=Math.floor(Math.random()*quotes.length)
    document.getElementById("quote").textContent=quotes[randomIndex].text
    document.getElementById("author").textContent=quotes[randomIndex].author
}