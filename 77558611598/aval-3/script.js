
document.querySelectorAll('.like').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');

    const post = button.closest('.post');
    const likes = post.querySelector('.likes');

    let count = Number(likes.dataset.count || 1248);

    if (button.classList.contains('active')) {
      count++;
      button.textContent = '♥';
    } else {
      count--;
      button.textContent = '♡';
    }

    likes.dataset.count = count;
    likes.textContent = count.toLocaleString('pt-BR') + ' curtidas';
  });
});

document.querySelectorAll('.post-content input').forEach(input => {
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && input.value.trim()) {
      const comment = document.createElement('p');
      comment.textContent = input.value;
      input.parentElement.insertBefore(comment, input);
      input.value = '';
    }
  });
});
