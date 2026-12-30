**----------->Pages:**



1\. Common Pages (All Users)

&#x09;

\- Login

\- Registration

\- Forgot Password

\- Reset Password

\- Profile

\- Change Password



2\. Admin Module:



\- Admin Dashboard

\- User List

\- Add User

\- Edit User

\- View User Details

\- Manage Roles

\- Channel List

\- Add Channel

\- Edit Channel

\- View Channel Details

\- Post Calendar

\- Publish Management

\- Scheduled Posts

\- Published Posts

\- Failed Posts

\- Publishing History

\- Manage Clients

\- Activity Logs

\- System Settings

\- Profile



3\. Content Creator / Designer Module:



\- Creator Dashboard

\- Create Post

\- My Posts

\- Edit Post

\- View Post Details

\- Drafts

\- Upload Media

\- Media Library

\- Submit for Approval

\- Post Calendar

\- Post Status

\- View Feedback

\- Profile



4\. Manager Module:



\- Manager Dashboard

\- Pending Posts

\- View Post Details

\- Approve Post

\- Reject Post

\- Request Changes

\- Approved Posts

\- Rejected Posts

\- Calendar

\- Manage Assignments

\- Team Activities

\- Profile



5\. Client / Customer Module:



\- Client Dashboard

\- My Assigned Posts

\- View Post Details

\- Review Posts

\- Request Changes

\- Give Feedback

\- Approval History

\- Post Calendar

\- Scheduled Posts

\- Profile



**----------->Sample data:**



1.Users Collection – Sample Data:



\[

&#x20; {

&#x20;   "\_id": "USR001",

&#x20;   "name": "Rahul Patel",

&#x20;   "email": "rahul@gmail.com",

&#x20;   "password": "hashed\_password\_123",

&#x20;   "mobileNumber": "9876543210",

&#x20;   "role": "Admin",

&#x20;   "profileImage": "uploads/rahul.jpg",

&#x20;   "status": "Active",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "USR002",

&#x20;   "name": "Priya Shah",

&#x20;   "email": "priya@gmail.com",

&#x20;   "password": "hashed\_password\_456",

&#x20;   "mobileNumber": "9876543211",

&#x20;   "role": "Creator",

&#x20;   "profileImage": "uploads/priya.jpg",

&#x20;   "status": "Active",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "USR003",

&#x20;   "name": "Amit Mehta",

&#x20;   "email": "amit@gmail.com",

&#x20;   "password": "hashed\_password\_789",

&#x20;   "mobileNumber": "9876543212",

&#x20;   "role": "Manager",

&#x20;   "profileImage": "uploads/amit.jpg",

&#x20;   "status": "Active",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "USR004",

&#x20;   "name": "Neha Joshi",

&#x20;   "email": "neha@gmail.com",

&#x20;   "password": "hashed\_password\_101",

&#x20;   "mobileNumber": "9876543213",

&#x20;   "role": "Client",

&#x20;   "profileImage": "uploads/neha.jpg",

&#x20;   "status": "Inactive",

&#x20;   "createdDate": "2026-12-25"

&#x20; }

]



2.Channel collections

