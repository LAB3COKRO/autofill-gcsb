const autofillData = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    address: "123 Main St, Anytown, USA"
};

function autofillForm() {
    document.getElementById('name').value = autofillData.name;
    document.getElementById('email').value = autofillData.email;
    document.getElementById('phone').value = autofillData.phone;
    document.getElementById('address').value = autofillData.address;
}

document.addEventListener('DOMContentLoaded', autofillForm);