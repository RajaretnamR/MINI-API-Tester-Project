document.addEventListener("DOMContentLoaded", function () {

    // HTML la iruka elements ah target panra line
    const urlInput = document.getElementById("urlInput");
    const submitUrlBtn = document.getElementById("submitUrl");
    const operationSelect = document.getElementById("operationSelect");
    const requestBtn = document.getElementById("requestBtn");
    const bodyInput = document.getElementById("bodyInput");
    const deleteIdInput = document.getElementById("deleteIdInput");
    const putIdInput = document.getElementById("putIdInput");
    const outputBox = document.getElementById("outputBox");

    // Oru empty key string create panrom
    let apiUrl = "";

    // URL submit pannumbothu nadakra function
    submitUrlBtn.addEventListener("click", function () {
        apiUrl = urlInput.value.trim();
        if (!apiUrl) {
            alert("Hey! Bro edhachu URL kudu da!??🙁");
        } else {
            alert("Hey! bro URL Save aachu da❤️");
        }
    });

    // Operation select change aana edhuku input venum nu show/hide panrom
    operationSelect.addEventListener("change", function () {
        const selected = operationSelect.value;
        bodyInput.style.display = (selected === "PUT" || selected === "POST") ? "block" : "none";
        deleteIdInput.style.display = (selected === "DELETE") ? "block" : "none";
        putIdInput.style.display = (selected === "PUT") ? "block" : "none";
    });

    // Request button click aana edhuku call panna vendi iruku nu check panrom
    requestBtn.addEventListener("click", function () {
        if (!apiUrl) {
            alert("Dei! Please enter and submit API URL first");
            return;
        }

        const method = operationSelect.value;

        switch (method) {
            case "GET":
                handleGet();
                break;
            case "POST":
                handlePost();
                break;
            case "PUT":
                handlePut();
                break;
            case "DELETE":
                handleDelete();
                break;
        }
    });


    // 🔹 GET function
    function handleGet() {
        fetch(apiUrl)
            .then(checkStatus)
            .then(data => showOutput(data)) // fixed showData ➜ showOutput
            .catch(error => showError(error));
    }

    // 🔹 POST function
    function handlePost() {
        const body = bodyInput.value;
        if (!body) {
            alert("Please enter data to POST");
            return;
        }

        fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: body
        })
            .then(checkStatus)
            .then(data => showOutput(data)) // fixed showData ➜ showOutput
            .catch(error => showError(error));
    }

    // 🔹 PUT function
    function handlePut() {
        const putId = putIdInput.value.trim();
        const body = bodyInput.value;
        if (!body || !putId) {
            alert("Please enter ID and data to update");
            return;
        }

        const putUrl = `${apiUrl}/${putId}`; // fixed space issue
        fetch(putUrl, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: body
        })
            .then(checkStatus)
            .then(data => showOutput(data)) // fixed showData ➜ showOutput
            .catch(error => showError(error));
    }

    // 🔹 DELETE function
    function handleDelete() {
        const deleteId = deleteIdInput.value.trim();
        if (!deleteId) {
            alert("Please enter ID to delete");
            return;
        }else{
            alert("deii..! Successfully Deleted da 😊")
        }

        const deleteUrl = `${apiUrl}/${deleteId}`; // fixed space issue
        fetch(deleteUrl, { method: "DELETE" })
            .then(checkStatus)
            .then(data => showOutput(data))
            .catch(error => showError(error));
    }

    // 🔹 Check status helper
    function checkStatus(response) {
        if (!response.ok) {
            return Promise.reject(`Error: ${response.status} - ${response.statusText}`);
        }else{
            return response.json();
        }
        
    }

    // 🔹 Output display function
    function showOutput(data) {
        outputBox.textContent = JSON.stringify(data, null, 4);
        outputBox.style.color = "black";
    }

    // 🔹 Error display
    function showError(error) {
        outputBox.textContent = error;
        outputBox.style.color = "red";
    }

});