\[

&#x20; {

&#x20;   "\_id": "CH001",

&#x20;   "channelName": "Instagram",

&#x20;   "channelType": "Social Media",

&#x20;   "channelURL": "https://www.instagram.com/",

&#x20;   "channelLogo": "uploads/instagram.png",

&#x20;   "description": "Platform for sharing photos, videos and reels.",

&#x20;   "createdBy": "USR001",

&#x20;   "status": "Active"

&#x20; },

&#x20; {

&#x20;   "\_id": "CH002",

&#x20;   "channelName": "Facebook",

&#x20;   "channelType": "Social Media",

&#x20;   "channelURL": "https://www.facebook.com/",

&#x20;   "channelLogo": "uploads/facebook.png",

&#x20;   "description": "Platform for sharing posts, images, videos and updates.",

&#x20;   "createdBy": "USR001",

&#x20;   "status": "Active"

&#x20; },

&#x20; {

&#x20;   "\_id": "CH003",

&#x20;   "channelName": "LinkedIn",

&#x20;   "channelType": "Professional Networking",

&#x20;   "channelURL": "https://www.linkedin.com/",

&#x20;   "channelLogo": "uploads/linkedin.png",

&#x20;   "description": "Professional platform for business and career updates.",

&#x20;   "createdBy": "USR001",

&#x20;   "status": "Active"

&#x20; },

&#x20; {

&#x20;   "\_id": "CH004",

&#x20;   "channelName": "YouTube",

&#x20;   "channelType": "Video Sharing",

&#x20;   "channelURL": "https://www.youtube.com/",

&#x20;   "channelLogo": "uploads/youtube.png",

&#x20;   "description": "Platform for uploading and sharing videos and shorts.",

&#x20;   "createdBy": "USR001",

&#x20;   "status": "Active"

&#x20; },

&#x20; {

&#x20;   "\_id": "CH005",

&#x20;   "channelName": "X (Twitter)",

&#x20;   "channelType": "Microblogging",

&#x20;   "channelURL": "https://x.com/",

&#x20;   "channelLogo": "uploads/x.png",

&#x20;   "description": "Platform for sharing short posts, news and updates.",

&#x20;   "createdBy": "USR001",

&#x20;   "status": "Inactive"

&#x20; }

]



3\. Clients Collection

\[

&#x20; {

&#x20;   "\_id": "CL001",

&#x20;   "clientName": "Aarav Patel",

&#x20;   "email": "aarav@gmail.com",

&#x20;   "mobileNumber": "9876543210",

&#x20;   "companyName": "Patel Fashion Store",

&#x20;   "address": "Ahmedabad, Gujarat, India",

&#x20;   "status": "Active"

&#x20; },

&#x20; {

&#x20;   "\_id": "CL002",

&#x20;   "clientName": "Priya Shah",

&#x20;   "email": "priya@gmail.com",

&#x20;   "mobileNumber": "9876543211",

&#x20;   "companyName": "Shah Food Products",

&#x20;   "address": "Rajkot, Gujarat, India",

&#x20;   "status": "Active"

&#x20; },

&#x20; {

&#x20;   "\_id": "CL003",

&#x20;   "clientName": "Rohan Mehta",

&#x20;   "email": "rohan@gmail.com",

&#x20;   "mobileNumber": "9876543212",

&#x20;   "companyName": "Mehta Electronics",

&#x20;   "address": "Surat, Gujarat, India",

&#x20;   "status": "Active"

&#x20; },

&#x20; {

&#x20;   "\_id": "CL004",

&#x20;   "clientName": "Neha Joshi",

&#x20;   "email": "neha@gmail.com",

&#x20;   "mobileNumber": "9876543213",

&#x20;   "companyName": "Joshi Beauty Studio",

&#x20;   "address": "Vadodara, Gujarat, India",

&#x20;   "status": "Inactive"

&#x20; },

&#x20; {

&#x20;   "\_id": "CL005",

&#x20;   "clientName": "Karan Desai",

&#x20;   "email": "karan@gmail.com",

&#x20;   "mobileNumber": "9876543214",

&#x20;   "companyName": "Desai Digital Solutions",

&#x20;   "address": "Gandhinagar, Gujarat, India",

&#x20;   "status": "Active"

&#x20; }

]



4\. Media Collection

