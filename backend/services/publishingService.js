const Post = require("../models/Post");
const Calendar = require("../models/Calendar");

const addCalendarDetails = async (posts) => {
    if (posts.length === 0) return posts;
    const postIds = posts.map((post) => String(post._id));
    const calendarEntries = await Calendar.find({ postId: { $in: postIds } })
        .select("postId scheduledDate scheduledTime status")
        .lean();
    const calendarByPostId = new Map(calendarEntries.map((entry) => [String(entry.postId), entry]));

    return posts.map((post) => {
        const data = post.toObject();
        const calendar = calendarByPostId.get(String(post._id));
        return calendar
            ? {
                ...data,
                scheduledDate: calendar.scheduledDate,
                scheduledTime: calendar.scheduledTime,
                calendarStatus: calendar.status
            }
            : data;
    });
};

// Get all posts for the publishing management views.
const getPublishingPostsService = async () => {
    const posts = await Post.find().populate("channelId", "channelName");
    return addCalendarDetails(posts);
};

// Publish Post Service
const publishPostService = async (postId) => {
    const post = await Post.findById(postId);

    if (!post) {
        throw new Error("Post Not Found");
    }

    post.postStatus = "Published";
    post.publishedAt = new Date();

    await post.save();

    return post.populate("channelId", "channelName");
};

// Get Published Posts
const getPublishedPostsService = async () => {
    const posts = await Post.find({
        postStatus: "Published"
    }).populate("channelId", "channelName");

    return posts;
};

// Get Scheduled Posts
const getScheduledPostsService = async () => {
    const posts = await Post.find({
        postStatus: "Scheduled"
    }).populate("channelId", "channelName");

    return addCalendarDetails(posts);
};

// Export Services
module.exports = {
    getPublishingPostsService,
    publishPostService,
    getPublishedPostsService,
    getScheduledPostsService
};
