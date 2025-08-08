// let Url = "http://universities.hipolabs.com/search?name=";
// let btn = document.querySelector("button");
// let inp = document.querySelector("input");
// let ul = document.querySelector("ul");

// btn.addEventListener("click",async()=>{
//     let country = document.querySelector("input").value;
//     let res = await getCollegeNames(country);
//     let Arr = res.data; 
//     show(Arr);
// })

// function show(Arr){
//     ul.innerText = "";
//     for(arr of Arr){
//         console.log(arr.name);
//         let li = document.createElement("li");
//         li.innerText = arr.name;
//         ul.appendChild(li);
//     }
// }

// async function getCollegeNames(country){
//     let res = await axios.get(Url+country);
//     return res;
// }



// <-------------2nd Try------------->


let btn = document.querySelector("button");
let inp = document.querySelector("input");
let Url = "http://universities.hipolabs.com/search?name=";
let ul = document.querySelector("ul");

btn.addEventListener("click",async()=>{
    let country =  inp.value;
    let res = await getNames(country);
    let collgeNamesArray = res.data;
    show(collgeNamesArray);
})

function show(cna){
    ul.innerText = "";
    for(collegeNames of cna){
        let li = document.createElement("li");
        li.innerText = collegeNames.name;
        ul.append(li);
        console.log(collegeNames)
    }
}
async function getNames(country){
    try{
        let res = await axios.get(Url+country)
        return res;
    }
    catch(e){
        return console.log("Error :  ",e);
    }
}


// state-province = 


// <----------------3rd statesOnly------------------>


// let btn = document.querySelector("button");
// let inp = document.querySelector("input");
// let Url = "http://universities.hipolabs.com/search?name=india";
// let ul = document.querySelector("ul");
// let country =  inp.value;


// btn.addEventListener("click",async()=>{
//     let res = await getNames();
//     console.log(res.data);
//     let collgeNamesArray = res.data;
    
//     let state = collgeNamesArray[0]["state-province"];
//     // let  = res.data.state-province;
//     show(state);
// })

// function show(state){
//     ul.innerText = "";
//     // let state = collegeNames.state-province;
//     for(collegeNames of state){

      
//             let li = document.createElement("li");
//             li.innerText = collegeNames.name;
//             ul.append(li);
//             console.log(collegeNames);
//     }
// }
// async function getNames(country){
//     try{
//         let res = await axios.get(Url)
//         return res;
//     }
//     catch(e){
//         return console.log("Error :  ",e);
//     }
// }



// let btn = document.querySelector("button");
// let inp = document.querySelector("input");
// let Url = "http://universities.hipolabs.com/search?name=";
// let ul = document.querySelector("ul");

// btn.addEventListener("click", async () => {
//     let country = inp.value.trim();
//     if (!country) return alert("Please enter a country name");

//     let res = await getNames(country);
//     let collgeNamesArray = res.data;

//     showStates(collgeNamesArray);
// });

// function showStates(colleges) {
//     ul.innerText = ""; // Clear old results

//     for (let college of colleges) {
//         let state = college["state-province"] || "No state info"; // handle null
//         let li = document.createElement("li");
//         li.innerText = state;
//         ul.append(li);
//     }
// }

// async function getNames(country) {
//     try {
//         let res = await axios.get(Url + country);
//         return res;
//     } catch (e) {
//         console.log("Error: ", e);
//     }
// }


// let btn = document.querySelector("button");
// let inp = document.querySelector("input");
// let Url = "http://universities.hipolabs.com/search?country=India";
// let ul = document.querySelector("ul");

// btn.addEventListener("click", async () => {
//     let stateSearch = inp.value.trim().toLowerCase();
//     if (!stateSearch) return alert("Please enter a state name");

//     let res = await getNames();
//     let collegesArray = res.data;

//     // Filter colleges by state-province
//     let filtered = collegesArray.filter(college => {
//         if (college["state-province"]) {
//             return college["state-province"].toLowerCase().includes(stateSearch);
//         }
//         return false;
//     });

//     show(filtered);
// });

// function show(colleges) {
//     ul.innerText = ""; // Clear old results

//     if (colleges.length === 0) {
//         ul.innerHTML = "<li>No colleges found for this state.</li>";
//         return;
//     }

//     for (let college of colleges) {
//         let li = document.createElement("li");
//         li.innerText = `${college.name} — ${college["state-province"]}`;
//         ul.append(li);
//     } 
// }

// async function getNames() {
//     try {
//         let res = await axios.get(Url);
//         return res;
//     } catch (e) {
//         console.log("Error: ", e);
//     }
// }