\[

&#x20; {

&#x20;   "\_id": "MED001",

&#x20;   "fileName": "summer\_sale.jpg",

&#x20;   "fileType": "Image",

&#x20;   "fileURL": "uploads/media/summer\_sale.jpg",

&#x20;   "uploadedBy": "USR002",

&#x20;   "uploadedDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "MED002",

&#x20;   "fileName": "product\_launch.png",

&#x20;   "fileType": "Image",

&#x20;   "fileURL": "uploads/media/product\_launch.png",

&#x20;   "uploadedBy": "USR002",

&#x20;   "uploadedDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "MED003",

&#x20;   "fileName": "new\_product\_video.mp4",

&#x20;   "fileType": "Video",

&#x20;   "fileURL": "uploads/media/new\_product\_video.mp4",

&#x20;   "uploadedBy": "USR002",

&#x20;   "uploadedDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "MED004",

&#x20;   "fileName": "company\_logo.png",

&#x20;   "fileType": "Image",

&#x20;   "fileURL": "uploads/media/company\_logo.png",

&#x20;   "uploadedBy": "USR001",

&#x20;   "uploadedDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "MED005",

&#x20;   "fileName": "festival\_offer.jpg",

&#x20;   "fileType": "Image",

&#x20;   "fileURL": "uploads/media/festival\_offer.jpg",

&#x20;   "uploadedBy": "USR002",

&#x20;   "uploadedDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "MED006",

&#x20;   "fileName": "brand\_promotion.mp4",

&#x20;   "fileType": "Video",

&#x20;   "fileURL": "uploads/media/brand\_promotion.mp4",

&#x20;   "uploadedBy": "USR002",

&#x20;   "uploadedDate": "2026-12-25"

&#x20; }

]



5\. Posts Collection

\[

&#x20; {

&#x20;   "\_id": "POST001",

&#x20;   "postTitle": "Summer Sale 2026",

&#x20;   "caption": "Get amazing discounts on our summer collection. Shop now!",

&#x20;   "mediaId": "MED001",

&#x20;   "channelId": "CH001",

&#x20;   "createdBy": "USR002",

&#x20;   "postCategory": "Promotional",

&#x20;   "postStatus": "Pending Approval",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "POST002",

&#x20;   "postTitle": "New Product Launch",

&#x20;   "caption": "Introducing our latest products. Explore our new collection today!",

&#x20;   "mediaId": "MED002",

&#x20;   "channelId": "CH002",

&#x20;   "createdBy": "USR002",

&#x20;   "postCategory": "Product Promotion",

&#x20;   "postStatus": "Approved",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "POST003",

&#x20;   "postTitle": "Brand Introduction",

&#x20;   "caption": "Know more about our brand, our journey and our services.",

&#x20;   "mediaId": "MED004",

&#x20;   "channelId": "CH003",

&#x20;   "createdBy": "USR002",

&#x20;   "postCategory": "Informational",

&#x20;   "postStatus": "Published",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "POST004",

&#x20;   "postTitle": "Festival Special Offer",

&#x20;   "caption": "Celebrate the festival with exciting special offers!",

&#x20;   "mediaId": "MED005",

&#x20;   "channelId": "CH001",

&#x20;   "createdBy": "USR002",

&#x20;   "postCategory": "Festival",

&#x20;   "postStatus": "Scheduled",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "POST005",

&#x20;   "postTitle": "Company Promotional Video",

&#x20;   "caption": "Watch our latest brand promotion video.",

&#x20;   "mediaId": "MED006",

&#x20;   "channelId": "CH004",

&#x20;   "createdBy": "USR002",

&#x20;   "postCategory": "Video Promotion",

&#x20;   "postStatus": "Rejected",

&#x20;   "createdDate": "2026-12-25"

&#x20; }

]



6\. Comments Collection

\[

&#x20; {

&#x20;   "\_id": "COM001",

&#x20;   "postId": "POST001",

&#x20;   "userId": "USR003",

&#x20;   "commentText": "The post looks good. Approved for publishing.",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "COM002",

&#x20;   "postId": "POST002",

&#x20;   "userId": "USR003",

&#x20;   "commentText": "Please add more product details in the caption.",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "COM003",

&#x20;   "postId": "POST003",

&#x20;   "userId": "USR004",

&#x20;   "commentText": "The design looks attractive. I like this post.",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "COM004",

&#x20;   "postId": "POST004",

&#x20;   "userId": "USR003",

&#x20;   "commentText": "Please change the image before submitting again.",

&#x20;   "createdDate": "2026-12-25"

&#x20; },

&#x20; {

&#x20;   "\_id": "COM005",

&#x20;   "postId": "POST005",

&#x20;   "userId": "USR004",

&#x20;   "commentText": "Please make the video more informative.",

&#x20;   "createdDate": "2026-12-25"

&#x20; }

]



7\. Calendars Collection

