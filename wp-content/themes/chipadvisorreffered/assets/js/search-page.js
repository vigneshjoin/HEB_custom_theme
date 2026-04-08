document.addEventListener('DOMContentLoaded', function () {
    const posts = document.querySelectorAll('.search-cards');
    const showMoreBtn = document.getElementById('show-more-results');
    const postCounter = document.getElementById('postCounter');
    let visibleCount = 14; // Initial number of posts to show
    const increment = 6; // Number of posts to show on each "Show More" click
    const totalPosts = posts.length;
    if(totalPosts>0){
    // Function to update the post counter message
    function updateCounter() {
        postCounter.textContent = `Showing ${visibleCount > totalPosts ? totalPosts : visibleCount} of ${totalPosts}`;
    }
    // Initially show the first 15 posts
    for (let i = 0; i < visibleCount && i < posts.length; i++) {
        posts[i].classList.add('visible');
    }
    
    updateCounter();
    // Show the "Show More" button only if there are more than 15 posts
    if (posts.length > visibleCount) {
        showMoreBtn.style.display = 'block';
    }
    // Event listener for the "Show More" button
    showMoreBtn.addEventListener('click', function () { 
        let newVisibleCount = visibleCount + increment;

        for (let i = visibleCount; i < newVisibleCount && i < posts.length; i++) {
            posts[i].classList.add('visible');
        }

        visibleCount = newVisibleCount;
        updateCounter();
        // Hide the button if all posts are visible
        if (visibleCount >= posts.length) {
            showMoreBtn.style.display = 'none';
        }
    });
    
}
});