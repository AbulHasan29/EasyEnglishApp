console.log("connected index.js");

const showLoader = ()=>{
    document.getElementById("loader").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
}

const hideLoader = ()=>{
    document.getElementById("loader").classList.add("hidden");
    document.getElementById("word-container").classList.remove("hidden");
}

function removeActiveClass(){
    const activeButtons=document.getElementsByClassName("active");
    for(let btn of activeButtons){
        btn.classList.remove("active");
    }
}

function loadButton(){
     fetch("https://openapi.programming-hero.com/api/levels/all")
     .then((res)=>res.json())
     .then((data)=>displayButton(data.data));
}

function loadWord(){
    
    fetch("https://openapi.programming-hero.com/api/level/5")
    .then((response)=>response.json())
    .then((data)=>displayWord(data.data));
}

const loadButtonWord=(level_no)=>{
    showLoader();
  const url=`https://openapi.programming-hero.com/api/level/${level_no}`;
  
  fetch(url)
  .then((res)=>res.json())
  .then((data)=>{
    removeActiveClass();
    const clickedButton=document.getElementById(`btn-${level_no}`)
    clickedButton.classList.add("active")
    displayWord(data.data)
  });

}

const loadWordDetails = (id) =>{

    const url=`https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>displayWordDetails(data.data));
}

const displayWordDetails=(data)=>{
          document.getElementById("wordDetails").showModal();
          const detailsContainer=document.getElementById("detailsContainer");
          detailsContainer.innerHTML=` 
  <div class="card bg-base-100 shadow-sm">
  <div class="">
    <div class="flex gap-3">
      <h2 class="text-2xl font-bold">${data.word}(</h2>
      <svg class="w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M192 0C139 0 96 43 96 96l0 160c0 53 43 96 96 96s96-43 96-96l0-160c0-53-43-96-96-96zM64 216c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 89.1 66.2 162.7 152 174.4l0 33.6-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 72 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-33.6c85.8-11.7 152-85.3 152-174.4l0-40c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 40c0 70.7-57.3 128-128 128s-128-57.3-128-128l0-40z"/></svg>
      <h2 class="text-2xl font-bold">:${data.pronunciation})</h2>
    </div>
    <h2 class="text-xl font-bold text-left mt-5">Meaning</h2>
    <h2 class="text-sm text-left mt-3">${data.meaning==null?`অর্থ নাই`:`${data.meaning}`}</h2>
    <h2 class="text-xl font-bold text-left mt-5">Example</h2>
    <h2 class="text-sm text-left mt-2">${data.sentence}</h2>
    <h2 class="text-xl font-bold text-left mt-5">সমার্থক শব্দ গুলো</h2>
    <h2 class="text-sm text-left mt-3">${data.synonyms}</h2>
    <div class="mt-6 w-1/3">
      <button class="btn btn-primary btn-block">Complete Learning</button>
    </div>
  </div>
</div>
          `
}

function displayButton(data){
    const buttonContainer=document.getElementById("button-container");
    for(let dat of data){
        const buttonDiv=document.createElement("div");
        buttonDiv.innerHTML=` 
        <button id="btn-${dat.level_no}" onclick="loadButtonWord(${dat.level_no})" class="btn border-slate-700 p-3 hover:bg-blue-700 hover:text-white"><img src="assets/fa-book-open.png" alt="">Lesson-${dat.level_no}</button>
        `
        buttonContainer.append(buttonDiv);
    }
}

const displayWord = (data)=> {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML="";
   
  if(data.length==0){
    
    wordContainer.innerHTML=`
     <div class="ml-56">
              <div class="card bg-base-100 w-96 shadow-sm">
                <figure class="px-10 pt-10">
                  <img
                    src="assets/alert-error.png"
                    alt="Shoes"
                    class="rounded-xl" />
                </figure>
                <div class="card-body items-center text-center">
                  <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                  <h2>নেক্সট Lesson এ যান</h2>
                </div>
              </div>
             </div>
    `
  hideLoader();
    return;
  }

   data.forEach((dat)=>{
    //  console.log(dat);
    const wordCard = document.createElement("div");
    wordCard.innerHTML = `
    <div class="card bg-slate-100">
  <div class="card-body items-center text-center">
    <h2 class="card-title">${dat.word}</h2>
    <p class="text-xs">Meaning/Pronunciation</p>
    <h1 class="card-title text-xs">${dat.meaning==null?`অর্থ নাই`:`${dat.meaning}`}/${dat.pronunciation}</h1>
    <div class="grid grid-cols-2 gap-32 mt-9">
      <button onclick="loadWordDetails(${dat.id})" class="w-3">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>
      </button>
      <button class="w-3">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64l0 384c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352 64 352c-35.3 0-64-28.7-64-64l0-64c0-35.3 28.7-64 64-64l67.8 0L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"/></svg>
      </button>
      </div>
    </div>
  </div>
</div> 
    `;
    wordContainer.append(wordCard);
   });
   hideLoader();
}
// loadWord();
loadButton();