\[

&#x20; {

&#x20;   "\_id": "CAL001",

&#x20;   "postId": "POST001",

&#x20;   "channelId": "CH001",

&#x20;   "scheduledDate": "2026-12-26",

&#x20;   "scheduledTime": "10:00 AM",

&#x20;   "status": "Scheduled"

&#x20; },

&#x20; {

&#x20;   "\_id": "CAL002",

&#x20;   "postId": "POST002",

&#x20;   "channelId": "CH002",

&#x20;   "scheduledDate": "2026-12-27",

&#x20;   "scheduledTime": "12:30 PM",

&#x20;   "status": "Scheduled"

&#x20; },

&#x20; {

&#x20;   "\_id": "CAL003",

&#x20;   "postId": "POST003",

&#x20;   "channelId": "CH003",

&#x20;   "scheduledDate": "2026-12-28",

&#x20;   "scheduledTime": "03:00 PM",

&#x20;   "status": "Published"

&#x20; },

&#x20; {

&#x20;   "\_id": "CAL004",

&#x20;   "postId": "POST004",

&#x20;   "channelId": "CH001",

&#x20;   "scheduledDate": "2026-12-29",

&#x20;   "scheduledTime": "06:00 PM",

&#x20;   "status": "Scheduled"

&#x20; },

&#x20; {

&#x20;   "\_id": "CAL005",

&#x20;   "postId": "POST005",

&#x20;   "channelId": "CH004",

&#x20;   "scheduledDate": "2026-12-30",

&#x20;   "scheduledTime": "11:00 AM",

&#x20;   "status": "Failed"

&#x20; }

]



8\. ActivityLogs Collection

\[

&#x20; {

&#x20;   "\_id": "ACT001",

&#x20;   "userId": "USR001",

&#x20;   "activityType": "User Created",

&#x20;   "description": "Admin created a new user account.",

&#x20;   "activityDate": "2026-12-20T09:30:00"

&#x20; },

&#x20; {

&#x20;   "\_id": "ACT002",

&#x20;   "userId": "USR002",

&#x20;   "activityType": "Post Created",

&#x20;   "description": "Content Creator created a new post titled Summer Sale 2026.",

&#x20;   "activityDate": "2026-12-20T10:15:00"

&#x20; },

&#x20; {

&#x20;   "\_id": "ACT003",

&#x20;   "userId": "USR003",

&#x20;   "activityType": "Post Approved",

&#x20;   "description": "Manager approved the post New Product Launch.",

&#x20;   "activityDate": "2026-12-21T11:00:00"

&#x20; },

&#x20; {

&#x20;   "\_id": "ACT004",

&#x20;   "userId": "USR001",

&#x20;   "activityType": "Channel Added",

&#x20;   "description": "Admin added a new Instagram channel.",

&#x20;   "activityDate": "2026-12-21T12:30:00"

&#x20; },

&#x20; {

&#x20;   "\_id": "ACT005",

&#x20;   "userId": "USR002",

&#x20;   "activityType": "Media Uploaded",

&#x20;   "description": "Content Creator uploaded a new promotional image.",

&#x20;   "activityDate": "2026-12-22T14:00:00"

&#x20; },

&#x20; {

&#x20;   "\_id": "ACT006",

&#x20;   "userId": "USR003",

&#x20;   "activityType": "Post Rejected",

&#x20;   "description": "Manager rejected the post Company Promotional Video.",

&#x20;   "activityDate": "2026-12-22T15:30:00"

&#x20; },

&#x20; {

&#x20;   "\_id": "ACT007",

&#x20;   "userId": "USR004",

&#x20;   "activityType": "Feedback Added",

&#x20;   "description": "Client added feedback to a submitted post.",

&#x20;   "activityDate": "2026-12-23T10:45:00"

&#x20; }

]





**----------->Role-wise module distribution:**



social media management system - Role-wise module distribution (MERN Stack)

My project will have 4 roles:

1)Admin: all client, all user manage and final publish, manage channel

2)Content creator/Designer: image , video upload  , caption ,create post

3)Manager: Post check, approve ,reject

