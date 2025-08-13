const form = document.getElementById('greeting-form');
const greeting = document.getElementById('greeting');
const nameInput = document.getElementById('name');
const nameDisplay = document.getElementById('name-display');
const inputWaveContainer = document.getElementById('input-wave-container');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    nameDisplay.innerHTML = '';
    inputWaveContainer.innerHTML = '';

    if (name) {
        // Prepare wave spans over input
        nameInput.style.color = 'transparent';
        nameInput.style.caretColor = '#d63384';
        for (let i = 0; i < name.length; i++) {
            const span = document.createElement('span');
            span.textContent = name[i];
            span.className = 'wave-span';
            span.style.position = 'relative';
            inputWaveContainer.appendChild(span);
        }
        inputWaveContainer.style.display = 'flex';
        inputWaveContainer.style.gap = '2px';

        // Animate each letter moving up to nameDisplay
        let displayed = '';
        Array.from(inputWaveContainer.children).forEach((span, idx) => {
            setTimeout(() => {
                // Animate moving up
                span.style.transform = 'translateY(-40px)';
                span.style.opacity = '0';
                displayed += span.textContent;
                nameDisplay.textContent = displayed;
                // Remove letter from input value
                let arr = nameInput.value.split('');
                arr[idx] = '';
                nameInput.value = arr.join('');
            }, idx * 30);
        });

        // After animation, cleanup
        setTimeout(() => {
            nameInput.value = '';
            nameInput.style.color = '';
            inputWaveContainer.innerHTML = '';
        }, name.length * 300 + 500);

        greeting.textContent = `Hello! Welcome Greetings Serverless Web App.`;
        greeting.classList.add('show');
    } else {
        greeting.textContent = "Please enter your name.";
        greeting.classList.add('show');
    }
});

// Fetch and display view count from Lambda/DynamoDB
const viewCountElement = document.getElementById('view-count');

async function fetchViewCount() {
    try {
        const response = await fetch('ayyyo_mno_url_nowww!');
        if (response.ok) {
            const data = await response.json();
            // If Lambda returns just the number:
            viewCountElement.textContent = `Views: ${data.views ?? data}`;
        } else {
            viewCountElement.textContent = 'Views: unavailable';
        }
    } catch (error) {
        viewCountElement.textContent = 'Views: unavailable';
    }
}

// Call on page load
fetchViewCount();
