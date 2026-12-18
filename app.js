    const form = document.querySelector('form');

    if (!form) {
        console.log('No form found yet.');
        return; }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        alert('BioMed CareerHub is connected successfully!');
    });
 });
