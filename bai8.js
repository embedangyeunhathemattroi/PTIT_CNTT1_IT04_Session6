// =======================
// Lớp Comment
// =======================
class Comment {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }
    // Thêm phản hồi
    addReply(reply) {
        this.replies.push(reply);
    }
}
// =======================
// Lớp Post
// =======================
class Post {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }
    // Người dùng thích bài đăng
    addLike(userId) {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
        }
    }
    // Thêm bình luận
    addComment(comment) {
        this.comments.push(comment);
    }
}
// =======================
// Lớp User
// =======================
class User {
    constructor(id) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }
    // Đăng bài mới
    createPost(postId, content) {
        const newPost = new Post(postId, this.id, content);
        this.posts.push(newPost);
        return newPost;
    }
    // Thêm bình luận hoặc phản hồi
    comment(post, content, parentComment) {
        const newComment = new Comment(Date.now(), this.id, content);
        if (parentComment) {
            parentComment.addReply(newComment);
        }
        else {
            post.addComment(newComment);
        }
    }
    // Theo dõi người khác
    follow(user) {
        if (!user.followers.includes(this)) {
            user.followers.push(this);
        }
    }
    // Thích bài viết
    likePost(post) {
        post.addLike(this.id);
    }
    // Xem bài viết của những người mình đang theo dõi
    viewFeed() {
        console.log(`📢 Feed của User ${this.id}:`);
        this.followers.forEach((followedUser) => {
            followedUser.posts.forEach((post) => {
                console.log(`Post #${post.id} từ User ${followedUser.id}: ${post.content}`);
            });
        });
    }
}
// =======================
// Demo Chạy Thử
// =======================
// Tạo người dùng
const userA = new User(1);
const userB = new User(2);
// A theo dõi B
userA.follow(userB);
// B đăng bài
const postB = userB.createPost(101, "Hôm nay trời đẹp quá!");
// A like bài của B
userA.likePost(postB);
// A comment bài của B
userA.comment(postB, "Đúng rồi! Mát mẻ dễ chịu!");
// A xem feed (sẽ thấy bài của B)
userA.viewFeed();
