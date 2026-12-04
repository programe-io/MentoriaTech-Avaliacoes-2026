

<style>
* {
   margin: 0;
   padding: 0;
   box-sizing: border-box;
}


body {
   font-family: Arial, sans-serif;
   background: #fafafa;
   color: #262626;
}


header {
   height: 60px;
   background: white;
   border-bottom: 1px solid #ddd;
   position: sticky;
   top: 0;
   z-index: 10;
}


.header-content {
   max-width: 1000px;
   height: 100%;
   margin: auto;
   display: flex;
   align-items: center;
   justify-content: space-between;
   padding: 0 15px;
}


.logo {
   font-size: 25px;
   font-weight: bold;
}


.search {
   background: #efefef;
   border: none;
   padding: 10px;
   border-radius: 8px;
   width: 220px;
}


.menu {
   display: flex;
   gap: 20px;
   font-size: 26px;
}


.container {
   max-width: 1000px;
   margin: 30px auto;
   display: flex;
   justify-content: center;
   gap: 40px;
   padding: 0 15px;
}


.feed {
   width: 470px;
   max-width: 100%;
}


.stories {
   display: flex;
   gap: 15px;
   background: white;
   padding: 15px;
   overflow-x: auto;
   margin-bottom: 20px;
   border: 1px solid #ddd;
   border-radius: 8px;
}


.story {
   text-align: center;
   min-width: 65px;
   font-size: 12px;
}


.story img {
   width: 55px;
   height: 55px;
   border-radius: 50%;
   object-fit: cover;
   padding: 3px;
   border: 3px solid #d62976;
}


.post {
   background: white;
   border: 1px solid #ddd;
   border-radius: 8px;
   margin-bottom: 25px;
   overflow: hidden;
}


.post-header {
   display: flex;
   align-items: center;
   justify-content: space-between;
   padding: 12px;
}


.user {
   display: flex;
   align-items: center;
   gap: 10px;
}


.user img {
   width: 38px;
   height: 38px;
   border-radius: 50%;
   object-fit: cover;
}


.username {
   font-weight: bold;
   font-size: 14px;
}


.location {
   font-size: 12px;
   color: gray;
   margin-top: 3px;
}


.post-image {
   width: 100%;
   aspect-ratio: 1 / 1;
   object-fit: cover;
   display: block;
}


.post-content {
   padding: 12px;
}


.actions {
   display: flex;
   justify-content: space-between;
   font-size: 27px;
   margin-bottom: 12px;
}


.actions button {
   margin-right: 12px;
}


.actions button:last-child {
   margin-right: 0;
}


.like {
   color: #ed4956;
}


.likes {
   font-weight: bold;
   font-size: 14px;
   margin-bottom: 8px;
}


.description {
   font-size: 14px;
   line-height: 1.5;
}


.comments {
   color: gray;
   font-size: 13px;
   margin-top: 8px;
}


.time {
   color: gray;
   font-size: 10px;
   margin-top: 8px;
}


.comment-area {
   display: flex;
   padding: 12px;
   border-top: 1px solid #eee;
}


.comment-area input {
   flex: 1;
   border: none;
   outline: none;
}


.comment-area button {
   color: #0095f6;
   font-weight: bold;
}


.sidebar {
   width: 290px;
   padding-top: 10px;
}


.suggestion {
   display: flex;
   justify-content: space-between;
   align-items: center;
   margin: 18px 0;
}


.suggestion img {
   width: 35px;
   height: 35px;
   border-radius: 50%;
   object-fit: cover;
}


.follow {
   color: #0095f6;
   font-weight: bold;
   cursor: pointer;
}


footer {
   font-size: 11px;
   color: gray;
   margin-top: 30px;
   line-height: 1.8;
}


.mobile-menu {
   display: none;
}


@media (max-width: 768px) {
   .container {
       margin-top: 10px;
   }


   .sidebar,
   .search,
   .desktop-menu {
       display: none;
   }


   .feed {
       width: 100%;
   }


   .mobile-menu {
       display: flex;
       position: fixed;
       bottom: 0;
       left: 0;
       width: 100%;
       background: white;
       border-top: 1px solid #ddd;
       justify-content: space-around;
       padding: 12px;
       font-size: 25px;
       z-index: 20;
   }


   body {
       padding-bottom: 55px;
   }


   .post {
       border-radius: 0;
       border-left: none;
       border-right: none;
   }
}
</style>

