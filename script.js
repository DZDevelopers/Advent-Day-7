const firebaseConfig = {
  apiKey: "AIzaSyCEWcJBjrKBMGYCi6ybYklFKsmjvzxo1n0",
  authDomain: "mytree-1e484.firebaseapp.com",
  databaseURL: "https://mytree-1e484-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "mytree-1e484",
  storageBucket: "mytree-1e484.firebasestorage.app",
  messagingSenderId: "603681880938",
  appId: "1:603681880938:web:7477b44355c7da58d48313"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

// HTML elements
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

// Variables
let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

// Display a gift on the tree
function showGift(gift) {
    const image = document.createElement("img");

    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

// Load saved gifts and listen for new ones
notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

// Start placing a gift
hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

// Stop placing a gift
function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

// Choose where to place a gift
tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();

    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

// Send a gift to Firebase
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const picture = form.querySelector("input[name='gift']:checked").value;

    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });

    messageInput.value = "";
    writeBox.close();
});

// Close the writing pop-up
formCancel.addEventListener("click", function () {
    writeBox.close();
});

// Close the reading pop-up
closeButton.addEventListener("click", function () {
    readBox.close();
});