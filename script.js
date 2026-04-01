var currentLevel = "";
var correctWord = "";
var score = 0;
var username = "";

function startGame() {

    var input = document.getElementById("username").value.trim();
    var error = document.getElementById("errorMsg");

    var valid = /^[A-Za-z0-9_]+$/;

    if (input === "") {
        error.innerHTML = "Username is required.";
        return;
    }

    if (!valid.test(input)) {
        error.innerHTML = "Only letters, numbers, and underscores are allowed.";
        return;
    }

    username = input;
    error.innerHTML = "";

    document.getElementById("home").classList.add("hidden");
    document.getElementById("menu").classList.remove("hidden");
}

function startLevel(level) {

    currentLevel = level;

    document.getElementById("menu").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");

    var title = document.getElementById("levelTitle");
    var story = document.getElementById("storyText");

    var pic1 = document.getElementById("pic1");
    var pic2 = document.getElementById("pic2");
    var pic3 = document.getElementById("pic3");
    var pic4 = document.getElementById("pic4");

    if (level == "easy") {
        title.innerHTML = "Easy - The Three Little Pigs";
        story.innerHTML =
            "The three little pigs built houses. One used straw, one used sticks, and one used ______.";
        correctWord = "bricks";

        pic1.src = "images/easy1.jpg";
        pic2.src = "images/easy2.jpg";
        pic3.src = "images/easy3.jpg";
        pic4.src = "images/easy4.jpg";
    }

    if (level == "medium") {
        title.innerHTML = "Medium - Hansel and Gretel";
        story.innerHTML =
            "Hansel and Gretel found a house made of ______ in the forest.";
        correctWord = "candy";

        pic1.src = "images/medium1.jpg";
        pic2.src = "images/medium2.jpg";
        pic3.src = "images/medium3.jpg";
        pic4.src = "images/medium4.jpg";
    }

    if (level == "hard") {
        title.innerHTML = "Hard - Goldilocks";
        story.innerHTML =
            "Goldilocks entered the house of the three ______.";
        correctWord = "bears";

        pic1.src = "images/hard1.jpg";
        pic2.src = "images/hard2.jpg";
        pic3.src = "images/hard3.jpg";
        pic4.src = "images/hard4.jpg";
    }

    document.getElementById("message").innerHTML = "";
    document.getElementById("userAnswer").value = "";
    document.getElementById("nextBtn").classList.add("hidden");
}

function checkAnswer() {

    var input = document.getElementById("userAnswer").value.toLowerCase().trim();
    var message = document.getElementById("message");

    if (input === "") {
        message.innerHTML = "Please enter an answer.";
        message.style.color = "orange";
        return;
    }

    if (input == correctWord) {

        score += 10;
        document.getElementById("topBar").innerHTML = "Score: " + score;

        message.innerHTML = "Correct! Good job, " + username + " 🎉";
        message.style.color = "green";

        var nextBtn = document.getElementById("nextBtn");

        if (currentLevel == "easy") {
            document.getElementById("mediumBtn").disabled = false;
            document.getElementById("mediumBtn").classList.remove("locked");
            nextBtn.classList.remove("hidden");
        }
        else if (currentLevel == "medium") {
            document.getElementById("hardBtn").disabled = false;
            document.getElementById("hardBtn").classList.remove("locked");
            nextBtn.classList.remove("hidden");
        }
        else {
            nextBtn.classList.add("hidden");
            message.innerHTML += "<br>🎉 You finished all levels!";
        }

    } else {
        message.innerHTML = "Wrong answer. Try again.";
        message.style.color = "red";
    }
}

function nextLevel() {
    if (currentLevel == "easy") {
        startLevel("medium");
    }
    else if (currentLevel == "medium") {
        startLevel("hard");
    }
}

function goBack() {
    document.getElementById("game").classList.add("hidden");
    document.getElementById("menu").classList.remove("hidden");
}