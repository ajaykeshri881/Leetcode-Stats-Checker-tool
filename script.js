async function getStats() {
    let user = document.querySelector('#username').value; 
    
    if (!user) return alert("Enter a name!");
    document.querySelector('#userTitle').innerText = "Loading...";
    
    try {
        let response = await fetch(`https://leetcode-stats-api.herokuapp.com/${user}`);
        let data = await response.json();
        if (data.status === 'error') {
            document.querySelector('#userTitle').innerText = "Not Found";
        } else {
            document.querySelector('#userTitle').innerText = user;
            document.querySelector('#total').innerText = `Total: ${data.totalSolved}`;
            document.querySelector('#easy').innerText = data.easySolved;
            document.querySelector('#medium').innerText = data.mediumSolved;
            document.querySelector('#hard').innerText = data.hardSolved;
        }
    } catch (err) {
        document.querySelector('#userTitle').innerText = "Error";
    }
}