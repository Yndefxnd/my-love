const contentLetter = document.querySelector('.main__content__letter');
const openModal = document.querySelector('.main__content__letter-button');
const closeModal = document.querySelector('.main__content__letter-close');

openModal.addEventListener('click', (e) => {
    e.preventDefault();
    contentLetter.classList.add('show');
});

closeModal.addEventListener('click', () => {
    contentLetter.classList.remove('show');
});

const secretItems = document.querySelectorAll('.main__secrets-item');

secretItems.forEach(item => {
    const openBtn = item.querySelector('.main__secrets-button--open');
    const closeBtn = item.querySelector('.main__secrets-button--close');
    const message = item.querySelector('.main__secrets-message');

    openBtn.addEventListener('click', () => {
        message.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        message.style.display = 'none';
    });
});

const loveQuestionButton = document.querySelector('.main__love-question-btn--yes')
const loveText = document.querySelector('.main__love-question-text');
loveQuestionButton.addEventListener('click', () => {
    loveText.style.display = 'block';
})
