/************ For Download btn PDF of product pages *********/
document.querySelectorAll('.download-btn').forEach(link => {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                window.open(this.href, '_blank_' + Math.random().toString(36).substr(2, 9));
            });
});