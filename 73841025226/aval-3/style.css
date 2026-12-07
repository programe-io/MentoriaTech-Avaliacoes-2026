* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #fafafa;
    color: #262626;
    font-family: Arial, Helvetica, sans-serif;
}

/* MENU LATERAL */

.sidebar {
    width: 245px;
    height: 100vh;
    position: fixed;
    left: 0;
    top: 0;
    padding: 35px 22px;
    border-right: 1px solid #dbdbdb;
    background: white;
    display: flex;
    flex-direction: column;
}

.logo {
    font-family: Georgia, serif;
    font-size: 30px;
    margin-bottom: 45px;
    font-weight: bold;
}

.sidebar nav {
    display: flex;
    flex-direction: column;
    gap: 27px;
}

.sidebar a {
    display: flex;
    align-items: center;
    gap: 17px;
    color: #262626;
    text-decoration: none;
    font-size: 16px;
    transition: 0.2s;
}

.sidebar a:hover {
    color: #888;
    transform: translateX(3px);
}

.sidebar i {
    font-size: 26px;
}

.more {
    margin-top: auto;
}

/* CONTEÚDO */

.main-content {
    margin-left: 245px;
    display: flex;
    justify-content: center;
    gap: 65px;
    padding: 35px 25px;
}

.feed {
    width: 470px;
}

/* STORIES */

.stories {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    padding: 10px 0 25px;
    margin-bottom: 15px;
}

.stories::-webkit-scrollbar {
    display: none;
}

.story {
    min-width: 65px;
    text-align: center;
    font-size: 12px;
}

.story img {
    width: 62px;
    height: 62px;
    border-radius: 50%;
    padding: 3px;
    border: 2px solid #e1306c;
    object-fit: cover;
    margin-bottom: 5px;
}

/* PUBLICAÇÕES */

.post {
    width: 100%;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid #dbdbdb;
}

.post-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
}

.post-header img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    object-fit: cover;
}

.post-header div {
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1;
    font-size: 13px;
}

.post-header small {
    color: #777;
    font-size: 11px;
}

.post-header i {
    font-size: 23px;
    cursor: pointer;
}

.post-image {
    width: 100%;
    height: 470px;
    object-fit: cover;
    border-radius: 3px;
    display: block;
}

/* BOTÕES DA PUBLICAÇÃO */

.post-actions {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
}

.post-actions div {
    display: flex;
    gap: 13px;
}

.post-actions button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 27px;
    color: #262626;
}

.post-actions button:hover {
    color: #888;
}

.like-button.liked {
    color: #ff3040;
}

.post-info {
    font-size: 13px;
    line-height: 1.8;
}

.post-info p {
    margin-top: 3px;
}

.post-info span {
    color: #888;
    cursor: pointer;
    display: block;
}

.post-info small {
    display: block;
    color: #999;
    font-size: 10px;
    margin-top: 5px;
}

/* SUGESTÕES */

.suggestions {
    width: 290px;
    padding-top: 15px;
}

.profile,
.suggestion {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 25px;
    font-size: 13px;
}

.profile img,
.suggestion img {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    object-fit: cover;
}

.profile div,
.suggestion div {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
}

.profile small,
.suggestion small {
    color: #999;
    font-size: 11px;
}

.profile a,
.suggestion a,
.suggestion-title a {
    color: #0095f6;
    font-size: 12px;
    text-decoration: none;
    font-weight: bold;
}

.suggestion-title {
    display: flex;
    justify-content: space-between;
    margin: 30px 0 20px;
    color: #888;
    font-size: 13px;
}

.suggestion-title a {
    color: #262626;
}

.suggestions footer {
    color: #c7c7c7;
    font-size: 11px;
    line-height: 1.7;
    margin-top: 35px;
}

/* RESPONSIVIDADE */

@media (max-width: 1100px) {
    .suggestions {
        display: none;
    }
}

@media (max-width: 700px) {
    .sidebar {
        width: 100%;
        height: 60px;
        top: auto;
        bottom: 0;
        padding: 0 15px;
        border-right: none;
        border-top: 1px solid #dbdbdb;
        z-index: 10;
    }

    .sidebar .logo,
    .sidebar .more {
        display: none;
    }

    .sidebar nav {
        flex-direction: row;
        justify-content: space-around;
        align-items: center;
        height: 100%;
        gap: 0;
    }

    .sidebar nav a {
        font-size: 0;
    }

    .sidebar nav i {
        font-size: 25px;
    }

    .main-content {
        margin-left: 0;
        padding: 15px 0 75px;
    }

    .feed {
        width: 100%;
        max-width: 470px;
    }

    .post-image {
        height: auto;
        max-height: 500px;
    }

    .stories {
        padding-left: 12px;
    }

    .post {
        padding-left: 10px;
        padding-right: 10px;
    }
}