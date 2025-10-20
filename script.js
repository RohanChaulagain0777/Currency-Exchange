

let Base_Url = 'https://latest.currency-api.pages.dev/v1/currencies'
const dropdowns = document.querySelectorAll('.dropdown select');
const btn = document.querySelector('#exchange');
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select")

for(let select of dropdowns){
        for(currcode in countryList){
                let newOption = document.createElement("option");
                newOption.innerText = currcode;
                newOption.value = currcode;
                select.append(newOption);
        }

        select.addEventListener("change", (evt) =>{
                updateFlag(evt.target);
        })
}

const updateFlag = (element) =>{
        let currcode = element.value;
        let countryCode = countryList[currcode];
        let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
        let img = element.parentElement.querySelector("img");
        img.src = newSrc
}

btn.addEventListener('click', async (evt) =>{
        let amount = document.querySelector(".amount input");
        let amtVal = amount.value;
        if(amtVal == "" || amtVal < 1){
                amtVal = 1;
                amount.value = 1;
        }

        const url = `${Base_Url}/${fromCurr.value.toLowerCase()}.json`;
        try{
                let response = await fetch(url);
                let data = await response.json();

                let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
                let converted = (amtVal * rate).toFixed(2);

                const msg = document.querySelector('#msg')
                msg.innerText = `${amtVal} ${fromCurr.value} = ${converted} ${toCurr.value}`;               
        } catch(error){
                console.log("Error Fetching Data", error);
                document.querySelector("#msg").innerText = "Error fetching exchange rate.";
    }
        
        });