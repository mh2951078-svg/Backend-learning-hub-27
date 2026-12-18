/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice(){
   console.log("Rice starting...")
   for(let y=0;y<100000000;y++){

   }
   return console.log("Rice Done!")
}



// Non-blocking version
function cookRiceAsync(){
   console.log("Rice starting...")
   for(let y=0;y<100000000;y++){

   }
   return console.log("Rice Done!")
}
// cookRice()
// console.log("Am Farouk yells at the next customer")
// setTimeout(cookRiceAsync,2000)
// console.log("Am Farouk yells at the next customer")

//Because the function is running asynchronous because of setTimeout,therefore the code after this function will not wait for it to finish.


// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------
function orderRice(callback:(message:string)=>void){
   console.log("Calling the rice supplier...");
   setTimeout(()=>{callback("Rice delivered!");},1000)
}
orderRice((message) => {
  console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");





// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------
const koshariOrder=new Promise((resolve,reject)=>{
   setTimeout(()=>resolve("Order ready!"),2000)

})
.then((value)=>console.log(value))
.catch((error)=>console.log(error))

const sauceOrder=new Promise((resolve,reject)=>{
   setTimeout(()=>reject("We're out of da2a!"),0)
})
.then((value)=>console.log(value))
.catch((error)=>console.log(error))




// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------
function getRice():Promise<string>{
   return new Promise((resolve,reject)=>{
   setTimeout(()=>resolve("Rice ready"))
})}
function getChickPeas(rice:string):Promise<string>{
   return new Promise((resolve,reject)=>{
   setTimeout(()=>resolve("Chickpeas ready, rice was: " + rice))
})}
function getSauce(chickpeas:string):Promise<string>{
   return new Promise((resolve,reject)=>{
   setTimeout(()=>resolve("Sauce added, previous: " + chickpeas))
})}
// getRice()
// .then((rice)=>getChickPeas(rice))
// .then((chickpeas)=>getSauce(chickpeas))
// .then((result)=>console.log(result))
// .catch((error)=>console.log(error))




// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------
async function makeKoshari(){
   try{
      const rice = await getRice();
      const chickpeas= await getChickPeas(rice);
      const result= await getSauce(chickpeas);
      console.log(result)
   } catch(error){
      console.log(error);
   }
}
makeKoshari()
