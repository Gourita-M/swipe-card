const cardcontainer = document.getElementById('cardcontainer');
const card = document.getElementById('card');
let deltaX = 0;

let isDragging = false;
let startX = 0;
let movies = 0;


fetch('https://api.themoviedb.org/3/trending/movie/week?api_key=ba1824ed7e4889695d55a10c64f1040a')
  .then(res => res.json())
  .then(data => {
    //console.log(data.results);
    movies = data // ✅ list of movies
  })
  .catch(err => console.error(err));

  console.log(movies)
//https://image.tmdb.org/t/p/w500${movie.backdrop_path}
/*
for( let i = 0 ; i < 19 ; i++){
  const newdiv = document.createElement('div');

  newdiv.classList = 'w-64 h-64'
  newdiv.innerHTML = `
  <h1>${data[i].title}</h1>
  <img src="https://image.tmdb.org/t/p/w500${data[i].backdrop_path}">
  `
  cardcontainer.appendChild(newdiv)
}
*/




cardcontainer.addEventListener('mousedown', (e)=> {

    isDragging = true;
    startX = e.clientX;
    card.style.transition = "none"
});

cardcontainer.addEventListener('mousemove', (e) => {

  if(isDragging){
    console.log(e.clientX)
    deltaX = e.clientX - startX;
    card.style.transform = `translateX(${deltaX}px) rotate(${deltaX / 12}deg)`;
  
  }

});

cardcontainer.addEventListener('mouseup', (e) => {

  isDragging = false;
  console.log(deltaX)
   if(deltaX >= 250){
      console.log('Favo')
   }
   else{
      card.style.transform = 'none'
   }
   if(deltaX <= -250){
      console.log('Delete')
   }
   else{
      card.style.transform = 'none'
   }
});