4)Client/customer: view own post, approve and change





1\. Role-wise Module Distribution

Module / Functionality		Admin	Creator	Manager	Client

Dashboard			✓	✓	✓	✓

Login / Logout			✓	✓	✓	✓

Manage Profile			✓	✓	✓	✓

Change Password			✓	✓	✓	✓

View All Users			✓	—	—	—

Add User			✓	—	—	—

Edit User			✓	—	—	—

Delete User			✓	—	—	—

View All Clients		✓	—	—	—

Add Client			✓	—	—	—

Edit Client			✓	—	—	—

Delete Client			✓	—	—	—

Manage Channels			✓	—	—	—

Add Social Media Channel	✓	—	—	—

Edit Social Media Channel	✓	—	—	—

Create Post			-	✓	—	—

Upload Image / Video		-	✓	—	—

Add Caption			-	✓	—	—

Edit Post			-	✓\*	—	—

Delete Post			-	✓\*	—	—

View All Posts			✓	✓	✓	—

View Own Posts			-	-	-	✓

Submit Post for Approval	-	✓	✓	—

View Pending Posts		-	✓\*	✓	—

Approve Post (Manager)		—	—	✓	—

Reject Post (Manager)		—	—	✓	—

Request Changes			-	—	✓	✓

Client Post Approval		—	—	—	✓

Give Feedback			-	—	✓	✓

View Approval History		-	✓	✓	✓

Manage Assignments		-	—	✓	—

Schedule Posts			✓	—	—	—

Publish Posts			✓	—	—	—

View Published Posts		✓	✓	✓	✓

View Failed Posts		✓	✓\*	—	—

View Activity Logs		✓	—	—	—

Manage Notifications		✓	—	—	—

✓ = Permission available · — = No permission · \* = Only own draft or returned posts.



**----------->Frontend page structure**



post-planner/

│

├── public/

│   ├── images/

│   ├── icons/

│   ├── logo.png

│   └── favicon.ico

│

├── src/

│   │

│   ├── assets/

│   │   ├── images/

│   │   ├── icons/

│   │   └── styles/

│   │       ├── global.css

│   │       ├── variables.css

│   │       └── responsive.css

│   │

│   ├── components/

│   │   ├── common/

│   │   │   ├── Header.jsx

│   │   │   ├── Footer.jsx

│   │   │   ├── Navbar.jsx

│   │   │   ├── Sidebar.jsx

│   │   │   ├── SearchBar.jsx

│   │   │   ├── DataTable.jsx

│   │   │   ├── Pagination.jsx

│   │   │   ├── Modal.jsx

│   │   │   ├── Loader.jsx

│   │   │   ├── NotificationBell.jsx

│   │   │   └── Calendar.jsx

│   │   │

│   │   └── forms/

│   │       ├── UserForm.jsx

│   │       ├── ClientForm.jsx

│   │       ├── ChannelForm.jsx

│   │       ├── PostForm.jsx

│   │       └── FeedbackForm.jsx

│   │

│   ├── layouts/

│   │   ├── AuthLayout.jsx

│   │   ├── AdminLayout.jsx

│   │   ├── CreatorLayout.jsx

│   │   ├── ManagerLayout.jsx

│   │   └── ClientLayout.jsx

│   │

│   ├── pages/

│   │   │

│   │   ├── common/

│   │   │   ├── Login.jsx

│   │   │   ├── Registration.jsx

│   │   │   ├── ForgotPassword.jsx

│   │   │   ├── ResetPassword.jsx

│   │   │   ├── Profile.jsx

│   │   │   └── ChangePassword.jsx

│   │   │

│   │   ├── admin/

│   │   │   ├── AdminDashboard.jsx

│   │   │   │

│   │   │   ├── userManagement/

│   │   │   │   ├── UserList.jsx

│   │   │   │   ├── AddUser.jsx

│   │   │   │   ├── EditUser.jsx

│   │   │   │   └── ViewUserDetails.jsx

│   │   │   │

│   │   │   ├── channelManagement/

│   │   │   │   ├── ChannelList.jsx

│   │   │   │   ├── AddChannel.jsx

