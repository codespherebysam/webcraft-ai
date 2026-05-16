let currentUser = null;
let currentCredits = 0;

let generatedHTML = '';
let currentTab = 'code';

const PRESETS = {
    landing: 'Create a modern SaaS landing page',
    portfolio: 'Create a modern developer portfolio website',
    dashboard: 'Create an analytics dashboard',
    blog: 'Create a blog website'
};

function setPreset(type) {
    document.getElementById('promptInput').value = PRESETS[type];
}

function showToast(msg) {

    const t = document.getElementById('toast');

    t.textContent = msg;

    t.classList.add('show');

    setTimeout(() => {
        t.classList.remove('show');
    }, 2500);
}

function showError(msg) {

    const e = document.getElementById('errorMsg');

    e.textContent = msg;

    e.classList.add('show');
}

function switchTab(tab) {

    currentTab = tab;

    document
        .querySelectorAll('.tab')
        .forEach(t => {
            t.classList.remove('active');
        });

    document
        .querySelectorAll('.panel, .split-panel')
        .forEach(p => {
            p.classList.remove('active');
        });

    document
        .getElementById('tab-' + tab)
        .classList.add('active');

    document
        .getElementById('panel-' + tab)
        .classList.add('active');
}

function renderCode(html) {

    const lines = html.split('\n');

    document.getElementById('lineNumbers').innerHTML =
        lines.map((_, i) => {
            return `<div class="line-num">${i + 1}</div>`;
        }).join('');

    document.getElementById('splitLineNumbers').innerHTML =
        lines.map((_, i) => {
            return `<div class="line-num">${i + 1}</div>`;
        }).join('');

    document.getElementById('codeDisplay').textContent = html;
    document.getElementById('splitCodeDisplay').textContent = html;

    document.getElementById('codeContent').style.display = 'flex';
    document.getElementById('splitCodeContent').style.display = 'flex';

    document.getElementById('emptyState').style.display = 'none';
}

function updatePreviews(html) {

    ['previewFrame', 'splitPreviewFrame']
        .forEach(id => {

            const frame = document.getElementById(id);

            const doc =
                frame.contentDocument ||
                frame.contentWindow.document;

            doc.open();
            doc.write(html);
            doc.close();
        });
}

function copyCode() {

    navigator.clipboard.writeText(generatedHTML);

    showToast('Code copied');
}

function downloadHTML() {

    const blob = new Blob(
        [generatedHTML],
        { type: 'text/html' }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;

    a.download = 'website.html';

    a.click();
}
function showLoader(){
    document
    .getElementById('loaderOverlay')
    .classList.add('show');
}

function hideLoader(){
    document
    .getElementById('loaderOverlay')
    .classList.remove('show');
}

async function generateWebsite() {

    if (window.currentCredits <= 0) {
        showToast('No Credits Left');
        return;
    }

    const isLoggedIn =
        document.getElementById('loginBtn').dataset.logged;

    if (isLoggedIn !== 'true') {
        showToast('Please Login First');
        return;
    }

    const prompt =
        document.getElementById('promptInput').value.trim();

    if (!prompt) {
        showToast('Enter prompt');
        return;
    }

    const btn =
        document.getElementById('generateBtn');

    btn.disabled = true;
    showLoader();

    try {

        const response = await fetch(
            'http://localhost:3000/generate',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    prompt: prompt
                })
            }
        );

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message || data.error);
        }

        let html = '';

        if (
            data &&
            data.choices &&
            data.choices[0]
        ) {
            html =
                data.choices[0]
                .message.content || '';
        }

        html = html
            .replace(/```html/g, '')
            .replace(/```/g, '')
            .trim();

        if (!html) {
            throw new Error('No code received');
        }

        generatedHTML = html;

        renderCode(html);

        updatePreviews(html);

        switchTab('split');

        showToast('Website generated');

        await window.updateCredits();

    } catch (err) {

        console.error(err);

        showError(err.message);

    } finally {

        btn.disabled = false;

        hideLoader();
    }
}
function toggleAttachMenu() {

    document
        .getElementById('attachMenu')
        .classList.toggle('show');
}

function pickImage() {

    document
        .getElementById('imageInput')
        .click();
}

function pickDoc() {

    document
        .getElementById('docInput')
        .click();
}

function pickCode() {

    showToast('Code upload coming soon');
}


// CTRL + ENTER

document
    .getElementById('promptInput')
    .addEventListener('keydown', (e) => {

        if (
            e.ctrlKey &&
            e.key === 'Enter'
        ) {
            generateWebsite();
        }
    });