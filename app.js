let customers = JSON.parse(localStorage.getItem("customers")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

const customerForm = document.getElementById("customerForm");
const orderForm = document.getElementById("orderForm");
const customerList = document.getElementById("customerList");
const orderList = document.getElementById("orderList");
const orderCustomer = document.getElementById("orderCustomer");

function save() {
  localStorage.setItem("customers", JSON.stringify(customers));
  localStorage.setItem("orders", JSON.stringify(orders));
}

function renderCustomers() {
  customerList.innerHTML = "";
  orderCustomer.innerHTML = "";

  customers.forEach((c, i) => {
    let li = document.createElement("li");
    li.textContent = c.name + " – " + c.company;
    customerList.appendChild(li);

    let opt = document.createElement("option");
    opt.value = i;
    opt.textContent = c.name;
    orderCustomer.appendChild(opt);
  });
}

function renderOrders() {
  orderList.innerHTML = "";
  orders.forEach(o => {
    let li = document.createElement("li");
    li.textContent = o.title + " (" + o.status + ")";
    orderList.appendChild(li);
  });

  document.getElementById("openCount").textContent = orders.filter(o=>o.status==="offen").length;
  document.getElementById("progressCount").textContent = orders.filter(o=>o.status==="in_bearbeitung").length;
  document.getElementById("doneCount").textContent = orders.filter(o=>o.status==="erledigt").length;
}

customerForm.onsubmit = e => {
  e.preventDefault();
  customers.push({
    name: custName.value,
    company: custCompany.value,
    email: custEmail.value
  });
  customerForm.reset();
  save();
  renderCustomers();
};

orderForm.onsubmit = e => {
  e.preventDefault();
  orders.push({
    title: orderTitle.value,
    status: orderStatus.value
  });
  orderForm.reset();
  save();
  renderOrders();
};

renderCustomers();
renderOrders();
