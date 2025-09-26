document.addEventListener('DOMContentLoaded', function() {
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
        if (request.action === 'autofill') {
            autofillForm();
            sendResponse({status: 'success'});
        }
    });
});

function autofillForm() {
    const formData = {
        username: 'exampleUser',
        password: 'examplePassword',
        email: 'user@example.com'
    };

    document.getElementById('username').value = formData.username;
    document.getElementById('password').value = formData.password;
    document.getElementById('email').value = formData.email;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "startAutofill") {
        const autofillData = {
            first_name: "Budi",
            last_name: "Santoso",
            email: "",
            company_name: "mozmail",
            password: "llllllll",
            password_confirmation: "llllllll",
            dob_month: "January",
            dob_day: "1",
            dob_year: "2000",
            marketing_opt_in: true
        };

        // Helper untuk md-outlined-text-field (web component)
        function setMdOutlinedValue(id, value) {
            const el = document.getElementById(id);
            if (el && el.shadowRoot) {
                const input = el.shadowRoot.querySelector('input, textarea');
                if (input) {
                    input.value = value;
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
        }

        setMdOutlinedValue("user_first_name", autofillData.first_name);
        setMdOutlinedValue("user_last_name", autofillData.last_name);
        setMdOutlinedValue("user_email", autofillData.email);
        setMdOutlinedValue("user_company_name", autofillData.company_name);
        setMdOutlinedValue("user_password", autofillData.password);
        setMdOutlinedValue("user_password_confirmation", autofillData.password_confirmation);

        // Isi tanggal lahir
        const dobMonth = document.getElementById("dob_month");
        if (dobMonth) {
            dobMonth.value = autofillData.dob_month;
            dobMonth.dispatchEvent(new Event('change', { bubbles: true }));
        }
        setMdOutlinedValue("dob_day", autofillData.dob_day);
        setMdOutlinedValue("dob_year", autofillData.dob_year);

        // Checkbox marketing
        const marketingOptIn = document.getElementById("user_marketing_opt_in");
        if (marketingOptIn && autofillData.marketing_opt_in) {
            marketingOptIn.checked = true;
            marketingOptIn.dispatchEvent(new Event('change', { bubbles: true }));
        }

        sendResponse({status: 'success'});
    }
});