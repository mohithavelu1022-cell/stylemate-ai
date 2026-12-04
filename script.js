
document.addEventListener("DOMContentLoaded", function () {

    // ---------- AI STYLE CONCIERGE ----------

    const chatInput = document.getElementById("chat-input");
    const sendChat = document.getElementById("send-chat");
    const chatMessages = document.getElementById("chat-messages");

    function getFashionReply(message) {
        const text = message.toLowerCase();

        if (text.includes("college")) {
            return "For college, try a comfortable kurti with straight pants, or a classic top with jeans. Add simple accessories and comfortable footwear! ♡";
        }

        if (text.includes("party")) {
            return "For a party, try a stylish dress, a statement top with trousers, or a chic skirt. Add elegant jewellery to complete your look! ✨";
        }

        if (text.includes("office") || text.includes("work")) {
            return "For a polished office look, try a tailored shirt with trousers, a simple kurti or a structured dress. Neutral colours always look elegant!";
        }

        if (text.includes("colour") || text.includes("color")) {
            return "Try pink with white, lavender with grey, beige with brown, or black with blush pink. These combinations create a balanced and elegant look!";
        }

        if (text.includes("black")) {
            return "Black is a timeless colour! Pair it with white, beige, silver or blush pink for a stylish combination.";
        }

        if (text.includes("white")) {
            return "White goes beautifully with almost everything. Try blue denim, pastel pink, lavender or beige for a fresh look.";
        }

        if (text.includes("jeans") || text.includes("casual")) {
            return "For a casual look, pair your favourite jeans with a fitted top, sneakers and a small handbag. Simple styling can look amazing!";
        }

        if (text.includes("traditional") || text.includes("wedding")) {
            return "Try an elegant saree, anarkali or kurta set. Complement the outfit with matching earrings and simple bangles.";
        }

        if (text.includes("accessor") || text.includes("jewel")) {
            return "Choose accessories according to your outfit. Minimal earrings, a delicate necklace and a matching handbag can complete your look.";
        }

        if (text.includes("thank")) {
            return "You're always welcome! Happy styling! ♡";
        }

        return "Let's make your style unique! Try combining your favourite colours, comfortable clothing and accessories. Tell me your occasion or preferred outfit for more specific suggestions. ♡";
    }

    function sendMessage() {
        const message = chatInput.value.trim();

        if (message === "") {
            return;
        }

        const userBubble = document.createElement("div");
        userBubble.className = "user-message";
        userBubble.textContent = message;
        chatMessages.appendChild(userBubble);

        const reply = getFashionReply(message);

        const botBubble = document.createElement("div");
        botBubble.className = "bot-message";
        botBubble.textContent = reply;
        chatMessages.appendChild(botBubble);

        chatInput.value = "";
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendChat.addEventListener("click", sendMessage);

    chatInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });


    // ---------- OUTFIT CREATOR ----------

    const topSelect = document.getElementById("top");
    const bottomSelect = document.getElementById("bottom");
    const occasionSelect = document.getElementById("occasion");
    const outfitResult = document.getElementById("outfit-result");

    let latestOutfit = "";

    document.getElementById("create-outfit").addEventListener("click", function () {

        const top = topSelect.value;
        const bottom = bottomSelect.value;
        const occasion = occasionSelect.value;

        if (!top || !bottom) {
            outfitResult.textContent = "Please select both a top and a bottom to create your outfit.";
            return;
        }

        latestOutfit = "Top: " + top +
            " | Bottom: " + bottom +
            " | Occasion: " + occasion;

        outfitResult.innerHTML =
            "<strong>✧ Your StyleMate Look</strong><br><br>" +
            "Top: " + top + "<br>" +
            "Bottom: " + bottom + "<br>" +
            "Occasion: " + occasion +
            "<br><br>Complete your look with matching accessories and comfortable footwear. ♡";
    });

    document.getElementById("save-outfit").addEventListener("click", function () {

        if (!latestOutfit) {
            alert("Please create an outfit first!");
            return;
        }

        let looks = JSON.parse(localStorage.getItem("stylemateLooks")) || [];

        looks.push(latestOutfit);

        localStorage.setItem("stylemateLooks", JSON.stringify(looks));

        displayLookbook();

        alert("Your outfit has been saved to My Lookbook! ♡");
    });


    // ---------- DIGITAL CLOSET ----------

    const closetList = document.getElementById("closet-list");

    function displayCloset() {

        const wardrobe = JSON.parse(localStorage.getItem("stylemateWardrobe")) || [];

        closetList.innerHTML = "";

        if (wardrobe.length === 0) {
            closetList.textContent = "Your digital closet is empty. Add your first clothing item!";
            return;
        }

        wardrobe.forEach(function (item, index) {

            const card = document.createElement("div");
            card.className = "closet-item";

            const details = document.createElement("span");
            details.textContent = item.name + " | " + item.category + " | " + item.colour;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {

                let items = JSON.parse(localStorage.getItem("stylemateWardrobe")) || [];

                items.splice(index, 1);

                localStorage.setItem("stylemateWardrobe", JSON.stringify(items));

                displayCloset();
            });

            card.appendChild(details);
            card.appendChild(removeButton);

            closetList.appendChild(card);
        });
    }

    document.getElementById("add-item").addEventListener("click", function () {

        const category = document.getElementById("category").value;
        const name = document.getElementById("item-name").value.trim();
        const colour = document.getElementById("item-colour").value.trim();

        if (!name || !colour) {
            alert("Please enter the clothing name and colour.");
            return;
        }

        let wardrobe = JSON.parse(localStorage.getItem("stylemateWardrobe")) || [];

        wardrobe.push({
            category: category,
            name: name,
            colour: colour
        });

        localStorage.setItem("stylemateWardrobe", JSON.stringify(wardrobe));

        document.getElementById("item-name").value = "";
        document.getElementById("item-colour").value = "";

        displayCloset();

        alert("Item added to your Digital Closet! ♡");
    });


    // ---------- COLOUR MATCHER ----------

    const colourCombinations = {
        Pink: "White, beige, grey and lavender",
        Black: "White, blush pink, silver and beige",
        White: "Blue, lavender, pink and brown",
        Blue: "White, beige, grey and soft pink",
        Lavender: "White, grey, pastel pink and navy",
        Green: "Beige, cream, brown and white",
        Beige: "White, brown, black and olive green",
        Red: "Black, white, beige and navy"
    };

    document.getElementById("match-colour").addEventListener("click", function () {

        const colour = document.getElementById("main-colour").value;

        document.getElementById("colour-result").innerHTML =
            "<strong>Your Colour Story ✨</strong><br><br>" +
            "Selected colour: " + colour +
            "<br>Beautiful combinations: " + colourCombinations[colour] +
            "<br><br>Experiment with these shades to create your own signature style!";
    });


    // ---------- LOOKBOOK ----------

    const lookbookList = document.getElementById("lookbook-list");

    function displayLookbook() {

        const looks = JSON.parse(localStorage.getItem("stylemateLooks")) || [];

        lookbookList.innerHTML = "";

        if (looks.length === 0) {
            lookbookList.textContent = "No saved looks yet. Create an outfit and save it here! ♡";
            return;
        }

        looks.forEach(function (look, index) {

            const card = document.createElement("div");
            card.className = "lookbook-item";

            const details = document.createElement("span");
            details.textContent = look;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {

                let savedLooks = JSON.parse(localStorage.getItem("stylemateLooks")) || [];

                savedLooks.splice(index, 1);

                localStorage.setItem("stylemateLooks", JSON.stringify(savedLooks));

                displayLookbook();
            });

            card.appendChild(details);
            card.appendChild(removeButton);

            lookbookList.appendChild(card);
        });
    }


    // ---------- OCCASION STUDIO ----------

    const occasionSuggestions = {
        College: "Try a comfortable kurti with straight pants, or a casual top with jeans. Finish with simple earrings and sneakers.",
        Office: "Choose a formal shirt with tailored trousers or a sophisticated kurti set. Keep accessories minimal.",
        "Birthday Party": "Try a stylish dress, a chic skirt with a statement top, or a coordinated outfit with elegant jewellery.",
        Wedding: "A beautiful saree, anarkali or embroidered ethnic set with matching jewellery makes a lovely occasion look.",
        "Casual Outing": "Choose jeans with a cute top, comfortable footwear and a crossbody bag.",
        "Festive Celebration": "Try a colourful ethnic outfit with statement earrings, bangles and matching footwear."
    };

    document.getElementById("suggest-occasion").addEventListener("click", function () {

        const occasion = document.getElementById("occasion-choice").value;

        document.getElementById("occasion-result").innerHTML =
            "<strong>Your Occasion Look ✨</strong><br><br>" +
            occasionSuggestions[occasion];
    });


    // ---------- INITIALISE THE WEBSITE ----------

    displayCloset();
    displayLookbook();

});
