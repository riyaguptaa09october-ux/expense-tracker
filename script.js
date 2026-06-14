let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense(){

    const name =
    document.getElementById("expenseName").value;

    const amount =
    document.getElementById("expenseAmount").value;

    if(name === "" || amount === ""){
        alert("Fill all fields");
        return;
    }

    const expense = {
        id: Date.now(),
        name,
        amount: Number(amount)
    };

    expenses.push(expense);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    document.getElementById("expenseName").value="";
    document.getElementById("expenseAmount").value="";

    displayExpenses();
}

function displayExpenses(){

    const expenseList =
    document.getElementById("expenseList");

    expenseList.innerHTML="";

    let total = 0;

    expenses.forEach(expense=>{

        total += expense.amount;

        expenseList.innerHTML += `
        <div class="expense">
            <h3>${expense.name}</h3>
            <p>₹${expense.amount}</p>
            <button onclick="deleteExpense(${expense.id})">
            Delete
            </button>
        </div>
        `;
    });

    document.getElementById("total").innerText =
    total;
}

function deleteExpense(id){

    expenses =
    expenses.filter(expense=>expense.id!==id);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();
}

displayExpenses();