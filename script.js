const openCommentsBtn = document.getElementById('openCommentsBtn');
const closeCommentsBtn = document.getElementById('closeCommentsBtn');
const commentDialog = document.getElementById('commentDialog');
const commentBadge = document.getElementById('commentBadge');

const formView = document.getElementById('formView');
const submittedView = document.getElementById('submittedView');

const fieldLabelInput = document.getElementById('fieldLabelInput');
const commentTextInput = document.getElementById('commentTextInput');
const hiddenFileInput = document.getElementById('hiddenFileInput');
const fileNameDisplay = document.getElementById('fileNameDisplay');

const displayCommentText = document.getElementById('displayCommentText');
const displayFileNameText = document.getElementById('displayFileNameText');
const attachmentSection = document.getElementById('attachmentSection');

const submitSuggestionBtn = document.getElementById('submitSuggestionBtn');
const discardFormBtn = document.getElementById('discardFormBtn');
const deleteCommentBtn = document.getElementById('deleteCommentBtn');
const editCommentBtn = document.getElementById('editCommentBtn');

openCommentsBtn.addEventListener('click', function() {
    commentDialog.classList.remove('hidden');
});

closeCommentsBtn.addEventListener('click', function() {
    commentDialog.classList.add('hidden');
});

hiddenFileInput.addEventListener('change', function(event) {
    if (event.target.files.length > 0) {
        fileNameDisplay.value = event.target.files[0].name;
    }
});

submitSuggestionBtn.addEventListener('click', function() {
    const commentValue = commentTextInput.value.trim();

    if (commentValue === "") {
        alert("Please enter a comment!");
        return;
    }

    displayCommentText.textContent = commentValue;

    if (fileNameDisplay.value !== "") {
        displayFileNameText.textContent = fileNameDisplay.value;
        attachmentSection.classList.remove('hidden');
    } else {
        displayFileNameText.textContent = "File name.extension";
        attachmentSection.classList.remove('hidden');
    }

    formView.classList.add('hidden');
    submittedView.classList.remove('hidden');
    commentBadge.textContent = "2";
});

discardFormBtn.addEventListener('click', function() {
    fieldLabelInput.value = "";
    commentTextInput.value = "";
    hiddenFileInput.value = "";
    fileNameDisplay.value = "";
});

deleteCommentBtn.addEventListener('click', function() {
    fieldLabelInput.value = "";
    commentTextInput.value = "";
    hiddenFileInput.value = "";
    fileNameDisplay.value = "";
    
    submittedView.classList.add('hidden');
    formView.classList.remove('hidden');
    commentBadge.textContent = "1";
});

editCommentBtn.addEventListener('click', function() {
    submittedView.classList.add('hidden');
    formView.classList.remove('hidden');
});