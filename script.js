const outputBox = document.getElementById('outputBox');
        const dateInput = document.getElementById('dateInput');
        const currentTimeDisplay = document.getElementById('currentTimeDisplay');

        // Initialize Current Date Box on page load
        currentTimeDisplay.innerText = new Date().toString();

        // Helper Function to print to Output Box
        function printOutput(htmlStr) {
            outputBox.innerHTML = htmlStr;
        }

        // Clear Output Box
        function clearOutput() {
            outputBox.innerHTML = "";
        }

        // Clear Input Box
        function clearInput() {
            dateInput.value = "";
        }

        // Button 1: Get Name of Today
        function getNameOfToday() {
            const today = new Date();
            const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            printOutput(`Today is: <strong>${days[today.getDay()]}</strong>`);
        }

        // Button 2: Calculate Days Passed since I born
        function calcDaysPassed() {
            if(!dateInput.value) {
                printOutput("<span class='text-danger'>Please select your birthdate in the Input box first.</span>");
                return;
            }
            const dob = new Date(dateInput.value);
            const today = new Date();
            const diffTime = Math.abs(today - dob);
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            printOutput(`<strong>${diffDays}</strong> days have passed since you were born.`);
        }

        // Button 3: When is your next Birthday?
        function nextBirthday() {
            if(!dateInput.value) {
                printOutput("<span class='text-danger'>Please select your birthdate in the Input box first.</span>");
                return;
            }
            const dob = new Date(dateInput.value);
            const today = new Date();
            
            let nextBday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
            
            // If birthday has already passed this year, add 1 to the year
            if(today > nextBday) {
                nextBday.setFullYear(today.getFullYear() + 1);
            }

            const diffTime = Math.abs(nextBday - today);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            printOutput(`Your next birthday is in <strong>${diffDays}</strong> days!`);
        }

        // Button 4: Greet User
        function greetUser() {
            const hour = new Date().getHours();
            let greeting = "Good Evening!";
            if(hour < 12) greeting = "Good Morning!";
            else if(hour < 18) greeting = "Good Afternoon!";
            
            printOutput(`<strong>${greeting}</strong> Welcome to the Date & Time Assignment.`);
        }

        // Button 5: Tell Time 1 (Standard Locale String)
        function tellTime1() {
            const time = new Date().toLocaleTimeString();
            printOutput(`Time 1 (Locale): <strong>${time}</strong>`);
        }

        // Button 6: Tell Time 2 (Hours & Minutes)
        function tellTime2() {
            const now = new Date();
            let hours = now.getHours();
            let minutes = now.getMinutes();
            let ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12; // the hour '0' should be '12'
            minutes = minutes < 10 ? '0' + minutes : minutes;
            
            printOutput(`Time 2 (HH:MM AM/PM): <strong>${hours}:${minutes} ${ampm}</strong>`);
        }

        // Button 7: Tell Time 3 (Milliseconds since Epoch)
        function tellTime3() {
            const time = new Date().getTime();
            printOutput(`Time 3 (Milliseconds since Jan 1, 1970): <strong>${time}</strong>`);
        }

        // Button 8: Calculate Tax (Demonstrating passing data to functions)
        function calculateTax() {
            let price = parseFloat(prompt("Enter the base price:"));
            let taxRate = parseFloat(prompt("Enter the tax rate percentage (e.g. 15 for 15%):"));
            
            if(isNaN(price) || isNaN(taxRate)) {
                printOutput("<span class='text-danger'>Invalid input. Please enter numbers only.</span>");
                return;
            }
            
            let taxAmount = price * (taxRate / 100);
            printOutput(`Base Price: $${price.toFixed(2)}<br>Tax Rate: ${taxRate}%<br><strong>Calculated Tax: $${taxAmount.toFixed(2)}</strong>`);
        }

        // Button 9: Calculate Total
        function calculateTotal() {
            let price = parseFloat(prompt("Enter the base price:"));
            let taxRate = parseFloat(prompt("Enter the tax rate percentage:"));
            
            if(isNaN(price) || isNaN(taxRate)) {
                printOutput("<span class='text-danger'>Invalid input. Please enter numbers only.</span>");
                return;
            }
            
            let taxAmount = price * (taxRate / 100);
            let total = price + taxAmount;
            
            printOutput(`
                Base Price: $${price.toFixed(2)}<br>
                Tax Amount: $${taxAmount.toFixed(2)}<br>
                <hr style="margin: 5px 0; border-color: #b2c5b7;">
                <strong>Total Price: $${total.toFixed(2)}</strong>
            `);
        }