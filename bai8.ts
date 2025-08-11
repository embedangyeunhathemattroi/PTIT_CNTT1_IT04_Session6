// =======================
// Lớp Comment
// =======================
class Comment {
    public id: number;         // Mã bình luận
    public userId: number;     // Id người viết bình luận
    public content: string;    // Nội dung bình luận
    public replies: Comment[]; // Danh sách phản hồi

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }

    // Thêm phản hồi
    public addReply(reply: Comment): void {
        this.replies.push(reply);
    }
}

// =======================
// Lớp Post
// =======================
class Post {
    public id: number;          // Mã bài đăng
    public userId: number;      // Id người đăng
    public content: string;     // Nội dung bài đăng
    public likes: number[];     // Danh sách người đã thích (lưu id)
    public comments: Comment[]; // Danh sách bình luận

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }

    // Người dùng thích bài đăng
    public addLike(userId: number): void {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
        }
    }

    // Thêm bình luận
    public addComment(comment: Comment): void {
        this.comments.push(comment);
    }
}

// =======================
// Lớp User
// =======================
class User {
    public id: number;          // Id người dùng
    public posts: Post[];       // Danh sách bài đăng của người dùng
    public followers: User[];   // Danh sách người theo dõi

    constructor(id: number) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }

    // Đăng bài mới
    public createPost(postId: number, content: string): Post {
        const newPost = new Post(postId, this.id, content);
        this.posts.push(newPost);
        return newPost;
    }

    // Thêm bình luận hoặc phản hồi
    public comment(post: Post, content: string, parentComment?: Comment): void {
        const newComment = new Comment(Date.now(), this.id, content);
        if (parentComment) {
            parentComment.addReply(newComment);
        } else {
            post.addComment(newComment);
        }
    }

    // Theo dõi người khác
    public follow(user: User): void {
        if (!user.followers.includes(this)) {
            user.followers.push(this);
        }
    }

    // Thích bài viết
    public likePost(post: Post): void {
        post.addLike(this.id);
    }

    // Xem bài viết của những người mình đang theo dõi
    public viewFeed(): void {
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
