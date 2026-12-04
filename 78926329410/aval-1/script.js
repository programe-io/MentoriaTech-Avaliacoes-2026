const followButton = document.getElementById("seguir");
const followersCount = document.getElementById("seguidores");
const posts = document.querySelectorAll(".post");

if (followButton && followersCount) {
    let isFollowing = false;
    let followers = Number(followersCount.textContent.replace(/\D/g, ""));

    followButton.addEventListener("click", () => {
        isFollowing = !isFollowing;
        followers += isFollowing ? 1 : -1;

        followButton.textContent = isFollowing ? "Seguindo" : "Seguir";
        followButton.classList.toggle("is-following", isFollowing);
        followButton.setAttribute("aria-pressed", String(isFollowing));
        followersCount.textContent = followers.toLocaleString("pt-BR");
    });
}

posts.forEach((post) => {
    post.addEventListener("click", () => {
        const isLiked = post.classList.toggle("is-liked");
        post.setAttribute("aria-pressed", String(isLiked));
    });
});