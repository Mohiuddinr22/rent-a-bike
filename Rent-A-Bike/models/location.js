const form = document.querySelector("form");
const input = document.querySelector("input");
const clear = document.querySelector("#clearBtn");
const search = document.querySelector("#searchBtn");
const contents = document.querySelector("#contents");
const apiKey = 'bkoi_86afc4935bf9f8d1a21b063cfb3bfa9d11d864d2c1d25fb9e0e5d8435e6b1998';

clear.addEventListener('click', (e)=>{
    e.preventDefault();
    input.value = "";
    contents.innerHTML = "";
});

search.addEventListener('click', async (e)=>{
    try{
        e.preventDefault();
        contents.innerHTML = "";
        const searchText = input.value;
        const h2 = document.createElement('h2');
        h2.innerText = "Showing results for " + searchText;
        contents.appendChild(h2);
        const res = await axios.get(`https://barikoi.xyz/v2/api/search/autocomplete/place?api_key=${apiKey}&q=${searchText}`);
        const data = res.data.places;
        let i = 1;
        for(let d of data){
            const h3 = document.createElement('h3');
            h3.innerText = `${i}.`;
            i = i+1;
            const div = document.createElement('div');
            div.className = "details"
            const type = document.createElement('p');
            const subType = document.createElement('p');
            const address = document.createElement('p');
            const postcode = document.createElement('p');
            const area = document.createElement('p');
            const city = document.createElement('p');
            const district = document.createElement('p');
            type.innerText = `Type: ${d.pType}`;
            subType.innerText = `Sub-Type: ${d.subType}`;
            address.innerText = `Address: ${d.address}`;
            postcode.innerText = `Postcode: ${d.postCode}`;
            area.innerText = `Area: ${d.area}`;
            city.innerText = `City: ${d.city}`;
            district.innerText = `District: ${d.district}`;
            div.appendChild(h3);
            div.appendChild(type);
            div.appendChild(subType);
            div.appendChild(address);
            div.appendChild(postcode);
            div.appendChild(area);
            div.appendChild(city);
            div.appendChild(district);
            contents.appendChild(div);
        }
    }
    catch(e){
        console.log('Error' + e);
    }  
});