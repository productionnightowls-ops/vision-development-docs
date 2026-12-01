document.querySelectorAll('.doc-panel pre > code').forEach(code => {
  const pre = code.parentElement;
  pre.classList.add('copyable-code');

  const button = document.createElement('button');
  button.className = 'copy-code-button';
  button.type = 'button';
  const label = state => {
    const isHindi = document.documentElement.lang === 'hi';
    const value = state === 'copied'
      ? (isHindi ? 'कॉपी हो गया' : 'Copied')
      : state === 'select'
        ? (isHindi ? 'कोड चुनें' : 'Select code')
        : (isHindi ? 'कोड कॉपी करें' : 'Copy');
    button.textContent = value;
    button.setAttribute('aria-label', value);
  };
  button.dataset.copyState = 'copy';
  label('copy');

  button.addEventListener('click', async () => {
    const text = code.textContent;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement('textarea');
        input.value = text;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.append(input);
        input.select();
        document.execCommand('copy');
        input.remove();
      }
      button.dataset.copyState = 'copied';
      label('copied');
      window.setTimeout(() => { button.dataset.copyState = 'copy'; label('copy'); }, 1400);
    } catch {
      button.dataset.copyState = 'select';
      label('select');
      window.setTimeout(() => { button.dataset.copyState = 'copy'; label('copy'); }, 1400);
    }
  });

  pre.append(button);
});

new MutationObserver(() => {
  document.querySelectorAll('.copy-code-button').forEach(button => {
    const isHindi = document.documentElement.lang === 'hi';
    const state = button.dataset.copyState;
    const text = state === 'copied' ? (isHindi ? 'कॉपी हो गया' : 'Copied')
      : state === 'select' ? (isHindi ? 'कोड चुनें' : 'Select code')
        : (isHindi ? 'कोड कॉपी करें' : 'Copy');
    button.textContent = text;
    button.setAttribute('aria-label', text);
  });
}).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
