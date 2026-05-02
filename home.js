const userPin = 1234;
const transactionsData = [];


// Function to Get FormById : -
const getAelementById = (id) => {
  return document.getElementById(id);
};
//Function to addClassListToHiddenForms :-
const addClassListToHiddenForms = (id) => {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  getAelementById(id).style.display = "block";
};


//Function to handle button: -

const handleButtons = (id) => {
  let cardBtn = document.getElementsByClassName("card-btn");
  console.log(cardBtn);
  for (const btn of cardBtn) {
    btn.classList.remove("border-black", "border-2", "bg-[#0874f0]");
    btn.classList.add("border", "border-gray-200");
  }
  getAelementById(id).classList.remove("border", "border-gray-200");
  getAelementById(id).classList.add("border-black", "border-2", "bg-[#0874f0]");
};
// Toggle Features
getAelementById("add_money_card").addEventListener("click", () => {
  addClassListToHiddenForms("add_money_form");
  handleButtons('add_money_card')
});

getAelementById("cash_out_card").addEventListener("click", () => {
  addClassListToHiddenForms("cash_out_form");
  handleButtons('cash_out_card')
});

getAelementById("transfer_money_card").addEventListener("click", () => {
  addClassListToHiddenForms("transfer_money_form");
  handleButtons('transfer_money_card')
});
getAelementById('get_bonous_card').addEventListener('click',()=>{
  addClassListToHiddenForms('get_bonous_form')
  handleButtons('get_bonous_card')
})
getAelementById('pay_bill_card').addEventListener('click',()=>{
  addClassListToHiddenForms('pay_bill_form');
  handleButtons('pay_bill_card')
})
getAelementById('transaction_card').addEventListener('click',()=>{
  addClassListToHiddenForms('transaction_form');
  handleButtons('transaction_card')
})
// Function to getInputValue:-
const getInputValue = (id) => {
  const getInput = getAelementById(id);
  const getInputValue = getInput.value;
  const getInputValueNumber = parseInt(getInputValue);
  return getInputValueNumber;
};

//function to getInnerText :-
const getInnerText = (id) => {
  const getEle = getAelementById(id);
  const getEleText = getEle.innerText;
  const getEleTextNumber = parseInt(getEleText);
  return getEleTextNumber;
};
// Function to setInnerText
const setInnerText = (id, value) => {
  const ele = getAelementById(id);
  ele.innerText = value;
};
// Adding Money to the main balance:-

let mainBalance = getInnerText("main_balance");



getAelementById("add-money-btn").addEventListener("click", (e) => {
  e.preventDefault();
  const accountNumber = getAelementById("acc-number").value;

  const pinNumber = getInputValue("pin-number");

  const amountAddedByUser = getInputValue("added-amount-by-user");
  const selectBank = getAelementById("selected-bank").value;

  if (selectBank === "") {
    alert("Please Select Your Bank");
    return;
  } else if (accountNumber.length < 11) {
    alert("Enter a valid Account number");
    return;
  } else if (isNaN(amountAddedByUser) || amountAddedByUser < 1) {
    alert("Enter your correct amount");
    return;
  } else if (pinNumber !== userPin) {
    alert("Enter Your Correct Pin");
    return;
  }
  mainBalance = mainBalance + amountAddedByUser;

  setInnerText("main_balance", mainBalance);
  const data = {
    name: 'Add Money',
    date: new Date().toLocaleString()
  }
  transactionsData.push(data);
});

//Cash out Section :

getAelementById("cash-out-btn").addEventListener("click", (e) => {
  e.preventDefault();

  const cashOutAmount = getInputValue("cash-out-amount");
  let mainBalance = getInnerText("main_balance");
  const charge = cashOutAmount * 0.015;
  const totalAmount = cashOutAmount + charge;

  const cashOutAgent = getAelementById("agent-number").value;
  const userPin = 1234;
  const cashOutPin = getInputValue("cash-out-pin");
  if (cashOutAgent.length < 11) {
    alert("enter your valid agent number");
    return;
  } else if (isNaN(cashOutAmount) || cashOutAmount < 1) {
    alert("Enter your correct amount");
    return;
  } else if (cashOutPin !== userPin) {
    alert("enter your correct pin");
    return;
  } else if (mainBalance < totalAmount) {
    alert("Insufficent amountn to cashout");
    return;
  }

  mainBalance = mainBalance - totalAmount;

  setInnerText("main_balance", mainBalance);
  const data = {
    name: 'Cash Out',
    date: new Date().toLocaleString()
  }
  transactionsData.push(data);
});

//Show Transactions 

getAelementById('transaction_card').addEventListener('click',()=>{
 const transaction_container =  getAelementById('transaction_container');
transaction_container.innerHTML = '';

 if (transactionsData.length === 0) {
    transaction_container.innerHTML = `
      <p class="text-center text-gray-500 mt-4">
        No transaction yet
      </p>
    `;
    return;
  }
 
 for (const data of transactionsData){
  const div = document.createElement('div');
div.innerHTML = ` <div class=" p-3  bg-white rounded-lg flex justify-between items-center">
        <div class="flex gap-2 p-2 items-center">
            <div>
                <img src="/assets/wallet1.png" alt="" class="mx-auto">
            </div>
            <div>
                <h1>${data.name}</h1>
                <p>${data.date}</p>
            </div>
        </div>
        <i class="fa-solid fa-ellipsis"></i>
    </div>
 `
 transaction_container.appendChild(div)
 }
})