│   │   │   │   ├── EditChannel.jsx

│   │   │   │   └── ViewChannelDetails.jsx

│   │   │   │

│   │   │   ├── calendarManagement/

│   │   │   │   └── PostCalendar.jsx

│   │   │   │

│   │   │   ├── publishManagement/

│   │   │   │   ├── PublishManagement.jsx

│   │   │   │   ├── ScheduledPosts.jsx

│   │   │   │   ├── PublishedPosts.jsx

│   │   │   │   ├── FailedPosts.jsx

│   │   │   │   └── PublishingHistory.jsx

│   │   │   │

│   │   │   ├── clientManagement/

│   │   │   │   └── ManageClients.jsx

│   │   │   │

│   │   │   ├── activityLogs/

│   │   │   │   └── ActivityLogs.jsx

│   │   │   │

│   │   │   └── settings/

│   │   │       └── SystemSettings.jsx

│   │   │

│   │   ├── creator/

│   │   │   ├── CreatorDashboard.jsx

│   │   │   │

│   │   │   ├── postManagement/

│   │   │   │   ├── CreatePost.jsx

│   │   │   │   ├── MyPosts.jsx

│   │   │   │   ├── EditPost.jsx

│   │   │   │   ├── ViewPostDetails.jsx

│   │   │   │   └── Drafts.jsx

│   │   │   │

│   │   │   ├── mediaManagement/

│   │   │   │   ├── UploadMedia.jsx

│   │   │   │   └── MediaLibrary.jsx

│   │   │   │

│   │   │   ├── approvalManagement/

│   │   │   │   ├── SubmitForApproval.jsx

│   │   │   │   ├── PostStatus.jsx

│   │   │   │   └── ViewFeedback.jsx

│   │   │   │

│   │   │   └── calendarManagement/

│   │   │       └── PostCalendar.jsx

│   │   │

│   │   ├── manager/

│   │   │   ├── ManagerDashboard.jsx

│   │   │   │

│   │   │   ├── postReview/

│   │   │   │   ├── PendingPosts.jsx

│   │   │   │   ├── ViewPostDetails.jsx

│   │   │   │   ├── ApprovedPosts.jsx

│   │   │   │   └── RejectedPosts.jsx

│   │   │   │

│   │   │   ├── approvalManagement/

│   │   │   │   ├── ApprovePost.jsx

│   │   │   │   ├── RejectPost.jsx

│   │   │   │   └── RequestChanges.jsx

│   │   │   │

│   │   │   ├── publishManagement/

│   │   │   │   ├── PublishManagement.jsx

│   │   │   │   ├── ScheduledPosts.jsx

│   │   │   │   ├── PublishedPosts.jsx

│   │   │   │   ├── FailedPosts.jsx

│   │   │   │   └── PublishingHistory.jsx

│   │   │   │

│   │   │   ├── calendarManagement/

│   │   │   │   └── Calendar.jsx

│   │   │   │

│   │   │   ├── assignmentManagement/

│   │   │   │   └── ManageAssignments.jsx

│   │   │   │

│   │   │   └── teamManagement/

│   │   │       └── TeamActivities.jsx

│   │   │

│   │   └── client/

│   │       ├── ClientDashboard.jsx

│   │       │

│   │       ├── postManagement/

│   │       │   ├── MyAssignedPosts.jsx

│   │       │   └── ViewPostDetails.jsx

│   │       │

│   │       ├── reviewManagement/

│   │       │   ├── ReviewPosts.jsx

│   │       │   ├── RequestChanges.jsx

│   │       │   └── ApprovalHistory.jsx

│   │       │

│   │       ├── feedbackManagement/

│   │       │   └── GiveFeedback.jsx

│   │       │

│   │       └── calendarManagement/

│   │           ├── PostCalendar.jsx

│   │           └── ScheduledPosts.jsx

│   ├── context/

│   │   ├── AuthContext.jsx

│   │   └── NotificationContext.jsx

│   │

│   │

│   ├── utils/

│   │   ├── constants.js

│   │   ├── helpers.js

│   │   └── validators.js

