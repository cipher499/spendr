(function () {
    const trigger = document.getElementById('btn-how-it-works');
    const overlay = document.getElementById('video-modal');
    const closeBtn = document.getElementById('modal-close');
    const frame   = document.getElementById('video-frame');

    function openModal() {
        frame.src = frame.dataset.src;
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        closeBtn.focus();
    }

    function closeModal() {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        // Clearing src stops the video immediately without a page reload
        frame.src = '';
    }

    trigger.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
    });

    closeBtn.addEventListener('click', closeModal);

    // Click on the dark backdrop (but not the modal box itself) closes it
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal();
    });

    // Esc key closes the modal
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
            closeModal();
        }
    });
}());
