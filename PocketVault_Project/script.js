document.addEventListener('DOMContentLoaded', () => {
    // Elements for Daily Inspiration
    const apiText = document.getElementById('api-text');
    const fetchBtn = document.getElementById('fetch-btn');

    // Elements for Private Note
    const noteInput = document.getElementById('note-input');
    const saveBtn = document.getElementById('save-btn');
    const statusMsg = document.getElementById('status-msg');

    // Key to use for local storage
    const STORAGE_KEY = 'pocketVault_note';

    // 1. Initial Load: Retrieve from local storage
    const savedNote = localStorage.getItem(STORAGE_KEY);
    if (savedNote) {
        noteInput.value = savedNote;
    }

    // 2. Fetch Daily Inspiration
    fetchBtn.addEventListener('click', async () => {
        // Show loading state
        apiText.textContent = "Fetching your inspiration...";
        apiText.style.opacity = 0.5;
        
        try {
            // Using a reliable dummy JSON API to get a random todo item as "Inspiration"
            const response = await fetch('https://dummyjson.com/todos/random');
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            
            const data = await response.json();
            
            apiText.style.opacity = 1;
            // Add a small bounce animation to the text
            apiText.style.transform = 'scale(1.05)';
            setTimeout(() => apiText.style.transform = 'scale(1)', 200);
            
            // Format out the task
            apiText.textContent = data.todo ? `🎯 ${data.todo}` : "Start something wonderful today!";
        } catch (error) {
            console.error("Fetch error:", error);
            apiText.style.opacity = 1;
            apiText.textContent = "Oops! Could not fetch a task right now. Try again later.";
        }
    });

    // 3. Save Private Note
    saveBtn.addEventListener('click', () => {
        const noteContext = noteInput.value.trim();
        
        if (noteContext) {
            localStorage.setItem(STORAGE_KEY, noteContext);
            showStatus("Note saved securely! 🔒", "success");
        } else {
            // Avoid saving empty strings or clear them if you prefer
            // localStorage.removeItem(STORAGE_KEY);
            showStatus("Can't save empty notes!", "error");
        }
    });

    // Helper: Show status message and fade out after a delay
    function showStatus(message, type) {
        statusMsg.textContent = message;
        statusMsg.className = type === "success" ? "status-success" : "status-error";
        
        // Hide message after 3 seconds
        setTimeout(() => {
            statusMsg.className = "";
        }, 3000);
    }
});