│   │

│   ├── App.jsx

│   ├── main.jsx

│   └── index.css

│

├── package.json

└── vite.config.js



**----------->Backend page structure**





post-planner/

│

├── frontend/

│   └── (Your existing React frontend)

│

└── backend/

&#x20;   │

&#x20;   ├── config/

&#x20;   │   ├── db.js

&#x20;   │

&#x20;   ├── controllers/

&#x20;   │   ├── authController.js

&#x20;   │   ├── userController.js

&#x20;   │   ├── clientController.js

&#x20;   │   ├── channelController.js

&#x20;   │   ├── mediaController.js

&#x20;   │   ├── postController.js

&#x20;   │   ├── commentController.js

&#x20;   │   ├── approvalController.js

&#x20;   │   ├── calendarController.js

&#x20;   │   ├── publishingController.js

&#x20;   │   ├── feedbackController.js

&#x20;   │   ├── assignmentController.js

&#x20;   │   ├── notificationController.js

&#x20;   │   ├── activityLogController.js

&#x20;   │   └── dashboardController.js

&#x20;   │

&#x20;   ├── models/

&#x20;   │   ├── User.js

&#x20;   │   ├── Client.js

&#x20;   │   ├── Channel.js

&#x20;   │   ├── Media.js

&#x20;   │   ├── Post.js

&#x20;   │   ├── Comment.js

&#x20;   │   ├── Calendar.js

&#x20;   │   ├── ActivityLog.js

&#x20;   │

&#x20;   ├── routes/

&#x20;   │   ├── authRoutes.js

&#x20;   │   ├── userRoutes.js

&#x20;   │   ├── clientRoutes.js

&#x20;   │   ├── channelRoutes.js

&#x20;   │   ├── mediaRoutes.js

&#x20;   │   ├── postRoutes.js

&#x20;   │   ├── commentRoutes.js

&#x20;   │   ├── approvalRoutes.js

&#x20;   │   ├── calendarRoutes.js

&#x20;   │   ├── publishingRoutes.js

&#x20;   │   ├── feedbackRoutes.js

&#x20;   │   ├── assignmentRoutes.js

&#x20;   │   ├── notificationRoutes.js

&#x20;   │   ├── activityLogRoutes.js

&#x20;   │   └── dashboardRoutes.js

&#x20;   │

&#x20;   ├── middleware/

&#x20;   │   ├── authMiddleware.js

&#x20;   │   ├── roleMiddleware.js

&#x20;   │   ├── uploadMiddleware.js

&#x20;   │   ├── validationMiddleware.js

&#x20;   │   └── errorMiddleware.js

&#x20;   │

&#x20;   ├── services/

&#x20;   │   ├── authService.js

&#x20;   │   ├── postService.js

&#x20;   │   ├── approvalService.js

&#x20;   │   ├── calendarService.js

&#x20;   │   ├── publishingService.js

&#x20;   │   ├── notificationService.js

&#x20;   │   └── emailService.js

&#x20;   │

&#x20;   ├── seeders/

&#x20;   │   ├── userSeeder.js

&#x20;   │   ├── channelSeeder.js

&#x20;   │   ├── clientSeeder.js

&#x20;   │   ├── mediaSeeder.js

&#x20;   │   ├── postSeeder.js

&#x20;   │   ├── commentSeeder.js

&#x20;   │   ├── calendarSeeder.js

&#x20;   │   ├── activityLogSeeder.js

&#x20;   │

&#x20;   ├── utils/

&#x20;   │   ├── generateToken.js

&#x20;   │   ├── passwordHelper.js

&#x20;   │   ├── emailHelper.js

&#x20;   │   ├── responseHandler.js

&#x20;   │   ├── constants.js

&#x20;   │   └── validators.js

&#x20;   │

&#x20;   ├── uploads/

&#x20;   │   ├── images/

&#x20;   │   ├── videos/

&#x20;   │   └── profiles/

&#x20;   │

&#x20;   ├── .env

&#x20;   ├── .env.example

&#x20;   ├── .gitignore

&#x20;   ├── package.json

&#x20;   └── server.js

