var title = document.getElementById('title');
var price = document.getElementById('price');
var taxes = document.getElementById('taxes');
var ads   = document.getElementById('ads');
var discount = document.getElementById('discount');
var count = document.getElementById('count');
var category = document.getElementById('category');
var create = document.getElementById('create');
var total = document.getElementById('total');
var deleteAll = document.getElementById('deleteAll')
var countainer ;
var mood = "create";
var tmp;
 var search =document.getElementById('search');

//console.log(title,total,taxes,ads,discount,category,count,create,price)
 
if(localStorage.getItem("myProduct")!=null)
{

   countainer =JSON.parse( localStorage.getItem('myProduct'));
    displayData(countainer);
    deleteAll.innerHTML=`<button onclick=delteAll(); > Delete All (${countainer.length})</button>`;
    
}
else
{
    countainer=[];
    deleteAll.innerHTML='';

}

// getTotal

function getTotal(){
   if(price.value !='')
   {
      var result = (Number(price.value)+Number(taxes.value)+Number(ads.value))-discount.value;
      total.innerHTML=result;
      total.style.background = '#040'; 
   }else{
           total.innerHTML="";
          total.style.background = '#a00d02';
   }
    

}

// create Product
// if(title.value !=''&&
//     price.value !=''&&
//     category.value !=''&&
//    newPro.value<1     
// )
 create.onclick=function (){
          var newPro ={
                    title :title.value,
                    price:price.value,
                    ads: ads.value,
                    taxes:taxes.value,
                    discount:discount.value,
                    total:total.innerHTML,
                    count:count.value,
                    category:category.value

          }

          if(mood ==='create'){
          
              if(newPro.count>1){
                    for(var i=0 ;i<newPro.count;i++)
                    {
                              countainer.push(newPro);
                    }
            } else
                    {
                    countainer.push(newPro);
                    }

          }else
                    {

                    countainer[tmp]=newPro;
                    mood='create';
                    create.innerHTML='create';
                    count.style.display='block';

                    }
           
          
         
         console.log(countainer);
         localStorage.setItem('myProduct' ,JSON.stringify(countainer));
         clearData();
         displayData(countainer);
 }


 // search

 
var searchMood = 'title';
function getSearchMood(id)
{

if(id=='searchTitle'){
          searchMood='title'
          
}
else
{
          searchMood ='category';
          
}
search.placeholder='search by'+searchMood;
search.focus()
search.value='';

}
function searchData(value){
   if(searchMood=='title'){
          for (var i = 0; i < countainer.length; i++) {
                    var newCartona=[];
                    if(countainer[i].title.includes(value)){

                     newCartona.push(countainer[i])
                   
                    }         
          }
                      console.log(newCartona);

          //displayData(newCartona);
          
   }
   else{

   }
}


//clear Inputs

function clearData(){
          title.value = '';
          price.value = '';
          ads.value = '';
          taxes.value='';
          discount.value='';
          total.innerHTML ='';
          count.value='';
          category.value='';

}

//read Data

function displayData(productList){
  getTotal();
var cartona = ``;
for(var i =0 ; i<productList.length ; i++){
          cartona+=
          `
           <tr>
                    <td>${i}</td>
                    <td>${productList[i].title}</td>
                    <td>${productList[i].price}</td>
                    <td>${productList[i].taxes}</td>
                    <td>${productList[i].ads}</td>
                    <td>${productList[i].discount}</td>
                    <td>${productList[i].total}</td>
                    <td>${productList[i].category}</td>
                    <td><button onclick=(updateData(${i})) id="update">update</button> </td>
                    <td><button onclick=(deletePro(${i})) id="delete">delete</button> </td>

          </tr>
          
          `
}

document.getElementById('tbody').innerHTML=cartona;


}

// delete data

function deletePro(i){
  
   countainer.splice(i,1);
   localStorage.myProduct= JSON.stringify(countainer); 
   displayData(countainer);

}
// delteAll
function delteAll(){

localStorage.clear();
countainer.splice(0);
displayData(countainer);

}

// update 
function updateData(i){ 
          title.value = countainer[i].title;
          price.value = countainer[i].price;
          taxes.value = countainer[i].taxes;
          ads.value = countainer[i].ads;
          discount.value = countainer[i].discount;
          getTotal();
          count.style.display='none';
          category.value = countainer[i].category;
          create.innerHTML ='Update';
          mood='update';
          tmp=i;
          scroll({
                    top:0,
                    behavior:'smooth',

          })


          
}



// async function getNews(category) {
      
//       var response= await fetch(`https://api.weatherapi.com/v1/current.json?key=13d1315fbdf74d5d880153108220206&q=${category}&aqi=no`);
//        var finalResult =await response.json();
//        console.log( category,finalResult.current.condition)
// }
// // fetch
// (async function(){

//           await getNews('Cairo');
//           await getNews('London');
          

//           endNews();
// })()

// function endNews()
// {
//           console.log('halasna');
// }
// function getTechnology() {
// return new Promise(function(callback){
//           var myhttp = new XMLHttpRequest();
// myhttp.open('GET',`https://newsapi.org/v2/top-headlines?country=us&category=technology&apiKey=7c3639d1ccde4dc3a79015726adc8967`);
// myhttp.send();
// var trendingMovies = [];

// myhttp.addEventListener('readystatechange',function () {
//          if(myhttp.readyState==4 &&myhttp.status==200){
//           trendingMovies= JSON.parse(myhttp.response).articles;
//           console.log( 'technology',trendingMovies);
//           callback();
//          } 
          
// })

// });

          
// }
// function getSports() {
//  return new Promise(function(callback){
//           var myhttp = new XMLHttpRequest();
// myhttp.open('GET',`https://newsapi.org/v2/top-headlines?country=us&category=sports&apiKey=7c3639d1ccde4dc3a79015726adc8967`);
// myhttp.send();
// var trendingMovies = [];

// myhttp.addEventListener('readystatechange',function () {
//          if(myhttp.readyState==4 &&myhttp.status==200){
//           trendingMovies= JSON.parse(myhttp.response).articles;
//           console.log( 'sports',trendingMovies);
//           callback();
//          } 
          
// })
     
// });
     
// }
// function getGeneral() {
// return new Promise(function(callback){
// var myhttp = new XMLHttpRequest();
// myhttp.open('GET',`https://newsapi.org/v2/top-headlines?country=us&category=general&apiKey=7c3639d1ccde4dc3a79015726adc8967`);
// myhttp.send();
// var trendingMovies = [];

// myhttp.addEventListener('readystatechange',function () {
//          if(myhttp.readyState==4 &&myhttp.status==200){
//           trendingMovies= JSON.parse(myhttp.response).articles;
//           console.log( 'general',trendingMovies);
//           callback();
//          } 
          
// })
// });

          
// }
// function endNews(){
//           console.log("halasssna")
// }


//promise
// getBusiness()
// .then(function(){return getSports()})
// .then(function(){return getGeneral()})
// .then(function(){return getTechnology()})
// .then(function(){endNews()});

//getBusiness();
//getGeneral();
//getSports();
//getTechnology();
//endNews();

//callbacks
// getBusiness(function () {
//    getGeneral(function () {
//      getSports(function () {
//        getTechnology(function () {
//            endNews();
//           });
                   
// })
//           })
          
// })

// async , await

// ( async function(){
// await getBusiness();
// await getGeneral();
// await getSports();
// await getTechnology();
// endNews()


// })();
